'use client'

import React, { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { Product } from '@prisma/client'
import ShopFilters from '@/components/Shop/ShopFilters'
import ProductCard from '@/components/Shop/ProductCard'
import {
  EMPTY_FILTERS,
  PRICE_RANGES,
  type FilterState,
} from '../../lib/filters/filterOptions'

interface DealsClientProps {
  products: Product[]
}

function normalizeHex(val: string): string {
  const clean = val.trim().toLowerCase()
  return clean.startsWith('#') ? clean : `#${clean}`
}

const DealsClient = ({ products }: DealsClientProps) => {
  const safeProducts = Array.isArray(products) ? products : []
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const filters: FilterState = useMemo(
    () => ({
      size: searchParams.get('size'),
      color: searchParams.get('color'),
      priceRange: searchParams.get('priceRange'),
      brand: searchParams.get('brand'),
      collection: searchParams.get('collection'),
      tag: searchParams.get('tag'),
    }),
    [searchParams]
  )

  const handleFilterChange = (next: FilterState) => {
    const params = new URLSearchParams()

    ;(Object.keys(EMPTY_FILTERS) as (keyof FilterState)[]).forEach((key) => {
      const val = next[key]
      if (val && val.trim() !== '') {
        params.set(key, val)
      }
    })

    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const handleReset = () => {
    router.push(pathname, { scroll: false })
  }

  const filteredDeals = useMemo(() => {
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

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        <ShopFilters
          products={safeProducts}
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        <section aria-label="Deals Products" className="flex-1">
          <div className="mb-6 flex items-center justify-between text-xs text-neutral-500">
            <span>
              Showing{' '}
              <strong className="text-neutral-900">
                {filteredDeals.length}
              </strong>{' '}
              {filteredDeals.length === 1 ? 'deal' : 'deals'}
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

          {filteredDeals.length === 0 ? (
            <div className="rounded-xl border border-dashed border-neutral-300 p-12 text-center">
              <p className="text-base font-medium text-neutral-800">
                No deals match your selected filters right now.
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Koi product is size, color, ya price range ke mutabiq nahi mila.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 cursor-pointer rounded-md bg-black px-5 py-2.5 text-xs font-medium text-white hover:bg-neutral-800"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDeals.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onColorChange={(_productId, hex) => {
                    handleFilterChange({ ...filters, color: hex })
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

export default DealsClient