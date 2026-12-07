'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FiEye,
  FiHelpCircle,
  FiMinus,
  FiPackage,
  FiPlus,
  FiRepeat,
  FiShare2,
  FiStar,
  FiTruck,
} from 'react-icons/fi'
import type { Product } from '@prisma/client'
import ColorSwatches from '../Shop/ColorSwatches'
import AddToCart from './AddToCart'
import { useCartStore } from '../../lib/cart/useCartStore'
import {
  DEFAULT_VIEWERS_COUNT,
  formatCountdown,
  formatCurrency,
  getColorLabel,
  getDefaultSize,
  getSavePercentage,
  getSizeButtonClass,
  INITIAL_COUNTDOWN_SECONDS,
} from '@/utils/productDetailUtils'

interface ProductContentProps {
  product: Product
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

export default function ProductContent({
  product,
  className = '',
}: ProductContentProps) {
  const router = useRouter()
  const addItem = useCartStore((state) => state.addItem)
  const closeCart = useCartStore((state) => state.closeCart)

  const sizes = Array.isArray(product.sizes) ? product.sizes : []
  const colors = Array.isArray(product.colors) ? product.colors : []

  const [selectedSize, setSelectedSize] = useState<string>(() =>
    getDefaultSize(sizes)
  )
  const [selectedColor, setSelectedColor] = useState<string | null>(
    colors[0] ?? null
  )
  const [quantity, setQuantity] = useState<number>(1)
  const [secondsLeft, setSecondsLeft] = useState<number>(
    INITIAL_COUNTDOWN_SECONDS
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const countdown = formatCountdown(secondsLeft)

  const hasDiscount =
    product.salePrice !== null &&
    product.salePrice !== undefined &&
    product.salePrice < product.price

  const effectivePrice = hasDiscount ? product.salePrice! : product.price
  const oldPrice = hasDiscount ? product.price : null
  const savePercent = getSavePercentage(effectivePrice, oldPrice ?? undefined)

  const stockCount = Math.max(0, product.stock)
  const soldOut = stockCount <= 0
  const stockPercent = soldOut
    ? 0
    : Math.min(100, Math.max(12, Math.round((stockCount / 20) * 100)))

  const handleBuyNow = () => {
    if (soldOut) return

    addItem({
      slug: product.slug,
      title: product.title,
      price: effectivePrice,
      image: normalizeImageSrc(product.imageUrl),
      size: selectedSize,
      color: getColorLabel(selectedColor),
      quantity,
    })

    closeCart()
    router.push('/checkout')
  }

  return (
    <div className={`flex flex-col text-[#484848] ${className}`}>
      {/* Brand */}
      <span className="text-[11px] font-medium tracking-[0.14em] text-[#8A8A8A] uppercase">
        FASCO
      </span>

      {/* Title */}
      <h1 className="mt-1 font-serif text-2xl font-normal text-black sm:text-[28px]">
        {product.title}
      </h1>

      {/* Star Rating */}
      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-black">
        <div className="flex items-center gap-0.5">
          {[0, 1, 2, 3, 4].map((index) => (
            <FiStar
              key={index}
              className={`h-3.5 w-3.5 ${
                index < 4 ? 'fill-black text-black' : 'text-black'
              }`}
            />
          ))}
        </div>
        <span className="text-[#484848]">(3)</span>
      </div>

      {/* Price, Old Price & SAVE Badge */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <span className="text-lg font-medium text-black">
          {formatCurrency(effectivePrice)}
        </span>

        {typeof oldPrice === 'number' && (
          <span className="text-xs text-[#8A8A8A] line-through">
            {formatCurrency(oldPrice)}
          </span>
        )}

        {savePercent !== null && (
          <span className="rounded-full bg-[#FF4D4F] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
            SAVE {savePercent}%
          </span>
        )}
      </div>

      {/* Live Viewers */}
      <div className="mt-3.5 flex items-center gap-2 text-xs text-[#666666]">
        <FiEye className="h-4 w-4 shrink-0 text-black" />
        <span>{DEFAULT_VIEWERS_COUNT} people are viewing this right now</span>
      </div>

      {/* Sale Countdown Banner */}
      {(product.isDealOfMonth || hasDiscount) && (
        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-[4px] border border-[#F6D6DC] bg-[#FFF2F4] px-3.5 py-2.5 text-xs text-[#E05260]">
          <span className="font-medium">Hurry up! Sale ends in:</span>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#E05260] sm:text-sm">
            {countdown.days} : {countdown.hours} : {countdown.minutes} :{' '}
            {countdown.seconds}
          </span>
        </div>
      )}

      {/* Stock Urgency Bar */}
      <div className="mt-4">
        {soldOut ? (
          <p className="text-xs font-medium text-[#E05260]">
            Out of stock right now
          </p>
        ) : (
          <p className="text-xs text-[#666666]">
            Only{' '}
            <strong className="font-semibold text-black">{stockCount}</strong>{' '}
            item(s) left in stock!
          </p>
        )}
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#EAEAEA]">
          <div
            style={{ width: `${stockPercent}%` }}
            className="h-full rounded-full bg-[#E05260]"
          />
        </div>
      </div>

      {/* Size Selector */}
      {sizes.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-black">
            Size:{' '}
            <span className="font-normal text-[#484848]">{selectedSize}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={getSizeButtonClass(selectedSize === size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color Selector (Reusable ColorSwatches) */}
      {colors.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-black">
            Color:{' '}
            <span className="font-normal text-[#484848]">
              {getColorLabel(selectedColor)}
            </span>
          </p>
          <div className="mt-2">
            <ColorSwatches
              colors={colors}
              selectedColor={selectedColor}
              onSelect={setSelectedColor}
              size="md"
              className="flex flex-wrap items-center gap-2.5"
            />
          </div>
        </div>
      )}

      {/* Quantity + Add to Cart + Buy Now */}
      <div className="mt-4">
        <p className="text-xs font-medium text-black">Quantity</p>
        <div className="mt-2 flex items-center gap-3.5">
          <div className="flex h-10 items-center rounded-[4px] border border-[#DCDCDC]">
            <button
              type="button"
              disabled={soldOut}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#484848] hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiMinus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center text-xs font-medium text-black">
              {quantity}
            </span>
            <button
              type="button"
              disabled={soldOut || quantity >= stockCount}
              onClick={() =>
                setQuantity((q) => Math.min(Math.max(1, stockCount), q + 1))
              }
              aria-label="Increase quantity"
              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#484848] hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiPlus className="h-3.5 w-3.5" />
            </button>
          </div>

          <AddToCart
            product={product as never}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            quantity={quantity}
          />
        </div>

        <button
          type="button"
          disabled={soldOut}
          onClick={handleBuyNow}
          className="mt-3 flex h-10 w-full cursor-pointer items-center justify-center rounded-[4px] bg-black px-5 text-xs font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {soldOut ? 'Sold out' : 'Buy Now'}
        </button>
      </div>

      {/* Compare / Ask a question / Share */}
      <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-[#EAEAEA] pb-4 text-xs text-black">
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 hover:opacity-70"
        >
          <FiRepeat className="h-3.5 w-3.5" />
          <span>Compare</span>
        </button>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 hover:opacity-70"
        >
          <FiHelpCircle className="h-3.5 w-3.5" />
          <span>Ask a question</span>
        </button>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 hover:opacity-70"
        >
          <FiShare2 className="h-3.5 w-3.5" />
          <span>Share</span>
        </button>
      </div>

      {/* Delivery & Shipping */}
      <div className="mt-4 flex flex-col gap-2 text-xs text-black">
        <div className="flex items-center gap-2">
          <FiTruck className="h-4 w-4 shrink-0" />
          <span>
            <strong>Estimated Delivery:</strong> Jul 30 - Aug 03
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FiPackage className="h-4 w-4 shrink-0" />
          <span>
            <strong>Free Shipping & Returns:</strong> On all orders over $75
          </span>
        </div>
      </div>

      {/* Trust Box */}
      <div className="mt-4 rounded-[4px] bg-[#F7F7F7] px-4 py-3.5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-semibold tracking-wider text-black uppercase">
          <span className="rounded bg-white px-2 py-0.5 shadow-2xs">VISA</span>
          <span className="rounded bg-white px-2 py-0.5 shadow-2xs">
            MASTERCARD
          </span>
          <span className="rounded bg-white px-2 py-0.5 shadow-2xs">AMEX</span>
          <span className="rounded bg-white px-2 py-0.5 shadow-2xs">PAYPAL</span>
        </div>
        <p className="mt-2 text-xs font-medium text-black">
          Guarantee safe & secure checkout
        </p>
      </div>
    </div>
  )
}