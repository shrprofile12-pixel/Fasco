'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { ShopProductItem } from '@/data/shopProduct'
import ColorSwatches from './ColorSwatches'

interface ProductCardProps {
  product: ShopProductItem
  href?: string
  onColorChange?: (productId: number, hex: string) => void
}

function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`
}

function getCardImageClass(soldOut?: boolean): string {
  return `object-cover object-top transition duration-500 group-hover:scale-105 ${
    soldOut ? 'opacity-80' : 'opacity-100'
  }`
}

const ProductCard = ({
  product,
  href,
  onColorChange,
}: ProductCardProps) => {
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors[0] ?? null
  )

  const productHref = href ?? `/products/${product.id}`

  const handleSelectColor = (hex: string) => {
    setSelectedColor(hex)
    onColorChange?.(product.id, hex)
  }

  return (
    <article className="group flex flex-col text-[#484848]">
      {/* Image Container */}
      <Link
        href={productHref}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F4F4]"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={getCardImageClass(product.soldOut)}
        />

        {/* Optional Top-Left Badge (e.g. New, Sale, 30% Off) */}
        {product.badge && !product.soldOut && (
          <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-wide text-black">
            {product.badge}
          </span>
        )}

        {/* Sold Out Circular Badge */}
        {product.soldOut && (
          <div
            aria-label="Sold out"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/20"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#D9D9D9]/95 text-center text-[11px] font-semibold tracking-wider text-[#484848] uppercase shadow-xs">
              SOLD
              <br />
              OUT
            </span>
          </div>
        )}
      </Link>

      {/* Title, Price & Color Swatches */}
      <div className="mt-3.5 flex flex-col gap-1.5">
        <Link
          href={productHref}
          className="font-serif text-base font-medium text-black transition hover:opacity-75"
        >
          {product.title}
        </Link>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#484848]">{formatPrice(product.price)}</span>
          {typeof product.oldPrice === 'number' && (
            <span className="text-[#8A8A8A] line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        {product.colors.length > 0 && (
          <div className="pt-1">
            <ColorSwatches
              colors={product.colors}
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