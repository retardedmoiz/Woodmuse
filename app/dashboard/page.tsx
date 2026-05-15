import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Package, Heart, User, Settings, ArrowRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { getCurrentUser } from '@/lib/auth'
import { DEMO_ORDERS } from '@/lib/data/orders'
import { formatPrice } from '@/lib/types'

export const metadata: Metadata = {
  title: 'My Dashboard',
  description: 'Manage your WoodMuse account.',
}

export default async function DashboardPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  const userOrders = DEMO_ORDERS.filter(o => o.userId === user.id).slice(0, 3)

  const dashboardCards = [
    {
      icon: Package,
      title: 'My Orders',
      description: `${userOrders.length} recent orders`,
      href: '/dashboard/orders',
    },
    {
      icon: Heart,
      title: 'Wishlist',
      description: 'Saved items',
      href: '/wishlist',
    },
    {
      icon: User,
      title: 'Profile',
      description: 'Edit your information',
      href: '/dashboard/profile',
    },
    {
      icon: Settings,
      title: 'Settings',
      description: 'Account preferences',
      href: '/dashboard/settings',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-10">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
              Welcome, {user.name.split(' ')[0]}!
            </h1>
            <p className="mt-2 text-muted-foreground">
              Manage your orders, wishlist, and account settings.
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {dashboardCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <card.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground">{card.description}</p>
              </Link>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                Recent Orders
              </h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/orders">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {userOrders.length > 0 ? (
              <div className="space-y-4">
                {userOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-secondary/30"
                  >
                    <div>
                      <p className="font-medium text-foreground">Order #{order.id.slice(-8)}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-sm font-medium capitalize px-3 py-1 rounded-full ${
                        order.status === 'delivered' 
                          ? 'bg-green-100 text-green-700' 
                          : order.status === 'shipped'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {order.status}
                      </span>
                      <span className="font-semibold text-foreground">
                        {formatPrice(order.totalInCents)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No orders yet</p>
                <Button className="mt-4" asChild>
                  <Link href="/shop">Start Shopping</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
