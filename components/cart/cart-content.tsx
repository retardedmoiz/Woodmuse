'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/lib/store'
import { PRODUCTS } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'

export function CartContent() {
  const { state, removeFromCart, updateCartQuantity, clearCart, settings } = useStore()

  const currency = settings?.currency || 'USD'
  const freeShippingThreshold = settings?.freeShippingThreshold || 150
  const shippingCost = settings?.shippingCost || 15

  const cartItems = state.cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId)
    return { ...item, product }
  }).filter((item) => item.product)

  const subtotal = cartItems.reduce((total, item) => {
    return total + (item.product?.priceInCents ?? 0) * item.quantity
  }, 0)

  const isFreeShipping = subtotal >= (freeShippingThreshold * 100)
  const shipping = isFreeShipping ? 0 : (shippingCost * 100)
  const tax = Math.round(subtotal * 0.08) // 8% tax
  const total = subtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-medium text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Button asChild>
          <Link href="/shop">
            Continue Shopping
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-12">
      {/* Cart Items */}
      <div className="lg:col-span-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
          </p>
          <Button variant="ghost" size="sm" onClick={clearCart} className="text-muted-foreground">
            Clear Cart
          </Button>
        </div>

        <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.productId} className="flex gap-4 sm:gap-6">
              <Link
                href={`/product/${item.product!.slug}`}
                className="relative h-24 w-24 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-secondary"
              >
                <Image
                  src={item.product!.images[0] || "/placeholder.svg"}
                  alt={item.product!.name}
                  fill
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between py-1">
                <div>
                  <Link
                    href={`/product/${item.product!.slug}`}
                    className="font-medium text-foreground hover:text-primary transition-colors line-clamp-1"
                  >
                    {item.product!.name}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatPrice(item.product!.priceInCents, currency)} each
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-10 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                      disabled={item.quantity >= (item.product?.stock ?? 0)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-foreground">
                      {formatPrice(item.product!.priceInCents * item.quantity, currency)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.productId)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/shop" className="text-sm text-primary hover:underline inline-flex items-center">
            <ArrowRight className="h-4 w-4 mr-1 rotate-180" />
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-4 mt-10 lg:mt-0">
        <div className="rounded-2xl bg-card border border-border p-6 sticky top-24">
          <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
            Order Summary
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium text-foreground">{formatPrice(subtotal, currency)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium text-foreground">
                {isFreeShipping ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  formatPrice(shipping, currency)
                )}
              </span>
            </div>
            {!isFreeShipping && (
              <p className="text-xs text-muted-foreground">
                Add {formatPrice((freeShippingThreshold * 100) - subtotal, currency)} more for free shipping
              </p>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span className="font-medium text-foreground">{formatPrice(tax, currency)}</span>
            </div>

            <Separator />

            <div className="flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-lg text-foreground">{formatPrice(total, currency)}</span>
            </div>
          </div>

          <Button className="w-full mt-6" size="lg" asChild>
            <Link href="/checkout">
              Proceed to Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <div className="mt-6 space-y-3">
            <div className="flex items-start gap-3 text-sm">
              <div className="h-5 w-5 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                <svg className="h-3 w-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-muted-foreground">Secure checkout with SSL encryption</p>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <div className="h-5 w-5 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                <svg className="h-3 w-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-muted-foreground">30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
