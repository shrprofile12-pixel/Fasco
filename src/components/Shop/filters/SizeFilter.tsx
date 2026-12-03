'use client'

import React from 'react'
import { SIZES, toggleValue } from '../../../lib/filters/filterOptions'

interface SizeFilterProps {
  selectedSize: string | null
  onChangeSize: (nextSize: string | null) => void
}

const SizeFilter = ({ selectedSize, onChangeSize }: SizeFilterProps) => {
  return (
    <div className="mt-6">
      <h3 className="font-serif text-base font-medium text-black">Size</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {SIZES.map((size) => {
          const isSelected = selectedSize === size
          return (
            <button
              key={size}
              type="button"
              onClick={() => onChangeSize(toggleValue(selectedSize, size))}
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
  )
}

export default SizeFilter