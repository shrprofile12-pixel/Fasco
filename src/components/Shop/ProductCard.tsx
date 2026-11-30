'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { ShopProductItem } from '@/data/shopProduct'
import ColorSwatches from './ColorSwatches'

interface ProductCardProps {
  product: ShopProductItem
  onColorChange?: (productId: number, hex: string) => void
}

const ProductCard = ({ product, onColorChange }: ProductCardProps) => {
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors[0] ?? null
  )

  const productHref = `/products/${product.slug}`

  const handleSelectColor = (hex: string) => {
    setSelectedColor(hex)
    onColorChange?.(product.id, hex)
  }

  return (
    <article className="group flex flex-col text-[#484848]">
      {/* Clickable Image -> /products/[slug] */}
      <Link
        href={productHref}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F4F4]"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />

        {product.badge && !product.soldOut && (
          <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-black">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Title & Price -> /products/[slug] */}
      <div className="mt-3.5 flex flex-col gap-1.5">
        <Link
          href={productHref}
          className="font-serif text-base font-medium text-black transition hover:opacity-75"
        >
          {product.title}
        </Link>

        <Link href={productHref} className="flex items-center gap-2 text-xs">
          <span>${product.price.toFixed(2)}</span>
          {typeof product.oldPrice === 'number' && (
            <span className="text-[#8A8A8A] line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </Link>

        {/* Swatches Link ke bahar hain */}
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