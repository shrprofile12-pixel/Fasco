import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { z } from 'zod'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-11-18.endive',
})

const checkoutItemSchema = z.object({
  productId: z.string().min(1).optional(),
  id: z.string().min(1).optional(),
  slug: z.string().optional(),
  quantity: z.coerce.number().int().positive().max(100),
  size: z.string().nullable().optional(),
  color: z.string().nullable().optional(),
}).refine((data) => Boolean(data.productId || data.id || data.slug), {
  message: 'Item must include productId, id, or slug',
})

const paymentIntentSchema = z.object({
  email: z.string().email().nullable().optional(),
  firstName: z.string().nullable().optional(),
  lastName: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  postalCode: z.string().nullable().optional(),
  country: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  giftWrap: z.boolean().nullable().optional(),
  discountCode: z.string().nullable().optional(),
  couponCode: z.string().nullable().optional(),
  items: z.array(checkoutItemSchema).min(1, 'Cart is empty'),
  shippingAddress: z
    .object({
      email: z.string().email().nullable().optional(),
      firstName: z.string().nullable().optional(),
      lastName: z.string().nullable().optional(),
      fullName: z.string().nullable().optional(),
      phone: z.string().nullable().optional(),
      address: z.string().nullable().optional(),
      addressLine1: z.string().nullable().optional(),
      city: z.string().nullable().optional(),
      postalCode: z.string().nullable().optional(),
      country: z.string().nullable().optional(),
    })
    .nullable()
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
      console.error('CHECKOUT_ZOD_ERROR:', JSON.stringify(parsed.error.flatten(), null, 2))
      return NextResponse.json(
        { error: 'Invalid checkout data', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { items, shippingAddress } = parsed.data

    const customerEmail = (
      parsed.data.email ||
      shippingAddress?.email ||
      session?.user?.email ||
      'guest@fasco.store'
    ).trim()

    const rawName = (shippingAddress?.fullName || session?.user?.name || '').trim()
    const nameParts = rawName ? rawName.split(/\s+/) : []

    const firstName = (
      parsed.data.firstName ||
      shippingAddress?.firstName ||
      nameParts[0] ||
      'Customer'
    ).trim()

    const lastName = (
      parsed.data.lastName ||
      shippingAddress?.lastName ||
      (nameParts.slice(1).join(' ') || 'Order')
    ).trim()

    const address = (
      parsed.data.address ||
      shippingAddress?.address ||
      shippingAddress?.addressLine1 ||
      'Not provided'
    ).trim()

    const city = (parsed.data.city || shippingAddress?.city || 'Karachi').trim()
    const postalCode =
      (parsed.data.postalCode || shippingAddress?.postalCode || '').trim() || null
    const country = (
      parsed.data.country ||
      shippingAddress?.country ||
      'Pakistan'
    ).trim()
    const phone = (parsed.data.phone || shippingAddress?.phone || '').trim() || null
    const giftWrap = Boolean(parsed.data.giftWrap)
    const discountCode =
      (parsed.data.discountCode || parsed.data.couponCode || '').trim().toUpperCase() || null

    // 1. Fetch authoritative prices & stock from DB (by id/productId or slug)
    const lookupIds = [
      ...new Set(
        items
          .map((i) => i.productId || i.id)
          .filter((val): val is string => Boolean(val))
      ),
    ]
    const lookupSlugs = [
      ...new Set(
        items
          .map((i) => i.slug)
          .filter((val): val is string => Boolean(val))
      ),
    ]

    const dbProducts = await prisma.product.findMany({
      where: {
        OR: [
          ...(lookupIds.length > 0 ? [{ id: { in: lookupIds } }] : []),
          ...(lookupSlugs.length > 0 ? [{ slug: { in: lookupSlugs } }] : []),
        ],
      },
    })

    const productById = new Map(dbProducts.map((p) => [p.id, p]))
    const productBySlug = new Map(dbProducts.map((p) => [p.slug, p]))

    let subtotal = 0
    const resolvedItems: {
      product: (typeof dbProducts)[number]
      quantity: number
      size: string
      color: string
      unitPrice: number
    }[] = []

    for (const item of items) {
      const key = item.productId || item.id
      const product =
        (key ? productById.get(key) : undefined) ||
        (item.slug ? productBySlug.get(item.slug) : undefined)

      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${key || item.slug}` },
          { status: 404 }
        )
      }

      if (typeof product.stock === 'number' && product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.title}` },
          { status: 400 }
        )
      }

      const unitPrice = Number(product.salePrice ?? product.price)
      subtotal += unitPrice * item.quantity

      resolvedItems.push({
        product,
        quantity: item.quantity,
        size: item.size?.trim() || 'M',
        color: item.color?.trim() || 'Default',
        unitPrice,
      })
    }

    // 2. Server-side discount / shipping / total calculation
    let discountAmount = 0
    if (discountCode === 'FASCO10') {
      discountAmount = Number((subtotal * 0.1).toFixed(2))
    } else if (discountCode === 'WELCOME15') {
      discountAmount = Number((subtotal * 0.15).toFixed(2))
    }

    const shippingCost = subtotal >= 100 ? 0 : 15
    const giftWrapFee = giftWrap ? 10 : 0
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
        discountCode,
        subtotal: Number(subtotal.toFixed(2)),
        discount: discountAmount,
        shippingCost: Number((shippingCost + giftWrapFee).toFixed(2)),
        total: finalTotal,
        status: 'PENDING_PAYMENT',
        items: {
          create: resolvedItems.map((entry) => ({
            productId: entry.product.id,
            slug: entry.product.slug,
            title: entry.product.title,
            size: entry.size,
            color: entry.color,
            quantity: entry.quantity,
            unitPrice: entry.unitPrice,
          })),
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