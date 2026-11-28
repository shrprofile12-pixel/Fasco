import React from 'react'
import Link from 'next/link'
import { FiChevronRight } from 'react-icons/fi'

interface ShopHeaderProps {
  title?: string
  currentCrumb?: string
}

function getCrumbClassName(): string {
  return 'inline-flex items-center gap-1.5 text-sm text-[#484848]'
}

const ShopHeader = ({
  title = 'Fashion',
  currentCrumb = 'Fashion',
}: ShopHeaderProps) => {
  return (
    <section className="w-full bg-white px-6 pt-10 pb-6 sm:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-[#484848] sm:text-5xl">
          {title}
        </h1>

        <nav aria-label="Breadcrumb" className={getCrumbClassName()}>
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>
          <FiChevronRight
            aria-hidden="true"
            className="h-3.5 w-3.5 stroke-[1.75] text-[#484848]"
          />
          <span aria-current="page" className="text-[#484848]">
            {currentCrumb}
          </span>
        </nav>
      </div>
    </section>
  )
}

export default ShopHeader