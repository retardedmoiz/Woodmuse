import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ShopContent } from '@/components/shop/shop-content'
import { Skeleton } from '@/components/ui/skeleton'

export const metadata: Metadata = {
  title: 'Shop All Products',
  description: 'Browse our collection of handcrafted wooden clocks, tables, home décor, and crafts. Premium quality wooden furniture and accessories.',
  keywords: [
    'wooden clocks online',
    'wooden home décor',
    'luxury wooden crafts',
    'antique wooden tables',
    'handcrafted wood products',
  ],
}

function ShopSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-square rounded-xl" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  )
}

import { getProducts } from "@/lib/actions"

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; sort?: string; minPrice?: string; maxPrice?: string }>
}) {
  const params = await searchParams
  const products = await getProducts()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32 pb-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
              {params.category ? params.category.charAt(0).toUpperCase() + params.category.slice(1) : 'All Products'}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {params.search
                ? `Search results for "${params.search}"`
                : 'Discover our curated collection of handcrafted wooden pieces'
              }
            </p>
          </div>

          <Suspense fallback={<ShopSkeleton />}>
            <ShopContent searchParams={params} products={products} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  )
}
