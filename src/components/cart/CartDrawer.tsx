'use client'

import React from 'react'
import Link from 'next/link'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/utils/productDetailUtils'
import { getFreeShippingRemaining } from '@/utils/cartUtils'
import { selectSubtotal, useCartStore } from '../../lib/cart/useCartStore'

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

const CartDrawer = () => {
  const items = useCartStore((state) => state.items)
  const giftWrap = useCartStore((state) => state.giftWrap)
  const isOpen = useCartStore((state) => state.isOpen)
  const setCartOpen = useCartStore((state) => state.setCartOpen)
  const closeCart = useCartStore((state) => state.closeCart)
  const setGiftWrap = useCartStore((state) => state.setGiftWrap)
  const adjustQuantity = useCartStore((state) => state.adjustQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const subtotal = useCartStore(selectSubtotal)

  const remainingForFreeShipping = getFreeShippingRemaining(subtotal)

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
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
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <p className="text-xs text-[#8A8A8A]">Your cart is empty.</p>
                <Button
                  type="button"
                  onClick={closeCart}
                  className="cursor-pointer bg-black text-xs text-white hover:bg-neutral-800"
                >
                  Continue Shopping
                </Button>
              </div>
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
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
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
                        onClick={() => adjustQuantity(item.id, -1)}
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
                        onClick={() => adjustQuantity(item.id, 1)}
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
              onClick={closeCart}
              className="mt-4 flex h-11 w-full items-center justify-center rounded-[4px] bg-black text-xs font-medium text-white shadow-sm transition hover:bg-black/90"
            >
              Checkout
            </Link>

            <Link
              href="/cart"
              onClick={closeCart}
              className="mt-2.5 block text-center text-xs font-medium text-black underline underline-offset-4"
            >
              View Cart
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

export default CartDrawer