export interface CartDrawerItem {
  id: string
  slug: string
  title: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

export const FREE_SHIPPING_THRESHOLD = 150

export function calculateSubtotal(items: CartDrawerItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

export function getFreeShippingRemaining(
  subtotal: number,
  threshold: number = FREE_SHIPPING_THRESHOLD
): number {
  return Math.max(0, threshold - subtotal)
}

export function buildCartItemId(
  slug: string,
  size: string,
  color: string
): string {
  return `${slug}-${size}-${color}`
}

export function upsertCartItem(
  items: CartDrawerItem[],
  incoming: Omit<CartDrawerItem, 'id'>
): CartDrawerItem[] {
  const id = buildCartItemId(incoming.slug, incoming.size, incoming.color)
  const existingIndex = items.findIndex((item) => item.id === id)

  if (existingIndex > -1) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + incoming.quantity }
        : item
    )
  }

  return [...items, { ...incoming, id }]
}

export function adjustItemQuantity(
  items: CartDrawerItem[],
  id: string,
  delta: number
): CartDrawerItem[] {
  return items
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0)
}