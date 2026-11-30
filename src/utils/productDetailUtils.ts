import type { ShopProductItem } from '@/data/shopProduct'

export interface CountdownParts {
  days: string
  hours: string
  minutes: string
  seconds: string
}

export const INITIAL_COUNTDOWN_SECONDS = 5 * 3600 + 59 * 60 + 47
export const DEFAULT_VIEWERS_COUNT = 24
export const MAX_STOCK_CAPACITY = 20
export const DEFAULT_IN_STOCK_COUNT = 9

export const COLOR_NAMES: Record<string, string> = {
  '#FF6B6B': 'Coral Red',
  '#5CA6FF': 'Sky Blue',
  '#222222': 'Black',
  '#697BFF': 'Indigo',
  '#F26BFF': 'Orchid Pink',
  '#63F5C8': 'Mint',
  '#FFF159': 'Lemon Yellow',
  '#67F59A': 'Soft Green',
  '#8A6BFF': 'Violet',
  '#FF7A2F': 'Burnt Orange',
  '#B66BFF': 'Lavender',
  '#9BFF6B': 'Lime',
  '#64B5FF': 'Blue',
  '#63F5F0': 'Aqua',
  '#FF6363': 'Crimson',
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

export function getColorLabel(hex: string | null): string {
  if (!hex) return 'None'
  return COLOR_NAMES[hex.toUpperCase()] ?? hex
}

export function getDefaultSize(sizes: string[]): string {
  return sizes[1] ?? sizes[0] ?? 'M'
}

export function getSavePercentage(price: number, oldPrice?: number): number | null {
  if (typeof oldPrice !== 'number' || oldPrice <= price) return null
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function getStockSummary(product: ShopProductItem): {
  count: number
  percent: number
} {
  const count = product.soldOut ? 0 : DEFAULT_IN_STOCK_COUNT
  const percent = Math.min(100, Math.max(12, (count / MAX_STOCK_CAPACITY) * 100))
  return { count, percent }
}

export function formatCountdown(totalSeconds: number): CountdownParts {
  const safe = Math.max(0, totalSeconds)
  return {
    days: '00',
    hours: String(Math.floor(safe / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((safe % 3600) / 60)).padStart(2, '0'),
    seconds: String(safe % 60).padStart(2, '0'),
  }
}

export function getSizeButtonClass(isSelected: boolean): string {
  const base =
    'flex h-9 min-w-10 cursor-pointer items-center justify-center rounded-[4px] border px-3 text-xs transition'
  return isSelected
    ? `${base} border-black bg-black text-white`
    : `${base} border-[#E5E5E5] bg-white text-[#484848] hover:border-black`
}

export function buildAddToCartHref(params: {
  slug: string
  size: string
  color: string | null
  quantity: number
}): string {
  const searchParams = new URLSearchParams({
    product: params.slug,
    size: params.size,
    color: getColorLabel(params.color),
    qty: String(params.quantity),
  })
  return `/cart?${searchParams.toString()}`
}