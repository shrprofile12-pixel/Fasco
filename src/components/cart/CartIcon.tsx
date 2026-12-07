'use client'

import React, { useEffect, useState } from 'react'
import { FiShoppingBag } from 'react-icons/fi'
import { selectTotalItems, useCartStore } from '../../lib/cart/useCartStore'

interface CartIconProps {
  className?: string
}

const CartIcon = ({ className = '' }: CartIconProps) => {
  const totalItems = useCartStore(selectTotalItems)
  const openCart = useCartStore((state) => state.openCart)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const count = mounted ? totalItems : 0

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label="Shopping Bag"
      className={`relative inline-flex cursor-pointer items-center justify-center transition hover:text-black ${className}`}
    >
      <FiShoppingBag className="h-[18px] w-[18px] stroke-[1.6]" />
      {count > 0 && (
        <span
          aria-label={`${count} items in bag`}
          className="absolute -top-2 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold leading-none text-white"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  )
}

export default CartIcon