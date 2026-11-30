'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { ShopProductItem } from '@/data/shopProduct'
import {
  getGalleryImages,
  getMainImageClassName,
  getThumbnailClassName,
} from '../../utils/productGallery'

interface ProductGalleryProps {
  product: ShopProductItem
  className?: string
}

export default function ProductGallery({
  product,
  className = '',
}: ProductGalleryProps) {
  const images = getGalleryImages(product)
  const [selectedImage, setSelectedImage] = useState<string>(images[0])

  return (
    <div className={`flex flex-col-reverse gap-4 sm:flex-row sm:items-start ${className}`}>
      {images.length > 1 && (
        <div
          aria-label="Product thumbnails"
          className="flex gap-2.5 overflow-x-auto sm:w-14 sm:flex-col sm:overflow-visible"
        >
          {images.map((imgSrc, index) => {
            const isActive = selectedImage === imgSrc
            return (
              <button
                key={`${imgSrc}-${index}`}
                type="button"
                onClick={() => setSelectedImage(imgSrc)}
                aria-label={`Show ${product.title} image ${index + 1}`}
                aria-pressed={isActive}
                className={getThumbnailClassName(isActive)}
              >
                <Image
                  src={imgSrc}
                  alt={`${product.title} thumbnail ${index + 1}`}
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Main Image Chota & Balanced */}
      <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-[#F4F4F4]">
        <Image
          src={selectedImage}
          alt={product.title}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 420px"
          className={getMainImageClassName(product.soldOut)}
        />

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
      </div>
    </div>
  )
}