'use client'

import React, { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { toggleValue } from '../../../lib/filters/filterOptions'

interface CollapsibleFilterGroupProps {
  title: string
  items: string[]
  selectedValue: string | null
  onChangeValue: (nextValue: string | null) => void
  layout?: 'wrap' | 'list'
}

const CollapsibleFilterGroup = ({
  title,
  items,
  selectedValue,
  onChangeValue,
  layout = 'list',
}: CollapsibleFilterGroupProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true)

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between font-serif text-base font-medium text-black"
      >
        <span>{title}</span>
        {isOpen ? (
          <FiChevronUp className="h-3.5 w-3.5 text-[#484848]" />
        ) : (
          <FiChevronDown className="h-3.5 w-3.5 text-[#484848]" />
        )}
      </button>

      {isOpen &&
        (layout === 'wrap' ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#8A8A8A]">
            {items.map((item) => {
              const isSelected = selectedValue === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    onChangeValue(toggleValue(selectedValue, item))
                  }
                  className={`cursor-pointer transition hover:text-black ${
                    isSelected ? 'font-medium text-black' : ''
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        ) : (
          <ul className="mt-3 flex flex-col gap-2 text-xs text-[#8A8A8A]">
            {items.map((item) => {
              const isSelected = selectedValue === item
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeValue(toggleValue(selectedValue, item))
                    }
                    className={`cursor-pointer transition hover:text-black ${
                      isSelected ? 'font-medium text-black' : ''
                    }`}
                  >
                    {item}
                  </button>
                </li>
              )
            })}
          </ul>
        ))}
    </div>
  )
}

export default CollapsibleFilterGroup