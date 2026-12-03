'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import type { Product } from '@prisma/client'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { formatCurrency, getColorLabel } from '@/utils/productDetailUtils'
import {
  adjustItemQuantity,
  calculateSubtotal,
  type CartDrawerItem,
  getFreeShippingRemaining,
  upsertCartItem,
} from '@/utils/cartUtils'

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
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<CartDrawerItem[]>([])
  const [giftWrap, setGiftWrap] = useState(false)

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

    const newItem = {
      slug: product.slug,
      title: product.title,
      price: effectivePrice,
      image: primaryImage,
      size: selectedSize,
      color: getColorLabel(selectedColor),
      quantity,
    }

    setItems((prev) => upsertCartItem(prev, newItem))
    setOpen(true)
  }

  const subtotal = calculateSubtotal(items) + (giftWrap ? 10 : 0)
  const remainingForFreeShipping = getFreeShippingRemaining(subtotal)

  return (
    <>
      <button
        type="button"
        disabled={soldOut}
        onClick={handleOpenAndAdd}
        className={`h-10 flex-1 cursor-pointer rounded-[4px] border border-black bg-white px-5 text-xs font-medium text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      >
        {soldOut ? 'Sold out' : 'Add to cart'}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col justify-between bg-white p-6 sm:max-w-md"
        >
          <div>
            <SheetHeader className="border-b border-[#EAEAEA] pb-4 text-left">
              <SheetTitle className="font-serif text-2xl font-normal text-black">
                Shopping Cart
              </SheetTitle>
              <p className="mt-1 text-xs text-[#666666]">
                {remainingForFreeShipping > 0 ? (
                  <>
                    Buy{' '}
                    <strong className="font-semibold text-black">
                      {formatCurrency(remainingForFreeShipping)}
                    </strong>{' '}
                    more and get{' '}
                    <strong className="font-semibold text-black">
                      Free Shipping
                    </strong>
                  </>
                ) : (
                  <span className="font-medium text-emerald-700">
                    You unlocked Free Shipping!
                  </span>
                )}
              </p>
            </SheetHeader>

            <div className="mt-4 max-h-[50vh] space-y-4 overflow-y-auto pr-1">
              {items.length === 0 ? (
                <p className="py-10 text-center text-xs text-[#8A8A8A]">
                  Your cart is empty.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 border-b border-[#F0F0F0] pb-4"
                  >
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#F4F4F4]">
                      <img
                        src={normalizeImageSrc(item.image)}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-sm text-black">
                            {item.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() =>
                              setItems((prev) =>
                                prev.filter((i) => i.id !== item.id)
                              )
                            }
                            aria-label="Remove item"
                            className="cursor-pointer text-[#8A8A8A] hover:text-black"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-xs text-[#8A8A8A]">
                          Color: {item.color} · Size: {item.size}
                        </p>

                        <p className="mt-1 text-xs font-medium text-black">
                          {formatCurrency(item.price)}
                        </p>
                      </div>

                      <div className="mt-2 inline-flex h-8 w-fit items-center rounded border border-[#E5E5E5] bg-[#FAFAFA]">
                        <button
                          type="button"
                          onClick={() =>
                            setItems((prev) =>
                              adjustItemQuantity(prev, item.id, -1)
                            )
                          }
                          aria-label="Decrease quantity"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-xs"
                        >
                          <FiMinus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium text-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setItems((prev) =>
                              adjustItemQuantity(prev, item.id, 1)
                            )
                          }
                          aria-label="Increase quantity"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-xs"
                        >
                          <FiPlus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {items.length > 0 && (
            <div className="border-t border-[#EAEAEA] pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#666666]">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-black accent-black"
                />
                <span>
                  For <strong className="text-black">$10.00</strong> please wrap
                  the product
                </span>
              </label>

              <div className="mt-4 flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-sm">
                <span className="font-serif text-black">Subtotal</span>
                <span className="font-medium text-black">
                  {formatCurrency(subtotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="mt-4 flex h-11 w-full items-center justify-center rounded-[4px] bg-black text-xs font-medium text-white shadow-sm transition hover:bg-black/90"
              >
                Checkout
              </Link>

              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="mt-2.5 block text-center text-xs font-medium text-black underline underline-offset-4"
              >
                View Cart
              </Link>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}

export default AddToCart