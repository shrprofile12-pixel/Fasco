'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import {
  FiSearch,
  FiUser,
  FiStar,
  FiChevronDown,
} from 'react-icons/fi'
import { LogOut, Package } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import CartIcon from '@/components/cart/CartIcon'
import CartDrawer from '@/components/cart/CartDrawer'
import SignIn from '../../components/SignIn'
import Signup from '../../components/Signup'

type AuthMode = 'signin' | 'signup' | null

interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/Shop' },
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

function getUserInitials(name?: string | null, email?: string | null): string {
  const trimmedName = name?.trim()
  if (trimmedName) {
    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase()
    if (initials) return initials
  }

  const trimmedEmail = email?.trim()
  if (trimmedEmail) {
    return trimmedEmail[0].toUpperCase()
  }

  return 'U'
}

const ShopNav = () => {
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const user = session?.user
  const userRole = (user as { role?: string } | undefined)?.role ?? 'CUSTOMER'
  const isAuthenticated = status === 'authenticated' && Boolean(user)
  const initials = getUserInitials(user?.name, user?.email)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSignOut = async () => {
    setIsSigningOut(true)
    setMenuOpen(false)
    await signOut({ callbackUrl: '/' })
  }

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

          {status === 'loading' ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-neutral-100" />
          ) : isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className="flex cursor-pointer items-center justify-center rounded-full bg-transparent p-0 transition hover:opacity-90"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || user.email || 'User avatar'}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
                    {initials}
                  </div>
                )}
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2.5 w-72 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
                >
                  <div className="border-b border-neutral-100 bg-neutral-50/70 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || 'User avatar'}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 shrink-0 rounded-full border border-neutral-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
                          {initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-neutral-900">
                          {user.name || 'FASCO Member'}
                        </p>
                        <p className="truncate text-xs text-neutral-500">
                          {user.email}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-neutral-200/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-neutral-700 uppercase">
                          {userRole}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="py-1.5">
                    <Link
                      href="/account"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 hover:text-black"
                    >
                      <FiUser className="h-4 w-4 text-neutral-500" />
                      <span>My Account</span>
                    </Link>

                    <Link
                      href="/orders"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 hover:text-black"
                    >
                      <Package className="h-4 w-4 text-neutral-500" />
                      <span>My Orders</span>
                    </Link>
                  </div>

                  <div className="border-t border-neutral-100 p-2">
                    <button
                      type="button"
                      disabled={isSigningOut}
                      onClick={handleSignOut}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{isSigningOut ? 'Signing out...' : 'Sign Out'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthMode('signin')}
              aria-label="Account"
              className="cursor-pointer transition hover:text-black"
            >
              <FiUser className="h-[18px] w-[18px] stroke-[1.6]" />
            </button>
          )}

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="transition hover:text-black"
          >
            <FiStar className="h-[18px] w-[18px] stroke-[1.6]" />
          </Link>

          <CartIcon />
        </div>
      </nav>

      <Separator className="bg-neutral-200" />

      <CartDrawer />

      <Dialog
        open={authMode !== null}
        onOpenChange={(open) => {
          if (!open) setAuthMode(null)
        }}
      >
        <DialogContent className="max-h-[90vh] w-[95vw] overflow-y-auto border-none bg-transparent p-0 shadow-none sm:max-w-6xl">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {authMode === 'signup' ? 'FASCO Create Account' : 'FASCO Sign In'}
            </DialogTitle>
          </DialogHeader>

          {authMode === 'signup' && (
            <Signup
              onSwitchToSignin={() => setAuthMode('signin')}
              onSuccess={() => setAuthMode(null)}
            />
          )}

          {authMode === 'signin' && (
            <SignIn
              onSwitchToSignup={() => setAuthMode('signup')}
              onSuccess={() => setAuthMode(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </header>
  )
}

export default ShopNav