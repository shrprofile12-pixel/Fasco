'use client'

import React, { useEffect, useState } from 'react'
import type { Product } from '@prisma/client'
import {
  getGalleryImages,
  getMainImageClassName,
  getThumbnailClassName,
} from '../../utils/productGallery'

interface ProductGalleryProps {
  product: Product
  className?: string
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

export default function ProductGallery({
  product,
  className = '',
}: ProductGalleryProps) {
  const rawImages = getGalleryImages(product as never)
  const images = (
    Array.isArray(rawImages) && rawImages.length > 0
      ? rawImages
      : [product.imageUrl]
  )
    .map((src) => normalizeImageSrc(src))
    .filter((src): src is string => Boolean(src))

  const [selectedImage, setSelectedImage] = useState<string | null>(
    images[0] ?? null
  )
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setSelectedImage(images[0] ?? null)
    setFailedImages({})
  }, [product.id])

  const soldOut = product.stock <= 0
  const activeSrc =
    selectedImage && !failedImages[selectedImage] ? selectedImage : null

  const markFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }))
  }

  return (
    <div
      className={`flex flex-col-reverse gap-4 sm:flex-row sm:items-start ${className}`}
    >
      {images.length > 1 && (
        <div
          aria-label="Product thumbnails"
          className="flex gap-2.5 overflow-x-auto sm:w-14 sm:flex-col sm:overflow-visible"
        >
          {images.map((imgSrc, index) => {
            const isActive = selectedImage === imgSrc
            const thumbBroken = Boolean(failedImages[imgSrc])
            return (
              <button
                key={`${imgSrc}-${index}`}
                type="button"
                onClick={() => setSelectedImage(imgSrc)}
                aria-label={`Show ${product.title} image ${index + 1}`}
                aria-pressed={isActive}
                className={`relative h-16 w-14 shrink-0 overflow-hidden ${getThumbnailClassName(isActive)}`}
              >
                {!thumbBroken ? (
                  <img
                    src={imgSrc}
                    alt={`${product.title} thumbnail ${index + 1}`}
                    onError={() => markFailed(imgSrc)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-[#F4F4F4] text-[10px] text-[#8A8A8A]">
                    N/A
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}

      {/* Main Image Chota & Balanced */}
      <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-[#F4F4F4]">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={product.title}
            onError={() => markFailed(activeSrc)}
            className={`h-full w-full object-cover object-top ${getMainImageClassName(soldOut)}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[#8A8A8A]">
            No Image
          </div>
        )}

        {soldOut && (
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