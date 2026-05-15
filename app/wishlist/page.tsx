import type { Metadata } from 'next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WishlistContent } from '@/components/wishlist/wishlist-content'

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'Your saved items and favorites.',
}

export default function WishlistPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32 pb-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-8">
            My Wishlist
          </h1>
          <WishlistContent />
        </div>
      </main>

      <Footer />
    </div>
  )
}
