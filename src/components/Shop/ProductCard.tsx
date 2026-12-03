'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import type { Product } from '@prisma/client'
import ColorSwatches from './ColorSwatches'

interface ProductCardProps {
  product: Product
  onColorChange?: (productId: string, hex: string) => void
}

function normalizeImageSrc(rawUrl?: string | null): string | null {
  if (!rawUrl) return null
  const trimmed = rawUrl.trim()
  if (!trimmed) return null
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

const ProductCard = ({ product, onColorChange }: ProductCardProps) => {
  const colors = Array.isArray(product.colors) ? product.colors : []
  const [selectedColor, setSelectedColor] = useState<string | null>(
    colors[0] ?? null
  )
  const [imgError, setImgError] = useState(false)

  const imageSrc = !imgError ? normalizeImageSrc(product.imageUrl) : null
  const productHref = `/products/${product.slug}`

  const hasDiscount =
    product.salePrice !== null &&
    product.salePrice !== undefined &&
    product.salePrice < product.price

  const effectivePrice = hasDiscount ? product.salePrice! : product.price
  const oldPrice = hasDiscount ? product.price : null
  const soldOut = product.stock <= 0

  const badge = soldOut
    ? 'Sold Out'
    : product.isDealOfMonth
      ? 'Deal of Month'
      : product.isFeatured
        ? 'Featured'
        : null

  const handleSelectColor = (hex: string) => {
    setSelectedColor(hex)
    onColorChange?.(product.id, hex)
  }

  return (
    <article className="group relative flex flex-col rounded-2xl border border-transparent bg-white p-2.5 text-[#484848] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-rose-200/80 hover:bg-[#FFF5F7] hover:shadow-[0_18px_36px_-14px_rgba(190,24,93,0.16)]">
      {/* Clickable Image -> /products/[slug] */}
      <Link
        href={productHref}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F4F4F4] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-rose-100/70"
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[#8A8A8A] transition-colors duration-300 group-hover:text-rose-700">
            No Image
          </div>
        )}

        {/* Diagonal light sheen sweep across image on hover */}
        <div className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[125%]" />

        {/* Subtle gradient vignette at bottom for quick-view pill contrast */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium tracking-wide text-neutral-900 shadow-xs backdrop-blur-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-rose-600 group-hover:text-white">
            {badge}
          </span>
        )}

        {/* Floating Quick View Pill sliding up inside the image */}
        <span className="pointer-events-none absolute inset-x-4 bottom-3.5 flex translate-y-3 items-center justify-center rounded-full bg-white/95 py-2 text-[11px] font-medium tracking-wider text-neutral-900 uppercase opacity-0 shadow-sm backdrop-blur-xs transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
          View Details &rarr;
        </span>
      </Link>

      {/* Title, Price & Swatches */}
      <div className="mt-3.5 flex flex-col gap-1.5 px-1 pb-1">
        <Link
          href={productHref}
          className="line-clamp-1 font-serif text-base font-medium text-neutral-900 transition-colors duration-300 ease-out group-hover:text-rose-800"
        >
          {product.title}
        </Link>

        <Link
          href={productHref}
          className="flex items-center justify-between text-xs"
        >
          <span className="flex items-center gap-2">
            <span className="font-semibold text-neutral-900 transition-colors duration-300 group-hover:text-rose-950">
              ${effectivePrice.toFixed(2)}
            </span>
            {typeof oldPrice === 'number' && (
              <span className="text-[#8A8A8A] line-through transition-colors duration-300 group-hover:text-rose-400">
                ${oldPrice.toFixed(2)}
              </span>
            )}
          </span>
        </Link>

        {/* Swatches Link ke bahar hain */}
        {colors.length > 0 && (
          <div className="pt-1">
            <ColorSwatches
              colors={colors}
              selectedColor={selectedColor}
              onSelect={handleSelectColor}
              size="sm"
              className="flex flex-wrap items-center gap-2"
            />
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard