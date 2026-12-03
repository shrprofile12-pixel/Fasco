'use client'

import React, { useMemo } from 'react'
import { useQueryStates } from 'nuqs'
import type { Product } from '@prisma/client'
import ShopFilters from '@/components/Shop/ShopFilters'
import ProductCard from '@/components/Shop/ProductCard'
import {
  EMPTY_FILTERS,
  filterParsers,
  PRICE_RANGES,
  type FilterState,
} from '@/lib/filters/filterOptions'

interface NewArrivalsClientProps {
  products: Product[]
}

function normalizeHex(val: string): string {
  const clean = val.trim().toLowerCase()
  return clean.startsWith('#') ? clean : `#${clean}`
}

const NewArrivalsClient = ({ products }: NewArrivalsClientProps) => {
  const safeProducts = Array.isArray(products) ? products : []

  const [filters, setFilters] = useQueryStates(filterParsers, {
    history: 'push',
    shallow: true,
  })

  const filteredProducts = useMemo(() => {
    const selectedPriceObj = filters.priceRange
      ? PRICE_RANGES.find((r) => r.value === filters.priceRange)
      : null

    let minPrice: number | null = null
    let maxPrice: number | null = null

    if (selectedPriceObj) {
      const [rawMin, rawMax] = selectedPriceObj.value.split('-')
      minPrice = Number(rawMin)
      maxPrice = Number(rawMax)
    }

    return safeProducts.filter((product) => {
      const effectivePrice =
        product.salePrice !== null &&
        product.salePrice !== undefined &&
        product.salePrice < product.price
          ? product.salePrice
          : product.price

      if (filters.size) {
        const sizes = Array.isArray(product.sizes) ? product.sizes : []
        const hasSize = sizes.some(
          (s) =>
            String(s).trim().toLowerCase() ===
            filters.size!.trim().toLowerCase()
        )
        if (!hasSize) return false
      }

      if (filters.color) {
        const colors = Array.isArray(product.colors) ? product.colors : []
        const targetHex = normalizeHex(filters.color)
        const hasColor = colors.some(
          (c) => normalizeHex(String(c)) === targetHex
        )
        if (!hasColor) return false
      }

      if (minPrice !== null && effectivePrice < minPrice) {
        return false
      }
      if (maxPrice !== null && effectivePrice > maxPrice) {
        return false
      }

      return true
    })
  }, [safeProducts, filters.size, filters.color, filters.priceRange])

  const hasActiveFilters = Object.values(filters).some(Boolean)

  const handleReset = () => {
    void setFilters(EMPTY_FILTERS)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-2">
      <div className="flex flex-col gap-22 lg:flex-row lg:items-start">
        <ShopFilters
          products={safeProducts}
          filters={filters as FilterState}
          onChange={(next) => {
            void setFilters(next)
          }}
          onReset={handleReset}
        />

        <section aria-label="New Arrival Products" className="flex-1">
          <div className="mb-6 flex items-center justify-between text-xs text-neutral-500">
            <span>
              Showing{' '}
              <strong className="text-neutral-900">
                {filteredProducts.length}
              </strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer underline underline-offset-4 hover:text-neutral-900"
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-neutral-300 p-12 text-center">
              <p className="text-base font-medium text-neutral-800">
                {safeProducts.length === 0
                  ? 'Abhi koi new arrival product maujood nahi hai.'
                  : 'No new arrival products match your selected filters right now.'}
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                {safeProducts.length === 0
                  ? 'Admin panel se products add karein ya Featured enable karein.'
                  : 'Koi product is size, color, ya price range ke mutabiq nahi mila.'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 cursor-pointer rounded-md bg-black px-5 py-2.5 text-xs font-medium text-white hover:bg-neutral-800"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onColorChange={(_productId, hex) => {
                    void setFilters({ ...filters, color: hex })
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default NewArrivalsClient