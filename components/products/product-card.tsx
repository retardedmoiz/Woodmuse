'use client'

import React from "react"
import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { Product, formatPrice, calculateDiscount } from '@/lib/types'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, toggleCart, settings } = useStore()
  const currency = settings?.currency || 'USD'

  const discount = calculateDiscount(
    product.priceInCents,
    product.compareAtPriceInCents ?? 0
  )
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product.id, 1)
    toast.success(`${product.name} added to cart`, {
      action: {
        label: 'View Cart',
        onClick: () => toggleCart(true),
      },
    })
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast.info('Removed from wishlist')
    } else {
      addToWishlist(product.id)
      toast.success('Added to wishlist')
    }
  }

  return (
    <div className={cn('group block relative bg-background transition-all duration-700', className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary/5 mb-6">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-[1.5s] ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          />
        </Link>

        {/* Minimalist Badge */}
        {discount > 0 && (
          <div className="absolute top-6 left-6 z-10">
            <span className="bg-primary/90 text-white text-[9px] uppercase tracking-[0.3em] px-3 py-1 font-bold backdrop-blur-md">
              -{discount}%
            </span>
          </div>
        )}

        {/* Quick Wishlist Action */}
        <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <button
            className="text-foreground/40 hover:text-primary transition-colors"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-all duration-300',
                inWishlist ? 'fill-primary text-primary' : 'text-current'
              )}
            />
          </button>
        </div>

        {/* Quick Add - High End Bar */}
        {product.stock > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-[0.8s] ease-[0.16, 1, 0.3, 1] z-20">
            <Button
              className="w-full h-14 rounded-none bg-white text-black hover:bg-black hover:text-white transition-all uppercase tracking-[0.2em] text-[10px] font-bold shadow-2xl border-none"
              onClick={handleAddToCart}
            >
              Add to Collection
            </Button>
          </div>
        )}
      </div>

      {/* Product Information - Editorial Layout */}
      <div className="text-center px-4 pb-4">
        <Link href={`/product/${product.slug}`} className="block space-y-3">
          <h3 className="font-serif text-xl text-foreground font-light tracking-wider group-hover:text-primary transition-colors duration-500">
            {product.name}
          </h3>
          <div className="flex items-center justify-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/80">
              {formatPrice(product.priceInCents, currency)}
            </span>
            {product.compareAtPriceInCents && (
              <span className="text-[10px] text-muted-foreground line-through tracking-widest font-light">
                {formatPrice(product.compareAtPriceInCents, currency)}
              </span>
            )}
          </div>
        </Link>
      </div>
    </div>
  )
}
