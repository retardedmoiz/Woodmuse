'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { PRODUCTS } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'
import { toast } from 'sonner'

export function WishlistContent() {
  const { state, removeFromWishlist, addToCart, toggleCart } = useStore()

  const wishlistItems = state.wishlist.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId)
    return { ...item, product }
  }).filter((item) => item.product)

  const handleAddToCart = (productId: string, productName: string) => {
    addToCart(productId, 1)
    toast.success(`${productName} added to cart`, {
      action: {
        label: 'View Cart',
        onClick: () => toggleCart(true),
      },
    })
  }

  const handleRemove = (productId: string) => {
    removeFromWishlist(productId)
    toast.info('Removed from wishlist')
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
          <Heart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-medium text-foreground mb-2">Your wishlist is empty</h2>
        <p className="text-muted-foreground mb-6">
          Save items you love by clicking the heart icon on any product.
        </p>
        <Button asChild>
          <Link href="/shop">
            Browse Products
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div>
      <p className="text-muted-foreground mb-6">
        {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistItems.map((item) => (
          <div key={item.productId} className="group relative">
            <Link 
              href={`/product/${item.product!.slug}`}
              className="block relative aspect-square overflow-hidden rounded-xl bg-secondary"
            >
              <Image
                src={item.product!.images[0] || "/placeholder.svg"}
                alt={item.product!.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Button
              variant="secondary"
              size="icon"
              className="absolute top-3 right-3 h-9 w-9 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => handleRemove(item.productId)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>

            <div className="mt-4 space-y-2">
              <Link 
                href={`/product/${item.product!.slug}`}
                className="font-medium text-foreground hover:text-primary transition-colors line-clamp-1"
              >
                {item.product!.name}
              </Link>
              <p className="text-sm text-muted-foreground line-clamp-1">
                {item.product!.shortDescription}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">
                  {formatPrice(item.product!.priceInCents)}
                </span>
                {item.product!.stock > 0 ? (
                  <Button 
                    size="sm"
                    onClick={() => handleAddToCart(item.productId, item.product!.name)}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                ) : (
                  <span className="text-sm text-muted-foreground">Out of Stock</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" asChild>
          <Link href="/shop">
            Continue Shopping
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
