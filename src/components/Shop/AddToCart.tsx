'use client'

import React from 'react'
import type { Product } from '@prisma/client'
import { getColorLabel } from '@/utils/productDetailUtils'
import { useCartStore } from '../../lib/cart/useCartStore'

interface AddToCartProps {
  product: Product
  selectedSize: string
  selectedColor: string | null
  quantity: number
  className?: string
}

function normalizeImageSrc(src: unknown): string {
  if (typeof src !== 'string') return '/placeholder.png'
  const trimmed = src.trim()
  if (!trimmed) return '/placeholder.png'
  if (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed
  }
  return `/${trimmed}`
}

const AddToCart = ({
  product,
  selectedSize,
  selectedColor,
  quantity,
  className = '',
}: AddToCartProps) => {
  const addItem = useCartStore((state) => state.addItem)

  const soldOut = product.stock <= 0

  const effectivePrice =
    product.salePrice !== null &&
    product.salePrice !== undefined &&
    product.salePrice < product.price
      ? product.salePrice
      : product.price

  const primaryImage = normalizeImageSrc(product.imageUrl)

  const handleOpenAndAdd = () => {
    if (soldOut) return

    addItem({
      slug: product.slug,
      title: product.title,
      price: effectivePrice,
      image: primaryImage,
      size: selectedSize,
      color: getColorLabel(selectedColor),
      quantity,
    })
  }

  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={handleOpenAndAdd}
      className={`h-10 flex-1 cursor-pointer rounded-[4px] border border-black bg-white px-5 text-xs font-medium text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {soldOut ? 'Sold out' : 'Add to cart'}
    </button>
  )
}

export default AddToCart