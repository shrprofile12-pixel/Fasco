import type { ShopProductItem } from '@/data/shopProduct'

export function getGalleryImages(product: ShopProductItem): string[] {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images
  }
  return [product.image]
}

export function getThumbnailClassName(isActive: boolean): string {
  const base =
    'relative aspect-[3/4] w-14 shrink-0 cursor-pointer overflow-hidden bg-[#F4F4F4] transition sm:w-full'
  return isActive
    ? `${base} border border-black p-0.5`
    : `${base} opacity-75 hover:opacity-100`
}

export function getMainImageClassName(soldOut?: boolean): string {
  const base = 'object-contain object-center transition duration-500'
  return soldOut ? `${base} opacity-80` : `${base} opacity-100`
}