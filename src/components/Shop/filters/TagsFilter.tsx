'use client'

import React from 'react'
import { TAGS, toggleValue } from '../../../lib/filters/filterOptions'

interface TagsFilterProps {
  selectedTag: string | null
  onChangeTag: (nextTag: string | null) => void
}

const TagsFilter = ({ selectedTag, onChangeTag }: TagsFilterProps) => {
  return (
    <div className="mt-7">
      <h3 className="font-serif text-base font-medium text-black">Tags</h3>
      <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-2 text-xs text-[#8A8A8A]">
        {TAGS.map((tag) => {
          const isSelected = selectedTag === tag
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onChangeTag(toggleValue(selectedTag, tag))}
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
  )
}

export default TagsFilter