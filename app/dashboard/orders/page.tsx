import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { ChevronRight, Package } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { getCurrentUser } from '@/lib/auth'
import { getOrdersByUserId } from '@/lib/data/orders'
import { formatPrice } from '@/lib/types'

export const metadata: Metadata = {
  title: 'My Orders',
  description: 'View your order history.',
}

export default async function OrdersPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  const orders = getOrdersByUserId(user.id)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/dashboard" className="hover:text-primary transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Orders</span>
          </nav>

          <h1 className="font-serif text-3xl font-semibold text-foreground mb-8">
            Order History
          </h1>

          {orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-4 sm:p-6 bg-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                      <div>
                        <p className="text-xs text-muted-foreground">Order ID</p>
                        <p className="font-medium text-foreground">#{order.id.slice(-8)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-medium text-foreground">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="font-semibold text-foreground">
                          {formatPrice(order.totalInCents)}
                        </p>
                      </div>
                    </div>
                    <span className={`text-sm font-medium capitalize px-3 py-1 rounded-full ${
                      order.status === 'delivered' 
                        ? 'bg-green-100 text-green-700' 
                        : order.status === 'shipped'
                        ? 'bg-blue-100 text-blue-700'
                        : order.status === 'cancelled'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Order Items */}
                  <div className="p-4 sm:p-6 space-y-4">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex gap-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary">
                          <Image
                            src={item.productImage || "/placeholder.svg"}
                            alt={item.productName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{item.productName}</p>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity} x {formatPrice(item.priceInCents)}
                          </p>
                        </div>
                        <p className="font-medium text-foreground">
                          {formatPrice(item.priceInCents * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address */}
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0">
                    <p className="text-sm text-muted-foreground mb-1">Shipped to</p>
                    <p className="text-sm text-foreground">
                      {order.shippingAddress.fullName}, {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-card border border-border rounded-2xl">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-medium text-foreground mb-2">No orders yet</h2>
              <p className="text-muted-foreground mb-6">
                When you place an order, it will appear here.
              </p>
              <Button asChild>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
