'use client'

import React, { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import StripePaymentForm from '@/components/checkout/StripePaymentForm'
import { formatCurrency } from '@/utils/productDetailUtils'
import {
  calculateDiscount,
  FREE_SHIPPING_THRESHOLD,
} from '@/lib/checkout/pricing'
import { getFreeShippingRemaining } from '@/utils/cartUtils'
import { selectSubtotal, useCartStore } from '@/lib/cart/useCartStore'

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)
const emptySubscribe = () => () => {}

function normalizeImageSrc(src: unknown): string {
  if (typeof src !== 'string') return '/placeholder.png'
  const trimmed = src.trim()
  if (!trimmed) return '/placeholder.png'
  if (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed
  }
  return `/${trimmed}`
}

export default function CheckoutPage() {
  const { data: session } = useSession()
  const items = useCartStore((state) => state.items)
  const giftWrap = useCartStore((state) => state.giftWrap)
  const setGiftWrap = useCartStore((state) => state.setGiftWrap)
  const clearCart = useCartStore((state) => state.clearCart)
  const subtotal = useCartStore(selectSubtotal)

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [country, setCountry] = useState('United States')
  const [phone, setPhone] = useState('')

  const [discountInput, setDiscountInput] = useState('')
  const [appliedCode, setAppliedCode] = useState<string | undefined>(undefined)
  const [discountError, setDiscountError] = useState('')

  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [serverTotal, setServerTotal] = useState<number | null>(null)
  const [loadingIntent, setLoadingIntent] = useState(false)
  const [formError, setFormError] = useState('')
  const [orderCompleted, setOrderCompleted] = useState(false)

  useEffect(() => {
    if (session?.user?.email && !email) {
      setEmail(session.user.email)
    }
    if (session?.user?.name && !firstName && !lastName) {
      const parts = session.user.name.trim().split(/\s+/)
      setFirstName(parts[0] ?? '')
      setLastName(parts.slice(1).join(' '))
    }
  }, [session, email, firstName, lastName])

  const remainingForFreeShipping = getFreeShippingRemaining(subtotal)
  const shippingCost =
    items.length === 0 ? 0 : remainingForFreeShipping === 0 ? 0 : 15
  const { discount } = calculateDiscount(subtotal, appliedCode)
  const estimatedTotal = Math.max(0, subtotal + shippingCost - discount)
  const displayTotal = serverTotal ?? estimatedTotal

  const handleApplyDiscount = () => {
    const code = discountInput.trim().toUpperCase()
    if (!code) return
    const check = calculateDiscount(subtotal, code)
    if (check.appliedCode) {
      setAppliedCode(check.appliedCode)
      setDiscountError('')
    } else {
      setAppliedCode(undefined)
      setDiscountError('Invalid code. Try FASCO10 or WELCOME15.')
    }
  }

  const handleInitializePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    setLoadingIntent(true)

    try {
      const res = await fetch('/api/checkout/payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName,
          lastName,
          address,
          city,
          postalCode,
          country,
          phone,
          giftWrap,
          discountCode: appliedCode,
          items: items.map((item) => ({
            slug: item.slug,
            title: item.title,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
          })),
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setFormError(data.error || 'Failed to start checkout.')
        setLoadingIntent(false)
        return
      }

      setClientSecret(data.clientSecret)
      setOrderNumber(data.orderNumber)
      setServerTotal(data.total)
    } catch {
      setFormError('Network error while starting checkout.')
    } finally {
      setLoadingIntent(false)
    }
  }

  const handlePaymentSuccess = () => {
    clearCart()
    setOrderCompleted(true)
  }

  if (!mounted) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse rounded-xl bg-neutral-100" />
      </main>
    )
  }

  if (orderCompleted) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-black sm:text-4xl">
          Payment Confirmed!
        </h1>
        <p className="mt-2 text-sm text-[#666666]">
          Order <strong className="text-black">{orderNumber}</strong> is now
          confirmed in our system. Receipt sent to{' '}
          <strong className="text-black">{email}</strong>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            nativeButton={false}
            className="bg-black px-6 text-xs text-white hover:bg-neutral-800"
            render={<Link href="/products">Continue Shopping</Link>}
          />
          <Button
            nativeButton={false}
            variant="outline"
            className="border-black px-6 text-xs text-black hover:bg-neutral-100"
            render={<Link href="/orders">View My Orders</Link>}
          />
        </div>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-3xl text-black">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-[#666666]">
          Add items to your shopping bag before proceeding to checkout.
        </p>
        <Button
          nativeButton={false}
          className="mt-6 bg-black px-8 py-5 text-xs text-white hover:bg-neutral-800"
          render={<Link href="/products">Explore Collection</Link>}
        />
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <header className="border-b border-[#EAEAEA] bg-white px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="font-serif text-3xl tracking-tight text-[#333333]"
          >
            FASCO
          </Link>
          <div className="flex items-center gap-2 text-xs text-[#666666]">
            <Lock className="h-3.5 w-3.5 text-black" />
            <span>Stripe Encrypted Checkout</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-normal text-black sm:text-4xl">
          FASCO Checkout
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            {!clientSecret ? (
              <form onSubmit={handleInitializePayment} className="space-y-8">
                <section>
                  <h2 className="font-serif text-xl text-black">Contact</h2>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="mt-3 h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                  />
                </section>

                <section>
                  <h2 className="font-serif text-xl text-black">Delivery</h2>
                  <div className="mt-3 space-y-3">
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="h-11 w-full rounded-[4px] border border-[#DCDCDC] bg-white px-3.5 text-xs text-black outline-none focus:border-black"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="United Arab Emirates">
                        United Arab Emirates
                      </option>
                      <option value="Pakistan">Pakistan</option>
                    </select>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                      />
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                      />
                    </div>

                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street Address, Apartment, Suite"
                      className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                      />
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="Postal Code"
                        className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                      />
                    </div>

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className="h-11 w-full rounded-[4px] border border-[#DCDCDC] px-3.5 text-xs text-black outline-none focus:border-black"
                    />
                  </div>
                </section>

                {formError && (
                  <p className="rounded-[4px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loadingIntent}
                  className="flex h-12 w-full cursor-pointer items-center justify-center rounded-[4px] bg-black text-xs font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingIntent
                    ? 'Preparing Secure Payment...'
                    : `Continue to Payment · ${formatCurrency(estimatedTotal)}`}
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-[4px] border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3 text-xs">
                  <span>
                    Order <strong>{orderNumber}</strong> for{' '}
                    <strong>{email}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setClientSecret(null)}
                    className="cursor-pointer font-medium underline"
                  >
                    Edit details
                  </button>
                </div>

                <Elements
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    appearance: { theme: 'stripe' },
                  }}
                >
                  <StripePaymentForm
                    total={displayTotal}
                    onPaid={handlePaymentSuccess}
                  />
                </Elements>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-6">
              <h2 className="font-serif text-lg text-black">Order Summary</h2>

              <div className="mt-4 max-h-80 space-y-4 overflow-y-auto border-b border-[#EAEAEA] pb-4 pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3.5">
                    <div className="relative h-16 w-14 shrink-0 rounded bg-white p-1">
                      <img
                        src={normalizeImageSrc(item.image)}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold text-white">
                        {item.quantity}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-sm text-black">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#8A8A8A]">
                        {item.color} · {item.size}
                      </p>
                    </div>

                    <p className="text-xs font-medium text-black">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs text-[#666666]">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  disabled={Boolean(clientSecret)}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-black accent-black"
                />
                <span>
                  For <strong className="text-black">$10.00</strong> please wrap
                  the product
                </span>
              </label>

              {!clientSecret && (
                <>
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={discountInput}
                      onChange={(e) => setDiscountInput(e.target.value)}
                      placeholder="Discount code (FASCO10 / WELCOME15)"
                      className="h-10 flex-1 rounded-[4px] border border-[#DCDCDC] bg-white px-3 text-xs text-black outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={handleApplyDiscount}
                      className="h-10 cursor-pointer rounded-[4px] bg-black px-4 text-xs font-medium text-white transition hover:bg-neutral-800"
                    >
                      Apply
                    </button>
                  </div>
                  {discountError && (
                    <p className="mt-1.5 text-[11px] text-red-600">
                      {discountError}
                    </p>
                  )}
                </>
              )}

              <div className="mt-5 space-y-2.5 border-t border-[#EAEAEA] pt-4 text-xs">
                <div className="flex justify-between text-[#666666]">
                  <span>Subtotal</span>
                  <span className="font-medium text-black">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({appliedCode})</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#666666]">
                  <span>
                    Shipping{' '}
                    {shippingCost === 0 && (
                      <span className="text-emerald-700">
                        (Over ${FREE_SHIPPING_THRESHOLD})
                      </span>
                    )}
                  </span>
                  <span className="font-medium text-black">
                    {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-[#EAEAEA] pt-3 text-base font-medium text-black">
                  <span className="font-serif">Total</span>
                  <span>{formatCurrency(displayTotal)}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#666666]">
                <ShieldCheck className="h-4 w-4 text-black" />
                <span>Guarantee safe & secure checkout</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}