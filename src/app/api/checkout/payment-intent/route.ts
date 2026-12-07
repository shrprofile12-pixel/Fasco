import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { z } from 'zod'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-11-18.endive',
})

const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(100),
  size: z.string().optional(),
  color: z.string().optional(),
})

const paymentIntentSchema = z.object({
  email: z.string().email().optional(),
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  address: z.string().min(2).optional(),
  city: z.string().min(1).optional(),
  postalCode: z.string().optional(),
  country: z.string().min(1).optional(),
  phone: z.string().optional(),
  giftWrap: z.boolean().optional(),
  discountCode: z.string().trim().optional(),
  items: z.array(checkoutItemSchema).min(1, 'Cart is empty'),
  shippingAddress: z
    .object({
      email: z.string().email().optional(),
      firstName: z.string().min(1).optional(),
      lastName: z.string().min(1).optional(),
      fullName: z.string().min(1).optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      addressLine1: z.string().optional(),
      city: z.string().min(1),
      postalCode: z.string().optional(),
      country: z.string().optional(),
    })
    .optional(),
})

function generateOrderNumber() {
  const randomPart = Math.floor(100000 + Math.random() * 900000)
  return `FAS-${Date.now().toString().slice(-5)}-${randomPart}`
}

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

    const { items, discountCode, shippingAddress } = parsed.data

    const customerEmail = (
      parsed.data.email ??
      shippingAddress?.email ??
      session?.user?.email ??
      'guest@fasco.store'
    ).trim()

    const rawName = (shippingAddress?.fullName ?? session?.user?.name ?? '').trim()
    const nameParts = rawName ? rawName.split(/\s+/) : []

    const firstName = (
      parsed.data.firstName ??
      shippingAddress?.firstName ??
      nameParts[0] ??
      'Customer'
    ).trim()

    const lastName = (
      parsed.data.lastName ??
      shippingAddress?.lastName ??
      (nameParts.slice(1).join(' ') || 'Order')
    ).trim()

    const address = (
      parsed.data.address ??
      shippingAddress?.address ??
      shippingAddress?.addressLine1 ??
      'Not provided'
    ).trim()

    const city = (parsed.data.city ?? shippingAddress?.city ?? 'Karachi').trim()
    const postalCode =
      parsed.data.postalCode ?? shippingAddress?.postalCode ?? null
    const country = (
      parsed.data.country ??
      shippingAddress?.country ??
      'Pakistan'
    ).trim()
    const phone = parsed.data.phone ?? shippingAddress?.phone ?? null
    const giftWrap = Boolean(parsed.data.giftWrap)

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
          { error: `Insufficient stock for ${product.title}` },
          { status: 400 }
        )
      }
      const effectivePrice = product.salePrice ?? product.price
      subtotal += Number(effectivePrice) * item.quantity
    }

    // 2. Server-side discount / shipping / total calculation
    const discountAmount = 0
    const shippingCost = subtotal >= 100 ? 0 : 10
    const giftWrapFee = giftWrap ? 5 : 0
    const finalTotal = Number(
      Math.max(0, subtotal - discountAmount + shippingCost + giftWrapFee).toFixed(2)
    )
    const amountInCents = Math.round(finalTotal * 100)

    if (amountInCents < 50) {
      return NextResponse.json(
        { error: 'Order total is too low for card processing' },
        { status: 400 }
      )
    }

    // 3. Create PENDING_PAYMENT Order in Prisma
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: session?.user?.id ?? null,
        email: customerEmail,
        firstName,
        lastName,
        address,
        city,
        postalCode,
        country,
        phone,
        giftWrap,
        discountCode: discountCode || null,
        subtotal: Number(subtotal.toFixed(2)),
        discount: discountAmount,
        shippingCost: Number((shippingCost + giftWrapFee).toFixed(2)),
        total: finalTotal,
        status: 'PENDING_PAYMENT',
        items: {
          create: items.map((item) => {
            const product = productMap.get(item.productId)!
            const unitPrice = Number(product.salePrice ?? product.price)
            return {
              productId: product.id,
              slug: product.slug,
              title: product.title,
              size: item.size && item.size.trim() ? item.size.trim() : 'M',
              color:
                item.color && item.color.trim() ? item.color.trim() : 'Default',
              quantity: item.quantity,
              unitPrice,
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
      receipt_email: customerEmail,
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
        userId: session?.user?.id ?? 'guest',
      },
    })

    await prisma.order.update({
      where: { id: order.id },
      data: { stripePaymentIntentId: paymentIntent.id },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
      orderNumber: order.orderNumber,
    })
  } catch (error) {
    console.error('PAYMENT_INTENT_ERROR:', error)
    return NextResponse.json(
      { error: 'Failed to initialize payment' },
      { status: 500 }
    )
  }
}