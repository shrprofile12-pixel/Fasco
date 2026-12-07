import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-11-18.endive',
})

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature')
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!sig || !webhookSecret) {
    return NextResponse.json(
      { error: 'Missing webhook configuration' },
      { status: 400 }
    )
  }

  let event: Stripe.Event
  try {
    const rawBody = await req.text()
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    if (event.type === 'payment_intent.succeeded') {
      const intent = event.data.object as Stripe.PaymentIntent

      await prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
          where: { stripePaymentIntentId: intent.id },
          include: { items: true },
        })

        if (!order || order.status === 'PAID') return

        await tx.order.update({
          where: { id: order.id },
          data: { status: 'PAID' },
        })

        for (const item of order.items) {
          if (item.productId) {
            await tx.product.updateMany({
              where: {
                id: item.productId,
                stock: { gte: item.quantity },
              },
              data: {
                stock: { decrement: item.quantity },
              },
            })
          }
        }
      })
    }

    if (event.type === 'payment_intent.payment_failed') {
      const intent = event.data.object as Stripe.PaymentIntent

      await prisma.order.updateMany({
        where: {
          stripePaymentIntentId: intent.id,
          status: 'PENDING_PAYMENT',
        },
        data: { status: 'FAILED' },
      })
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Webhook event processing failed:', err)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}