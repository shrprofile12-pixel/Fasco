import { z } from 'zod'

export const FREE_SHIPPING_THRESHOLD = 75
export const STANDARD_SHIPPING_COST = 15
export const GIFT_WRAP_COST = 10

export const checkoutItemSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  size: z.string().min(1),
  color: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
})

export const createPaymentIntentSchema = z.object({
  email: z.string().email('Valid email is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address: z.string().min(3, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  postalCode: z.string().optional(),
  country: z.string().min(1).default('United States'),
  phone: z.string().optional(),
  giftWrap: z.boolean().default(false),
  discountCode: z.string().optional(),
  items: z.array(checkoutItemSchema).min(1, 'Cart is empty'),
})

export type CreatePaymentIntentInput = z.infer<typeof createPaymentIntentSchema>

export function calculateDiscount(subtotal: number, code?: string) {
  const normalized = code?.trim().toUpperCase() || ''
  if (normalized === 'FASCO10') {
    return {
      discount: Number((subtotal * 0.1).toFixed(2)),
      appliedCode: 'FASCO10',
    }
  }
  if (normalized === 'WELCOME15') {
    return {
      discount: Number(Math.min(subtotal, 15).toFixed(2)),
      appliedCode: 'WELCOME15',
    }
  }
  return { discount: 0, appliedCode: null }
}