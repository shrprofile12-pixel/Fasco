'use client'

import React from 'react'
import { PRICE_RANGES, toggleValue } from '../../../lib/filters/filterOptions'

interface PriceFilterProps {
  selectedPriceRange: string | null
  onChangePriceRange: (nextRange: string | null) => void
}

const PriceFilter = ({
  selectedPriceRange,
  onChangePriceRange,
}: PriceFilterProps) => {
  return (
    <div className="mt-7">
      <h3 className="font-serif text-base font-medium text-black">Prices</h3>
      <ul className="mt-3 flex flex-col gap-2 text-xs text-[#8A8A8A]">
        {PRICE_RANGES.map((range) => {
          const isSelected = selectedPriceRange === range.value
          return (
            <li key={range.value}>
              <button
                type="button"
                onClick={() =>
                  onChangePriceRange(toggleValue(selectedPriceRange, range.value))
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
  )
}

export default PriceFilter