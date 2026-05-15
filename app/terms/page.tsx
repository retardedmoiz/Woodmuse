import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'WoodMuse Terms of Service - Read our terms and conditions for using our website and services.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-secondary via-background to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Legal</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Terms of Service
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Last updated: January 1, 2024
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-neutral max-w-none">
              <div className="space-y-12">
                <div className="animate-fade-up">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    1. Agreement to Terms
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing or using WoodMuse&apos;s website and services, you agree to be bound by 
                    these Terms of Service. If you do not agree to these terms, please do not use our 
                    services. We reserve the right to modify these terms at any time, and changes will 
                    be effective immediately upon posting.
                  </p>
                </div>

                <div className="animate-fade-up delay-100">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    2. Products and Services
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    All products are handcrafted by our artisan partners and may have slight variations 
                    in color, grain, and dimensions. These variations are a natural characteristic of 
                    handmade wooden products and are not considered defects.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Product images are representative and may vary slightly from actual items</li>
                    <li>Dimensions are approximate and may have a tolerance of +/- 5%</li>
                    <li>Wood grain patterns are unique to each piece</li>
                    <li>We reserve the right to limit quantities or discontinue products</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-200">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    3. Ordering and Payment
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    When you place an order through our website:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>You warrant that you are at least 18 years old</li>
                    <li>You provide accurate and complete information</li>
                    <li>Payment is processed securely through Stripe</li>
                    <li>Prices are in USD and exclude applicable taxes and shipping</li>
                    <li>Order confirmation constitutes acceptance of your offer</li>
                    <li>We reserve the right to cancel orders due to pricing errors or stock issues</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-300">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    4. Shipping and Delivery
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Shipping terms and conditions:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Free standard shipping on orders over $150 within the continental US</li>
                    <li>Delivery times are estimates and not guaranteed</li>
                    <li>Risk of loss passes to you upon delivery to the carrier</li>
                    <li>International shipping may be subject to customs duties and taxes</li>
                    <li>We are not responsible for delays caused by carriers or customs</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-400">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    5. Returns and Refunds
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Our return policy:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>30-day return window for unused items in original packaging</li>
                    <li>Custom and personalized items are final sale</li>
                    <li>Return shipping costs are the customer&apos;s responsibility</li>
                    <li>Refunds are processed within 5-7 business days of receiving returned items</li>
                    <li>Original shipping costs are non-refundable</li>
                    <li>Items must be free from damage, wear, and alterations</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-500">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    6. Warranty
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    WoodMuse products come with a 1-year limited warranty against manufacturing defects. 
                    This warranty does not cover normal wear and tear, damage from misuse, improper care, 
                    or environmental factors. To make a warranty claim, please contact our customer service 
                    with your order number and photos of the defect.
                  </p>
                </div>

                <div className="animate-fade-up delay-600">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    7. Intellectual Property
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    All content on this website, including text, images, logos, and designs, is the 
                    property of WoodMuse or our licensors and is protected by copyright and trademark 
                    laws. You may not reproduce, distribute, or create derivative works without our 
                    express written permission.
                  </p>
                </div>

                <div className="animate-fade-up delay-700">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    8. User Accounts
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you create an account, you are responsible for maintaining the confidentiality 
                    of your login credentials and for all activities under your account. You agree to 
                    notify us immediately of any unauthorized use. We reserve the right to suspend or 
                    terminate accounts that violate these terms.
                  </p>
                </div>

                <div className="animate-fade-up delay-800">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    9. Limitation of Liability
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To the maximum extent permitted by law, WoodMuse shall not be liable for any 
                    indirect, incidental, special, consequential, or punitive damages arising from 
                    your use of our products or services. Our total liability shall not exceed the 
                    amount you paid for the product giving rise to the claim.
                  </p>
                </div>

                <div className="animate-fade-up">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    10. Governing Law
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms of Service shall be governed by and construed in accordance with the 
                    laws of the State of Oregon, United States, without regard to its conflict of law 
                    provisions. Any disputes shall be resolved in the courts of Multnomah County, Oregon.
                  </p>
                </div>

                <div className="animate-fade-up pt-8 border-t border-border">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    Contact Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    For questions about these Terms of Service, please contact us:
                  </p>
                  <div className="mt-4 p-6 rounded-2xl bg-card border border-border">
                    <p className="text-foreground font-medium">WoodMuse Legal Team</p>
                    <p className="text-muted-foreground mt-2">Email: legal@woodmuse.com</p>
                    <p className="text-muted-foreground">Address: 123 Artisan Way, Portland, OR 97201</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
