import type { Metadata } from 'next'
import Link from 'next/link'
import { RotateCcw, Clock, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Return Policy',
  description: 'WoodMuse Return Policy - Learn about our 30-day return policy and how to initiate a return.',
}

export default function ReturnsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-secondary via-background to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Policy</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Returns & Refunds
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                We want you to love your WoodMuse purchase. If you&apos;re not satisfied, we&apos;re here to help.
              </p>
            </div>
          </div>
        </section>

        {/* Key Info */}
        <section className="py-12 border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">30-Day Returns</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Return unused items within 30 days of delivery.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <RotateCcw className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Easy Process</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Contact us to initiate a return and receive a prepaid label.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Full Refund</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Receive a full refund to your original payment method.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              <div className="animate-fade-up">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  Return Eligibility
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To be eligible for a return, items must meet the following criteria:
                </p>
                <ul className="space-y-3">
                  {[
                    'Item is in original, unused condition',
                    'Item is in original packaging with all tags attached',
                    'Return is initiated within 30 days of delivery',
                    'Item is not a custom or personalized order',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="animate-fade-up delay-100">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  Non-Returnable Items
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The following items cannot be returned:
                </p>
                <ul className="space-y-3">
                  {[
                    'Custom or personalized items',
                    'Items marked as final sale',
                    'Items that have been assembled or modified',
                    'Items showing signs of use or damage',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="animate-fade-up delay-200">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  How to Initiate a Return
                </h2>
                <ol className="space-y-4">
                  {[
                    { step: 1, text: 'Contact our customer service team at returns@woodmuse.com with your order number.' },
                    { step: 2, text: 'Receive a Return Merchandise Authorization (RMA) number and prepaid shipping label.' },
                    { step: 3, text: 'Pack the item securely in its original packaging with the RMA number visible.' },
                    { step: 4, text: 'Drop off the package at your nearest carrier location.' },
                    { step: 5, text: 'Receive your refund within 5-7 business days of our receiving the return.' },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-4 text-muted-foreground">
                      <span className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0 text-sm font-semibold text-foreground">
                        {item.step}
                      </span>
                      {item.text}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="animate-fade-up delay-300">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  Refund Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Once we receive and inspect your return, we will process your refund to the original 
                  payment method. Please allow 5-7 business days for the refund to appear on your 
                  statement. Original shipping costs are non-refundable unless the return is due to 
                  our error or a defective product.
                </p>
              </div>

              <div className="animate-fade-up delay-400 p-6 rounded-2xl bg-secondary/50 border border-border">
                <h3 className="font-semibold text-foreground mb-4">Need Help?</h3>
                <p className="text-muted-foreground mb-4">
                  Our customer service team is here to assist with any questions about returns or exchanges.
                </p>
                <Button asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
