'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ShieldCheck, Truck, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import WhatsappCheckout from '@/components/checkout/whatsapp-checkout'
import { useStore } from '@/lib/store'
import { getProductById } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'

const securityFeatures = (threshold: number, currency: string) => [
  { icon: ShieldCheck, text: 'Secure SSL encryption' },
  { icon: Truck, text: `Free shipping over ${formatPrice(threshold * 100, currency)}` },
  { icon: Clock, text: '30-day returns' },
]

export default function CheckoutPage() {
  const { state, cartTotal, clearCart, settings } = useStore()
  const currency = settings?.currency || 'USD'
  const freeShippingThreshold = settings?.freeShippingThreshold || 150
  const shippingCost = settings?.shippingCost || 15
  const isFreeShipping = cartTotal >= (freeShippingThreshold * 100)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading checkout...</div>
        </main>
        <Footer />
      </div>
    )
  }

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center py-16">
              <h1 className="font-serif text-3xl font-semibold text-foreground">
                Your cart is empty
              </h1>
              <p className="mt-4 text-muted-foreground">
                Add some items to your cart before checking out.
              </p>
              <Button className="mt-8" asChild>
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const cartItems = state.cart.map(item => ({
    productId: item.productId,
    quantity: item.quantity,
  }))

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Button variant="ghost" className="mb-8" asChild>
            <Link href="/cart">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cart
            </Link>
          </Button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Order Summary */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-24">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Order Summary
                </h2>

                <div className="bg-card rounded-2xl border border-border p-6">
                  <div className="space-y-4 max-h-[400px] overflow-y-auto">
                    {state.cart.map((item) => {
                      const product = getProductById(item.productId)
                      if (!product) return null

                      return (
                        <div key={item.productId} className="flex gap-4">
                          <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-secondary shrink-0">
                            <Image
                              src={product.images[0] || '/placeholder.svg'}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-foreground line-clamp-1">
                              {product.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Qty: {item.quantity}
                            </p>
                            <p className="font-medium text-foreground mt-1">
                              {formatPrice(product.priceInCents * item.quantity, currency)}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="border-t border-border mt-6 pt-6 space-y-3">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>{formatPrice(cartTotal, currency)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span>{isFreeShipping ? 'Free' : formatPrice(shippingCost * 100, currency)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-foreground pt-3 border-t border-border">
                      <span>Total</span>
                      <span>{formatPrice(isFreeShipping ? cartTotal : cartTotal + (shippingCost * 100), currency)}</span>
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="mt-6 flex flex-wrap gap-4">
                  {securityFeatures(freeShippingThreshold, currency).map((feature: any) => (
                    <div key={feature.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <feature.icon className="h-4 w-4 text-accent" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="order-1 lg:order-2">
              <h1 className="font-serif text-3xl font-semibold text-foreground mb-6">
                Checkout
              </h1>

              <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <WhatsappCheckout cartItems={cartItems} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
