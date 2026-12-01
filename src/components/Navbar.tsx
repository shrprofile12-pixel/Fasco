'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { ChevronDown, LogOut, Package, ShoppingBag, User } from 'lucide-react'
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

function getUserInitials(name?: string | null, email?: string | null): string {
  const trimmedName = name?.trim()
  if (trimmedName) {
    const parts = trimmedName.split(/\s+/)
    const initials = parts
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

const Navbar = () => {
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)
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
        setConfirmLogout(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSignOut = async () => {
    setIsSigningOut(true)
    await signOut({ callbackUrl: '/' })
  }

  return (
    <header className="w-full bg-white px-6 py-5 text-[#222222] sm:px-12">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6"
      >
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

            {!isAuthenticated && status !== 'loading' && (
              <li>
                <Link
                  href="/signin"
                  aria-current={isActiveRoute(pathname, '/signin') ? 'page' : undefined}
                  className={getLinkClassName(isActiveRoute(pathname, '/signin'))}
                >
                  Sign in
                  {isActiveRoute(pathname, '/signin') && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-black"
                    />
                  )}
                </Link>
              </li>
            )}
          </ul>

          {status === 'loading' ? (
            <div className="h-10 w-10 animate-pulse rounded-full bg-neutral-100" />
          ) : isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              {/* Avatar Trigger Button */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((prev) => !prev)
                  setConfirmLogout(false)
                }}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 bg-white p-1 pr-2.5 transition hover:border-neutral-400"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || user.email || 'User avatar'}
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
                    {initials}
                  </div>
                )}
                <ChevronDown
                  className={`h-4 w-4 text-neutral-600 transition-transform ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2.5 w-72 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
                >
                  {/* Account Details Header */}
                  <div className="border-b border-neutral-100 bg-neutral-50/70 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || 'User avatar'}
                          referrerPolicy="no-referrer"
                          className="h-11 w-11 shrink-0 rounded-full border border-neutral-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-sm font-medium text-white">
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

                  {/* Account Links */}
                  <div className="py-1.5">
                    <Link
                      href="/account"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 hover:text-black"
                    >
                      <User className="h-4 w-4 text-neutral-500" />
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

                    <Link
                      href="/cart"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 hover:text-black"
                    >
                      <ShoppingBag className="h-4 w-4 text-neutral-500" />
                      <span>Shopping Bag</span>
                    </Link>
                  </div>

                  {/* Logout Section with Confirmation */}
                  <div className="border-t border-neutral-100 p-2">
                    {!confirmLogout ? (
                      <button
                        type="button"
                        onClick={() => setConfirmLogout(true)}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    ) : (
                      <div className="rounded-lg bg-red-50/80 p-2.5">
                        <p className="text-xs font-medium text-neutral-800">
                          Are you sure you want to sign out?
                        </p>
                        <div className="mt-2 flex items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={isSigningOut}
                            onClick={() => setConfirmLogout(false)}
                            className="cursor-pointer rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={isSigningOut}
                            onClick={handleSignOut}
                            className="cursor-pointer rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-red-700 disabled:opacity-60"
                          >
                            {isSigningOut ? 'Signing out...' : 'Yes, Sign Out'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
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
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar