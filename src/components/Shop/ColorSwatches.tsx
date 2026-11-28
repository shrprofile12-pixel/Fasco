'use client'

import React from 'react'

interface ColorSwatchesProps {
  colors: string[]
  selectedColor: string | null
  onSelect: (hex: string) => void
  size?: 'sm' | 'md'
  className?: string
}

const SIZE_CLASSES: Record<'sm' | 'md', string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
}

const ColorSwatches = ({
  colors,
  selectedColor,
  onSelect,
  size = 'md',
  className = 'flex flex-wrap gap-2.5',
}: ColorSwatchesProps) => {
  return (
    <div className={className}>
      {colors.map((hex, index) => {
        const isSelected = selectedColor === hex

        return (
          <button
            key={`${hex}-${index}`}
            type="button"
            aria-label={`Select color ${hex}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(hex)}
            style={{ backgroundColor: hex }}
            className={`${SIZE_CLASSES[size]} cursor-pointer rounded-full border border-black/10 transition ${
              isSelected
                ? 'ring-1 ring-black ring-offset-2'
                : 'hover:scale-105'
            }`}
          />
        )
      })}
    </div>
  )
}

export default ColorSwatches