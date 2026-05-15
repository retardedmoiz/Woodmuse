import Link from 'next/link'
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Order Confirmed',
  description: 'Your order has been successfully placed. Thank you for shopping with WoodMuse.',
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-24 lg:py-32">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-8">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground">
              Thank You for Your Order!
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Your order has been successfully placed. We&apos;re preparing your handcrafted pieces 
              with care and will ship them to you soon.
            </p>
          </div>

          <div className="animate-fade-up delay-200 mt-12 bg-card rounded-2xl border border-border p-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 text-left">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Order Confirmation</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    A confirmation email with your order details has been sent to your email address.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 text-left">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Shipping Updates</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    You&apos;ll receive tracking information once your order ships within 2-3 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-up delay-300 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 hover-lift" asChild>
              <Link href="/shop">
                Continue Shopping
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent" asChild>
              <Link href="/dashboard/orders">View My Orders</Link>
            </Button>
          </div>

          <div className="animate-fade-up delay-400 mt-16 p-6 rounded-2xl bg-secondary/50 border border-border">
            <p className="text-sm text-muted-foreground">
              Have questions about your order? Contact our support team at{' '}
              <a href="mailto:support@woodmuse.com" className="text-primary hover:underline">
                support@woodmuse.com
              </a>{' '}
              or call us at{' '}
              <a href="tel:+15551234567" className="text-primary hover:underline">
                +1 (555) 123-4567
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
