'use client'

import React, { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import ColorSwatches from './ColorSwatches'

export interface FilterState {
  size: string | null
  color: string | null
  priceRange: string | null
  brand: string | null
  collection: string | null
  tag: string | null
}

interface PriceOption {
  label: string
  value: string
}

interface ShopFiltersProps {
  filters?: FilterState
  onChange?: (next: FilterState) => void
}

const SIZES: string[] = ['S', 'M', 'L', 'XL']

const COLOR_SWATCHES: string[] = [
  '#FF6B6B',
  '#FF7A2F',
  '#FFF159',
  '#9BFF6B',
  '#67F59A',
  '#63F5C8',
  '#64B5FF',
  '#63F5F0',
  '#5CA6FF',
  '#697BFF',
  '#8A6BFF',
  '#B66BFF',
  '#F26BFF',
  '#FF6363',
]

const PRICE_RANGES: PriceOption[] = [
  { label: '$0-$50', value: '0-50' },
  { label: '$50-$100', value: '50-100' },
  { label: '$100-$150', value: '100-150' },
  { label: '$150-$200', value: '150-200' },
  { label: '$300-$400', value: '300-400' },
]

const BRANDS: string[] = [
  'Minimog',
  'Retrolie Brook',
  'Learts',
  'Vagabond',
  'Abby',
]

const COLLECTIONS: string[] = [
  'All products',
  'Best sellers',
  'New arrivals',
  'Accessories',
]

const TAGS: string[] = [
  'Fashion',
  'Hats',
  'Sandal',
  'Belt',
  'Bags',
  'Snacker',
  'Denim',
  'Minimog',
  'Vagabond',
  'Sunglasses',
  'Beachwear',
]

const EMPTY_FILTERS: FilterState = {
  size: null,
  color: null,
  priceRange: null,
  brand: null,
  collection: null,
  tag: null,
}

function toggleValue(current: string | null, next: string): string | null {
  return current === next ? null : next
}

const ShopFilters = ({ filters, onChange }: ShopFiltersProps) => {
  const [internalFilters, setInternalFilters] = useState<FilterState>(EMPTY_FILTERS)
  const [brandsOpen, setBrandsOpen] = useState<boolean>(true)
  const [collectionsOpen, setCollectionsOpen] = useState<boolean>(true)

  const activeFilters = filters ?? internalFilters

  const updateFilters = (patch: Partial<FilterState>) => {
    const next = { ...activeFilters, ...patch }
    if (onChange) {
      onChange(next)
    } else {
      setInternalFilters(next)
    }
  }

  return (
    <aside aria-label="Product Filters" className=" left-[-29px]  w-full max-w-[260px] text-[#484848]">
      {/* Title */}
      <h2 className="font-serif text-3xl font-normal text-black">Filters</h2>

      {/* Size */}
      <div className="mt-6">
        <h3 className="font-serif text-base font-medium text-black">Size</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const isSelected = activeFilters.size === size
            return (
              <button
                key={size}
                type="button"
                onClick={() => updateFilters({ size: toggleValue(activeFilters.size, size) })}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border text-xs transition ${
                  isSelected
                    ? 'border-black bg-black text-white'
                    : 'border-[#E5E5E5] bg-white text-[#8A8A8A] hover:border-black hover:text-black'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Colors (Reusable Component) */}
      <div className="mt-7">
        <h3 className="font-serif text-base font-medium text-black">Colors</h3>
        <ColorSwatches
          colors={COLOR_SWATCHES}
          selectedColor={activeFilters.color}
          onSelect={(hex) =>
            updateFilters({ color: toggleValue(activeFilters.color, hex) })
          }
          size="md"
          className="mt-3 grid grid-cols-7 gap-2.5"
        />
      </div>

      {/* Prices */}
      <div className="mt-7">
        <h3 className="font-serif text-base font-medium text-black">Prices</h3>
        <ul className="mt-3 flex flex-col gap-2 text-xs text-[#8A8A8A]">
          {PRICE_RANGES.map((range) => {
            const isSelected = activeFilters.priceRange === range.value
            return (
              <li key={range.value}>
                <button
                  type="button"
                  onClick={() =>
                    updateFilters({
                      priceRange: toggleValue(activeFilters.priceRange, range.value),
                    })
                  }
                  className={`cursor-pointer transition hover:text-black ${
                    isSelected ? 'font-medium text-black' : ''
                  }`}
                >
                  {range.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Brands */}
      <div className="mt-7">
        <button
          type="button"
          onClick={() => setBrandsOpen((prev) => !prev)}
          aria-expanded={brandsOpen}
          className="flex w-full cursor-pointer items-center justify-between font-serif text-base font-medium text-black"
        >
          <span>Brands</span>
          {brandsOpen ? (
            <FiChevronUp className="h-3.5 w-3.5 text-[#484848]" />
          ) : (
            <FiChevronDown className="h-3.5 w-3.5 text-[#484848]" />
          )}
        </button>

        {brandsOpen && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#8A8A8A]">
            {BRANDS.map((brand) => {
              const isSelected = activeFilters.brand === brand
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => updateFilters({ brand: toggleValue(activeFilters.brand, brand) })}
                  className={`cursor-pointer transition hover:text-black ${
                    isSelected ? 'font-medium text-black' : ''
                  }`}
                >
                  {brand}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Collections */}
      <div className="mt-7">
        <button
          type="button"
          onClick={() => setCollectionsOpen((prev) => !prev)}
          aria-expanded={collectionsOpen}
          className="flex w-full cursor-pointer items-center justify-between font-serif text-base font-medium text-black"
        >
          <span>Collections</span>
          {collectionsOpen ? (
            <FiChevronUp className="h-3.5 w-3.5 text-[#484848]" />
          ) : (
            <FiChevronDown className="h-3.5 w-3.5 text-[#484848]" />
          )}
        </button>

        {collectionsOpen && (
          <ul className="mt-3 flex flex-col gap-2 text-xs text-[#8A8A8A]">
            {COLLECTIONS.map((col) => {
              const isSelected = activeFilters.collection === col
              return (
                <li key={col}>
                  <button
                    type="button"
                    onClick={() =>
                      updateFilters({
                        collection: toggleValue(activeFilters.collection, col),
                      })
                    }
                    className={`cursor-pointer transition hover:text-black ${
                      isSelected ? 'font-medium text-black' : ''
                    }`}
                  >
                    {col}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* Tags */}
      <div className="mt-7">
        <h3 className="font-serif text-base font-medium text-black">Tags</h3>
        <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-2 text-xs text-[#8A8A8A]">
          {TAGS.map((tag) => {
            const isSelected = activeFilters.tag === tag
            return (
              <button
                key={tag}
                type="button"
                onClick={() => updateFilters({ tag: toggleValue(activeFilters.tag, tag) })}
                className={`cursor-pointer transition hover:text-black ${
                  isSelected ? 'font-medium text-black' : ''
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}

export default ShopFilters