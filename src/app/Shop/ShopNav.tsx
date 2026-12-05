'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiSearch,
  FiUser,
  FiStar,
  FiShoppingBag,
  FiChevronDown,
} from 'react-icons/fi'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import SignIn from '../../components/SignIn'

interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Products', href: '/products' },
  { label: 'Pages', href: '/pages', hasDropdown: true },
]

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function getNavLinkClass(isActive: boolean): string {
  return `relative inline-flex items-center gap-1 pb-2 transition hover:text-black ${
    isActive ? 'font-medium text-black' : ''
  }`
}

const ShopNav = () => {
  const pathname = usePathname()
  const [isSignInOpen, setIsSignInOpen] = useState(false)

  return (
    <header className="w-full bg-white text-[#484848]">
      <nav
        aria-label="Shop Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 sm:px-12"
      >
        <Link
          href="/"
          className="font-serif text-4xl tracking-tight text-[#484848]"
        >
          FASCO
        </Link>

        <ul className="hidden items-center gap-10 text-2xl font-normal text-[#484848] md:flex lg:gap-12">
          {navItems.map((item) => {
            const isActive = isActiveRoute(pathname, item.href)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={getNavLinkClass(isActive)}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <FiChevronDown className="h-5 w-5 stroke-[1.75]" />
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#484848]"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-5 text-[#484848] sm:gap-6">
          <button
            type="button"
            aria-label="Search"
            className="cursor-pointer transition hover:text-black"
          >
            <FiSearch className="h-[18px] w-[18px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={() => setIsSignInOpen(true)}
            aria-label="Account"
            className="cursor-pointer transition hover:text-black"
          >
            <FiUser className="h-[18px] w-[18px] stroke-[1.6]" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="transition hover:text-black"
          >
            <FiStar className="h-[18px] w-[18px] stroke-[1.6]" />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="transition hover:text-black"
          >
            <FiShoppingBag className="h-[18px] w-[18px] stroke-[1.6]" />
          </Link>
        </div>
      </nav>

      <Separator className="bg-neutral-200" />

      <Dialog open={isSignInOpen} onOpenChange={setIsSignInOpen}>
        <DialogContent className="max-h-[90vh] w-[95vw] overflow-y-auto p-0 sm:max-w-4xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Sign In</DialogTitle>
          </DialogHeader>
          <SignIn />
        </DialogContent>
      </Dialog>
    </header>
  )
}

export default ShopNav