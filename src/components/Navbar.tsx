'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import Signup from './Signup'

interface NavItem {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Deals', href: '/deals' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Packages', href: '/packages' },
  { label: 'Sign in', href: '/signin' },
]

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function getLinkClassName(isActive: boolean): string {
  return `relative inline-block pb-1 transition ${
    isActive ? 'font-medium text-black' : 'hover:text-black'
  }`
}

const Navbar = () => {
  const pathname = usePathname()

  return (
    <header className="w-full bg-white px-6 py-5 text-[#222222] sm:px-12">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link href="/" className="font-serif text-4xl tracking-tight text-[#333333]">
          FASCO
        </Link>

        <div className="flex items-center gap-10 lg:gap-14">
          <ul className="flex items-center gap-6 text-sm font-normal text-[#484848] md:gap-10 md:text-base">
            {navItems.map((item) => {
              const isActive = isActiveRoute(pathname, item.href)

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={getLinkClassName(isActive)}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-black"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <Dialog>
            <DialogTrigger
              render={
                <Button
                  variant="default"
                  size="lg"
                  className="bg-black text-white shadow-md hover:bg-neutral-800"
                />
              }
            >
              Sign Up
            </DialogTrigger>

            <DialogContent className="w-[95vw] overflow-hidden border-none bg-transparent p-0 shadow-none sm:max-w-6xl">
              <DialogTitle className="sr-only">FASCO Create Account</DialogTitle>
              <Signup />
            </DialogContent>
          </Dialog>
        </div>
      </nav>
    </header>
  )
}

export default Navbar