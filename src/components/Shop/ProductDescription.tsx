import React from 'react'

interface ProductDescriptionProps {
  description?: string | null
  title?: string
  className?: string
}

export default function ProductDescription({
  description,
  title = 'Description',
  className = '',
}: ProductDescriptionProps) {
  if (!description?.trim()) return null

  return (
    <section
      aria-label={title}
      className={`flex w-full flex-col gap-2 border-t border-[#EAEAEA] pt-6 ${className}`}
    >
      <h2 className="text-xs font-semibold tracking-wider text-black uppercase">
        {title}
      </h2>
      <p className="w-full text-xs leading-relaxed whitespace-pre-line text-[#484848] sm:text-sm">
        {description}
      </p>
    </section>
  )
}