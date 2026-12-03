import { parseAsString } from 'nuqs'

export interface FilterState {
  size: string | null
  color: string | null
  priceRange: string | null
  brand: string | null
  collection: string | null
  tag: string | null
}

export interface PriceOption {
  label: string
  value: string
  maxValue: number
}

export const SIZES: string[] = ['S', 'M', 'L', 'XL']

export const COLOR_SWATCHES: string[] = [
  '#FF6B6B',
  '#FF7A2F',
  '#FFF159',
  '#9BFF6B',
  '#67F59A',
  '#63F5C8',
  '#64B5FF',
  '#63F5F0',
  '#5CA6FF',
  '#697BFF',
  '#8A6BFF',
  '#B66BFF',
  '#F26BFF',
  '#FF6363',
]

export const PRICE_RANGES: PriceOption[] = [
  { label: '$0-$50', value: '0-50', maxValue: 50 },
  { label: '$50-$100', value: '50-100', maxValue: 100 },
  { label: '$100-$150', value: '100-150', maxValue: 150 },
  { label: '$150-$200', value: '150-200', maxValue: 200 },
  { label: '$300-$400', value: '300-400', maxValue: 400 },
]

export const BRANDS: string[] = [
  'Minimog',
  'Retrolie Brook',
  'Learts',
  'Vagabond',
  'Abby',
]

export const COLLECTIONS: string[] = [
  'All products',
  'Best sellers',
  'New arrivals',
  'Accessories',
]

export const TAGS: string[] = [
  'Fashion',
  'Hats',
  'Sandal',
  'Belt',
  'Bags',
  'Snacker',
  'Denim',
  'Minimog',
  'Vagabond',
  'Sunglasses',
  'Beachwear',
]

export const EMPTY_FILTERS: FilterState = {
  size: null,
  color: null,
  priceRange: null,
  brand: null,
  collection: null,
  tag: null,
}

export const filterParsers = {
  size: parseAsString,
  color: parseAsString,
  priceRange: parseAsString,
  brand: parseAsString,
  collection: parseAsString,
  tag: parseAsString,
}

export function toggleValue(current: string | null, next: string): string | null {
  return current === next ? null : next
}