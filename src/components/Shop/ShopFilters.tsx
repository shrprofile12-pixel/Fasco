'use client'

import React from 'react'
import { useQueryStates } from 'nuqs'
import type { Product } from '@prisma/client'
import {
  BRANDS,
  COLLECTIONS,
  COLOR_SWATCHES,
  EMPTY_FILTERS,
  PRICE_RANGES,
  filterParsers,
  type FilterState,
} from '../../lib/filters/filterOptions'
import SizeFilter from './filters/SizeFilter'
import ColorFilter from './filters/ColorFilter'
import PriceFilter from './filters/PriceFilter'
import CollapsibleFilterGroup from './filters/CollapsibleFilterGroup'
import TagsFilter from './filters/TagsFilter'

export type { FilterState }

interface ShopFiltersProps {
  filters?: FilterState
  onChange?: (next: FilterState) => void
  products?: Product[]
  selectedCategory?: string
  onSelectCategory?: (category: string) => void
  selectedColor?: string | null
  onSelectColor?: (color: string | null) => void
  selectedSize?: string | null
  onSelectSize?: (size: string | null) => void
  maxPrice?: number | null
  onSelectMaxPrice?: (maxPrice: number | null) => void
  onReset?: () => void
}

const ShopFilters = ({
  filters,
  onChange,
  products,
  selectedColor,
  onSelectColor,
  selectedSize,
  onSelectSize,
  maxPrice,
  onSelectMaxPrice,
  onReset,
}: ShopFiltersProps) => {
  const [urlFilters, setUrlFilters] = useQueryStates(filterParsers, {
    history: 'push',
    shallow: false,
  })

  const baseFilters = filters ?? urlFilters

  const activeFilters: FilterState = {
    size: selectedSize !== undefined ? selectedSize : baseFilters.size,
    color: selectedColor !== undefined ? selectedColor : baseFilters.color,
    priceRange:
      maxPrice !== undefined
        ? maxPrice === null
          ? null
          : (PRICE_RANGES.find((r) => r.maxValue === maxPrice)?.value ?? null)
        : baseFilters.priceRange,
    brand: baseFilters.brand,
    collection: baseFilters.collection,
    tag: baseFilters.tag,
  }

  const productColors =
    Array.isArray(products) && products.length > 0
      ? Array.from(
          new Set(
            products.flatMap((p) => (Array.isArray(p.colors) ? p.colors : []))
          )
        )
      : COLOR_SWATCHES

  const swatchesToRender =
    productColors.length > 0 ? productColors : COLOR_SWATCHES

  const updateFilters = (patch: Partial<FilterState>) => {
    const next: FilterState = { ...activeFilters, ...patch }

    if (!filters) {
      void setUrlFilters(patch)
    }
    onChange?.(next)

    if ('size' in patch && onSelectSize) {
      onSelectSize(patch.size ?? null)
    }
    if ('color' in patch && onSelectColor) {
      onSelectColor(patch.color ?? null)
    }
    if ('priceRange' in patch && onSelectMaxPrice) {
      if (!patch.priceRange) {
        onSelectMaxPrice(null)
      } else {
        const matched = PRICE_RANGES.find((r) => r.value === patch.priceRange)
        onSelectMaxPrice(matched ? matched.maxValue : null)
      }
    }
  }

  const handleResetAll = () => {
    if (!filters) {
      void setUrlFilters(EMPTY_FILTERS)
    }
    onChange?.(EMPTY_FILTERS)
    onReset?.()
  }

  const hasAnyFilter = Object.values(activeFilters).some(Boolean)

  return (
    <aside
      aria-label="Product Filters"
      className="w-full max-w-[260px] text-[#484848]"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-3xl font-normal text-black">Filters</h2>
        {(onReset || hasAnyFilter) && (
          <button
            type="button"
            onClick={handleResetAll}
            className="cursor-pointer text-xs text-[#8A8A8A] underline underline-offset-4 hover:text-black"
          >
            Reset
          </button>
        )}
      </div>

      <SizeFilter
        selectedSize={activeFilters.size}
        onChangeSize={(size) => updateFilters({ size })}
      />

      <ColorFilter
        colors={swatchesToRender}
        selectedColor={activeFilters.color}
        onChangeColor={(color) => updateFilters({ color })}
      />

      <PriceFilter
        selectedPriceRange={activeFilters.priceRange}
        onChangePriceRange={(priceRange) => updateFilters({ priceRange })}
      />

      <CollapsibleFilterGroup
        title="Brands"
        items={BRANDS}
        selectedValue={activeFilters.brand}
        onChangeValue={(brand) => updateFilters({ brand })}
        layout="wrap"
      />

      <CollapsibleFilterGroup
        title="Collections"
        items={COLLECTIONS}
        selectedValue={activeFilters.collection}
        onChangeValue={(collection) => updateFilters({ collection })}
        layout="list"
      />

      <TagsFilter
        selectedTag={activeFilters.tag}
        onChangeTag={(tag) => updateFilters({ tag })}
      />
    </aside>
  )
}

export default ShopFilters