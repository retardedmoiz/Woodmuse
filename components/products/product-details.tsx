'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Heart, Minus, Plus, Truck, RotateCcw, Shield, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { Product, formatPrice, calculateDiscount } from '@/lib/types'
import { getCategoryById } from '@/lib/data/products'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, toggleCart, settings } = useStore()

  const currency = settings?.currency || 'USD'
  const category = getCategoryById(product.categoryId)
  const discount = calculateDiscount(product.priceInCents, product.compareAtPriceInCents ?? 0)
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product.id, quantity)
    toast.success(`${quantity} x ${product.name} added to cart`, {
      action: {
        label: 'View Cart',
        onClick: () => toggleCart(true),
      },
    })
  }

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast.info('Removed from wishlist')
    } else {
      addToWishlist(product.id)
      toast.success('Added to wishlist')
    }
  }

  return (
    <div>
      {/* Breadcrumb */}
      {/* Breadcrumb */}
      <nav className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-bold text-muted-foreground/60 mb-12 animate-fade-in">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <div className="w-1 h-1 rounded-full bg-primary/20" />
        <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
        {category && (
          <>
            <div className="w-1 h-1 rounded-full bg-primary/20" />
            <Link
              href={`/shop?category=${category.slug}`}
              className="hover:text-primary transition-colors"
            >
              {category.name}
            </Link>
          </>
        )}
        <div className="w-1 h-1 rounded-full bg-primary/20" />
        <span className="text-foreground tracking-widest">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Gallery Support Column */}
        <div className="lg:col-span-1 hidden lg:flex flex-col gap-4">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={cn(
                'relative aspect-square overflow-hidden border transition-all duration-500',
                selectedImage === index
                  ? 'border-primary opacity-100'
                  : 'border-transparent opacity-40 hover:opacity-100'
              )}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${product.name} - ${index}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main Image */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden bg-secondary/5"
          >
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-[2s] hover:scale-110"
              priority
            />
            {discount > 0 && (
              <div className="absolute top-8 left-8">
                <span className="bg-primary text-white text-[10px] uppercase tracking-[0.3em] font-bold px-4 py-2 backdrop-blur-md">
                  -{discount}%
                </span>
              </div>
            )}
          </motion.div>

          {/* Mobile Thumbnails */}
          <div className="flex lg:hidden gap-3 mt-4 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  'relative h-20 w-20 shrink-0 overflow-hidden border transition-all',
                  selectedImage === index ? 'border-primary' : 'border-transparent'
                )}
              >
                <Image src={image} alt={product.name} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <h1 className="font-serif text-4xl lg:text-5xl text-foreground font-light tracking-wider leading-tight">
              {product.name}
            </h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {formatPrice(product.priceInCents, currency)}
            </span>
            {product.compareAtPriceInCents && (
              <span className="text-xl text-muted-foreground/50 line-through font-light tracking-wide">
                {formatPrice(product.compareAtPriceInCents, currency)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className={cn("h-1.5 w-1.5 rounded-full", product.stock > 0 ? "bg-green-500" : "bg-destructive")} />
            <span className={cn("text-[10px] uppercase tracking-[0.2em] font-bold", product.stock > 0 ? "text-green-600" : "text-destructive")}>
              {product.stock > 0 ? `In Stock / Ready to Ship` : 'Currently Unavailable'}
            </span>
          </div>

          <Separator className="opacity-50" />

          {product.stock > 0 && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/60">Quantity</span>
                <div className="flex items-center border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-12 w-12 rounded-none hover:bg-secondary/50"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center text-xs font-bold">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-12 w-12 rounded-none hover:bg-secondary/50"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 h-16 rounded-none bg-primary text-white hover:bg-black transition-all uppercase tracking-[0.2em] text-[10px] font-bold"
                  onClick={handleAddToCart}
                >
                  Acquire Piece
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-16 w-16 rounded-none border-border hover:bg-secondary transition-all"
                  onClick={handleWishlistToggle}
                >
                  <Heart className={cn('h-5 w-5 transition-all', inWishlist && 'fill-primary text-primary')} />
                </Button>
              </div>
            </div>
          )}

          {/* Artisanal Services */}
          <div className="grid grid-cols-3 gap-8 py-4 border-y border-border/10">
            <div className="text-center group">
              <Truck className="h-5 w-5 mx-auto mb-3 text-foreground/40 group-hover:text-primary transition-colors" />
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Logistics</p>
            </div>
            <div className="text-center group">
              <RotateCcw className="h-5 w-5 mx-auto mb-3 text-foreground/40 group-hover:text-primary transition-colors" />
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground">30-Day Return</p>
            </div>
            <div className="text-center group">
              <Shield className="h-5 w-5 mx-auto mb-3 text-foreground/40 group-hover:text-primary transition-colors" />
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Certified</p>
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue="description" className="w-full">
            <AccordionItem value="description" className="border-border/50">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.3em] font-bold hover:no-underline py-6">
                The Story
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light leading-relaxed text-base first-letter:uppercase">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping" className="border-border/50">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.3em] font-bold hover:no-underline py-6">
                Shipping & Handling
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light leading-relaxed text-sm space-y-4">
                <p>
                  Orders over {settings ? formatPrice(settings.freeShippingThreshold * 100, settings.currency) : '$150'} enjoy complimentary white-glove delivery.
                </p>
                <p>
                  Processed within our atelier in 48 hours. Each piece is crated with sustainable materials for safe arrival.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="care" className="border-border/50">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.3em] font-bold hover:no-underline py-6">
                Care & Heritage
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-light leading-relaxed text-sm space-y-4">
                <p>
                  Wipe with a soft, dry cloth. Avoid exposure to extreme temperatures. Re-oil annually to preserve its soul.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/shop?search=${encodeURIComponent(tag)}`}
                  className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground hover:bg-secondary/80 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
