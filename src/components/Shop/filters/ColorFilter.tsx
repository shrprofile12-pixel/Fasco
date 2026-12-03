'use client'

import React from 'react'
import ColorSwatches from '../ColorSwatches'
import { toggleValue } from '../../../lib/filters/filterOptions'

interface ColorFilterProps {
  colors: string[]
  selectedColor: string | null
  onChangeColor: (nextColor: string | null) => void
}

const ColorFilter = ({
  colors,
  selectedColor,
  onChangeColor,
}: ColorFilterProps) => {
  return (
    <div className="mt-7">
      <h3 className="font-serif text-base font-medium text-black">Colors</h3>
      <ColorSwatches
        colors={colors}
        selectedColor={selectedColor}
        onSelect={(hex) => onChangeColor(toggleValue(selectedColor, hex))}
        size="md"
        className="mt-3 grid grid-cols-7 gap-2.5"
      />
    </div>
  )
}

export default ColorFilter