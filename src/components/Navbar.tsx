'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { LogOut, Menu, Package, ShoppingBag, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import SignIn from './SignIn'
import Signup from './Signup'

type AuthMode = 'signin' | 'signup' | null

interface NavItem {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Deals', href: '/deals' },
  { label: 'New Arrivals', href: '/new-arrival' },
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
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const user = session?.user
  const userRole = (user as { role?: string } | undefined)?.role ?? 'CUSTOMER'
  const isAuthenticated = status === 'authenticated' && Boolean(user)
  const initials = getUserInitials(user?.name, user?.email)

  useEffect(() => {
    if (status === 'unauthenticated') {
      setAuthMode('signin')
    } else if (status === 'authenticated') {
      setAuthMode(null)
    }
  }, [status])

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
    setMobileSheetOpen(false)
    await signOut({ callbackUrl: '/' })
  }

  return (
    <header className="w-full bg-white px-4 py-4 text-[#222222] sm:px-8 md:px-12 md:py-5">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="font-serif text-3xl tracking-tight text-[#333333] sm:text-4xl"
        >
          FASCO
        </Link>

        {/* Right Side: Desktop Links + Avatar/SignUp + Mobile Sheet Trigger */}
        <div className="flex items-center gap-3 sm:gap-5 md:gap-10 lg:gap-14">
          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-6 text-sm font-normal text-[#484848] md:flex md:gap-10 md:text-base">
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
                <button
                  type="button"
                  onClick={() => setAuthMode('signin')}
                  className={`cursor-pointer ${getLinkClassName(authMode === 'signin')}`}
                >
                  Sign in
                  {authMode === 'signin' && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-black"
                    />
                  )}
                </button>
              </li>
            )}
          </ul>

          {/* Avatar OR Sign Up Button (Visible on all screens) */}
          {status === 'loading' ? (
            <div className="h-9 w-9 animate-pulse rounded-full bg-neutral-100" />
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
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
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
            <Button
              type="button"
              variant="default"
              size="lg"
              onClick={() => setAuthMode('signup')}
              className="h-9 cursor-pointer bg-black px-4 text-xs text-white shadow-md hover:bg-neutral-800 sm:h-10 sm:px-6 sm:text-sm"
            >
              Sign Up
            </Button>
          )}

          {/* Mobile Menu Icon -> Opens Sheet */}
          <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#222222] transition hover:bg-neutral-100 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>
              }
            />

            <SheetContent
              side="right"
              className="flex w-[280px] flex-col justify-between bg-white p-6 sm:w-[320px]"
            >
              <div>
                <SheetHeader className="border-b border-neutral-100 pb-4 text-left">
                  <SheetTitle className="font-serif text-2xl font-normal tracking-tight text-[#333333]">
                    FASCO
                  </SheetTitle>
                </SheetHeader>

                <ul className="mt-6 flex flex-col gap-4 text-base text-[#484848]">
                  {navItems.map((item) => {
                    const isActive = isActiveRoute(pathname, item.href)

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileSheetOpen(false)}
                          className={`block py-1 transition ${
                            isActive
                              ? 'font-semibold text-black underline decoration-2 underline-offset-8'
                              : 'hover:text-black'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}

                  {!isAuthenticated && status !== 'loading' && (
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileSheetOpen(false)
                          setAuthMode('signin')
                        }}
                        className="w-full cursor-pointer py-1 text-left transition hover:text-black"
                      >
                        Sign in
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              <div className="border-t border-neutral-100 pt-4">
                {isAuthenticated && user ? (
                  <button
                    type="button"
                    disabled={isSigningOut}
                    onClick={handleSignOut}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{isSigningOut ? 'Signing out...' : 'Sign Out'}</span>
                  </button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => {
                      setMobileSheetOpen(false)
                      setAuthMode('signup')
                    }}
                    className="w-full cursor-pointer bg-black text-white hover:bg-neutral-800"
                  >
                    Sign Up
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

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

export default Navbar