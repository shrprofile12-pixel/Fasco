'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  adjustItemQuantity,
  calculateSubtotal,
  type CartDrawerItem,
  getFreeShippingRemaining,
  upsertCartItem,
} from '@/utils/cartUtils'

export type NewCartItemInput = Omit<CartDrawerItem, 'id'> & { id?: string }

interface CartState {
  items: CartDrawerItem[]
  giftWrap: boolean
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  setCartOpen: (open: boolean) => void
  setGiftWrap: (giftWrap: boolean) => void
  addItem: (item: NewCartItemInput) => void
  adjustQuantity: (id: string, delta: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      giftWrap: false,
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setCartOpen: (open) => set({ isOpen: open }),
      setGiftWrap: (giftWrap) => set({ giftWrap }),

      addItem: (newItem) =>
        set((state) => ({
          items: upsertCartItem(state.items, newItem),
          isOpen: true,
        })),

      adjustQuantity: (id, delta) =>
        set((state) => ({
          items: adjustItemQuantity(state.items, id, delta),
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ items: [], giftWrap: false }),
    }),
    {
      name: 'fasco-cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        giftWrap: state.giftWrap,
      }),
    }
  )
)

export const selectTotalItems = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectSubtotal = (state: CartState) =>
  calculateSubtotal(state.items) + (state.giftWrap ? 10 : 0)

export const selectCartTotals = (state: CartState) => {
  const subtotal = selectSubtotal(state)
  const remainingForFreeShipping = getFreeShippingRemaining(subtotal)
  return { subtotal, remainingForFreeShipping }
}