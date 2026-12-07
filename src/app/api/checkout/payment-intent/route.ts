import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { z } from 'zod'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-12-15.clover',
})

const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(100),
  size: z.string().optional(),
  color: z.string().optional(),
})

const paymentIntentSchema = z.object({
  items: z.array(checkoutItemSchema).min(1, 'Cart is empty'),
  couponCode: z.string().trim().optional(),
  shippingAddress: z
    .object({
      fullName: z.string().min(2),
      phone: z.string().min(6),
      addressLine1: z.string().min(4),
      city: z.string().min(2),
      postalCode: z.string().optional(),
      country: z.string().min(2),
    })
    .optional(),
})

export async function POST(req: Request) {
  try {
    const session = await auth()

    const body = await req.json()
    const parsed = paymentIntentSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid checkout data', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { items, couponCode, shippingAddress } = parsed.data

    // 1. Fetch authoritative prices & stock from DB
    const productIds = [...new Set(items.map((i) => i.productId))]
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
    })

    const productMap = new Map(dbProducts.map((p) => [p.id, p]))

    let subtotal = 0
    for (const item of items) {
      const product = productMap.get(item.productId)
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 404 }
        )
      }
      if (typeof product.stock === 'number' && product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        )
      }
      subtotal += Number(product.price) * item.quantity
    }

    // 2. Server-side discount / shipping / total calculation
    const discountAmount = 0 // Apna calculateDiscount logic yahan lagayein
    const shippingFee = subtotal >= 100 ? 0 : 10
    const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee)
    const amountInCents = Math.round(finalTotal * 100)

    if (amountInCents < 50) {
      return NextResponse.json(
        { error: 'Order total is too low for card processing' },
        { status: 400 }
      )
    }

    // 3. Create PENDING Order in Prisma (agar aapka Order model bana hua hai)
    const order = await prisma.order.create({
      data: {
        userId: session?.user?.id ?? null,
        status: 'PENDING',
        subtotal,
        discount: discountAmount,
        shippingFee,
        total: finalTotal,
        couponCode: couponCode || null,
        shippingAddress: shippingAddress ? JSON.stringify(shippingAddress) : null,
        items: {
          create: items.map((item) => {
            const product = productMap.get(item.productId)!
            return {
              productId: item.productId,
              quantity: item.quantity,
              price: Number(product.price),
              size: item.size ?? null,
              color: item.color ?? null,
            }
          }),
        },
      },
    })

    // 4. Create Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: {
        orderId: order.id,
        userId: session?.user?.id ?? 'guest',
      },
    })

    // Order ke saath paymentIntentId link karein (agar field schema mein hai)
    await prisma.order.update({
      where: { id: order.id },
      data: { stripePaymentIntentId: paymentIntent.id },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
    })
  } catch (error) {
    console.error('PAYMENT_INTENT_ERROR:', error)
    return NextResponse.json(
      { error: 'Failed to initialize payment' },
      { status: 500 }
    )
  }
}