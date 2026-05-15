'use client'

import { useCallback } from 'react'
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

import { startCheckoutSession, startSingleProductCheckout } from '@/app/actions/stripe'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CartItem {
  productId: string
  quantity: number
}

interface CheckoutProps {
  cartItems?: CartItem[]
  productId?: string
  quantity?: number
}

export default function CheckoutEmbed({ cartItems, productId, quantity = 1 }: CheckoutProps) {
  const fetchClientSecret = useCallback(async () => {
    if (cartItems && cartItems.length > 0) {
      return startCheckoutSession(cartItems)
    } else if (productId) {
      return startSingleProductCheckout(productId, quantity)
    }
    throw new Error('Either cartItems or productId must be provided')
  }, [cartItems, productId, quantity])

  return (
    <div id="checkout" className="w-full">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{ fetchClientSecret }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
