'use client'

import React, { useState } from 'react'
import {
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js'
import { formatCurrency } from '@/utils/productDetailUtils'

interface StripePaymentFormProps {
  total: number
  onPaid: () => void
}

export default function StripePaymentForm({
  total,
  onPaid,
}: StripePaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [paying, setPaying] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setPaying(true)
    setErrorMessage('')

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    })

    setPaying(false)

    if (error) {
      setErrorMessage(error.message || 'Payment failed. Please try again.')
      return
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      onPaid()
    }
  }

  return (
    <form onSubmit={handleConfirmPayment} className="space-y-4">
      <div className="rounded-[4px] border border-[#DCDCDC] bg-white p-4">
        <PaymentElement />
      </div>

      {errorMessage && (
        <p className="rounded-[4px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || paying}
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-[4px] bg-black text-xs font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {paying ? 'Confirming Payment...' : `Pay Now · ${formatCurrency(total)}`}
      </button>
    </form>
  )
}