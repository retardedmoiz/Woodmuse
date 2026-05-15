'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/lib/store'
import { PRODUCTS } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'

export function CartSheet() {
  const {
    state,
    toggleCart,
    removeFromCart,
    updateCartQuantity,
    settings,
  } = useStore()

  const currency = settings?.currency || 'USD'

  const cartItems = state.cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId)
    return { ...item, product }
  }).filter((item) => item.product)

  const subtotal = cartItems.reduce((total, item) => {
    return total + (item.product?.priceInCents ?? 0) * item.quantity
  }, 0)

  return (
    <Sheet open={state.isCartOpen} onOpenChange={(open) => toggleCart(open)}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-serif text-xl">Shopping Cart</SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-foreground">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some beautiful pieces to get started
              </p>
            </div>
            <Button onClick={() => toggleCart(false)} asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cartItems.map((item) => (
                  <div key={item.productId} className="flex gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image
                        src={item.product!.images[0] || "/placeholder.svg"}
                        alt={item.product!.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/product/${item.product!.slug}`}
                          className="font-medium text-foreground hover:text-primary transition-colors line-clamp-1"
                          onClick={() => toggleCart(false)}
                        >
                          {item.product!.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(item.product!.priceInCents, currency)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7 bg-transparent"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7 bg-transparent"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item.productId)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">
                    {subtotal >= (settings?.freeShippingThreshold || 150) * 100 ? 'Free' : formatPrice((settings?.shippingCost || 15) * 100, currency)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="font-medium">
                    {formatPrice(subtotal + (subtotal >= (settings?.freeShippingThreshold || 150) * 100 ? 0 : (settings?.shippingCost || 15) * 100), currency)}
                  </span>
                </div>
              </div>

              <SheetFooter className="gap-2 sm:gap-2">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => toggleCart(false)}
                  asChild
                >
                  <Link href="/cart">View Cart</Link>
                </Button>
                <Button className="flex-1" onClick={() => toggleCart(false)} asChild>
                  <Link href="/checkout">Checkout</Link>
                </Button>
              </SheetFooter>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
