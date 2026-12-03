import React from 'react'
import Link from 'next/link'

interface ShopHeaderProps {
  title?: string
  breadcrumbLabel?: string
  breadcrumbHref?: string
}

const ShopHeader = ({
  title = 'Fashion',
  breadcrumbLabel,
  breadcrumbHref,
}: ShopHeaderProps) => {
  const activeBreadcrumbText = breadcrumbLabel ?? title

  return (
    <header className="w-full border-b border-neutral-100 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-[#484848] sm:text-5xl">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-3 flex items-center justify-center gap-2 text-xs text-[#484848]"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>&gt;</span>
          {breadcrumbHref ? (
            <Link href={breadcrumbHref} className="hover:underline">
              {activeBreadcrumbText}
            </Link>
          ) : (
            <span>{activeBreadcrumbText}</span>
          )}
        </nav>
      </div>
    </header>
  )
}

export default ShopHeader