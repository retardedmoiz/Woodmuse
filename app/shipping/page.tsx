import type { Metadata } from 'next'
import { Truck, Clock, Globe, Package } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description: 'WoodMuse Shipping Policy - Learn about our shipping methods, delivery times, and international shipping options.',
}

const shippingMethods = [
  {
    name: 'Standard Shipping',
    time: '5-7 Business Days',
    price: 'Free over $150 / $15 under',
    description: 'Reliable ground shipping for domestic orders.',
  },
  {
    name: 'Express Shipping',
    time: '2-3 Business Days',
    price: '$25',
    description: 'Expedited shipping for time-sensitive orders.',
  },
  {
    name: 'White Glove Delivery',
    time: '7-10 Business Days',
    price: '$99+',
    description: 'Premium delivery with in-home setup for large furniture.',
  },
]

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-secondary via-background to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Delivery</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Shipping Policy
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                We take great care in packaging and shipping your handcrafted pieces.
              </p>
            </div>
          </div>
        </section>

        {/* Shipping Methods */}
        <section className="py-16 lg:py-24 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-8">
              Shipping Methods
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {shippingMethods.map((method) => (
                <div key={method.name} className="bg-card rounded-2xl border border-border p-6 hover-lift">
                  <h3 className="font-semibold text-foreground text-lg">{method.name}</h3>
                  <div className="flex items-center gap-2 mt-2 text-accent">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm font-medium">{method.time}</span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mt-3">{method.price}</div>
                  <p className="text-sm text-muted-foreground mt-2">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              <div className="animate-fade-up">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    International Shipping
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  We currently ship to the United States, Canada, United Kingdom, and Australia. 
                  International orders may be subject to customs duties and import taxes, which are 
                  the responsibility of the recipient. Delivery times for international orders 
                  typically range from 10-21 business days depending on the destination.
                </p>
              </div>

              <div className="animate-fade-up delay-100">
                <div className="flex items-center gap-3 mb-4">
                  <Package className="h-6 w-6 text-primary" />
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    Packaging & Handling
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Each piece is carefully wrapped in protective materials and custom-fitted packaging 
                  to ensure safe arrival. Larger furniture items are secured with corner protectors, 
                  foam padding, and double-walled cardboard. We use sustainable packaging materials 
                  whenever possible.
                </p>
              </div>

              <div className="animate-fade-up delay-200">
                <div className="flex items-center gap-3 mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    Order Tracking
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Once your order ships, you will receive an email with tracking information. 
                  You can also track your order by logging into your account and visiting the 
                  Orders section. Please allow 24-48 hours for tracking information to become 
                  active after receiving your shipping confirmation.
                </p>
              </div>

              <div className="animate-fade-up delay-300 p-6 rounded-2xl bg-secondary/50 border border-border">
                <h3 className="font-semibold text-foreground mb-2">Processing Time</h3>
                <p className="text-muted-foreground">
                  Most orders are processed within 1-2 business days. Custom and made-to-order 
                  items may require additional processing time of 2-4 weeks. You will be notified 
                  of any delays via email.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
