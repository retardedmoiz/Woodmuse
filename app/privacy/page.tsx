import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'WoodMuse Privacy Policy - Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-secondary via-background to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Legal</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Privacy Policy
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
                    1. Introduction
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    WoodMuse (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to
                    protecting your personal data. This privacy policy explains how we collect, use,
                    disclose, and safeguard your information when you visit our website or make a purchase.
                  </p>
                </div>

                <div className="animate-fade-up delay-100">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    2. Information We Collect
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We collect information you provide directly to us, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Name, email address, and contact information</li>
                    <li>Billing and shipping addresses</li>
                    <li>Payment information (processed securely through Stripe)</li>
                    <li>Order history and preferences</li>
                    <li>Communications you send to us</li>
                    <li>Account credentials if you create an account</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-200">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    3. How We Use Your Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Process and fulfill your orders</li>
                    <li>Communicate with you about your orders and account</li>
                    <li>Send promotional communications (with your consent)</li>
                    <li>Improve our website and services</li>
                    <li>Detect and prevent fraud</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-300">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    4. Information Sharing
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We do not sell your personal information. We may share your information with:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4">
                    <li>Service providers who assist in our operations (payment processing, shipping)</li>
                    <li>Professional advisors (lawyers, accountants)</li>
                    <li>Law enforcement when required by law</li>
                    <li>Business partners with your consent</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-400">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    5. Data Security
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your
                    personal data against unauthorized access, alteration, disclosure, or destruction.
                    All payment transactions are encrypted using SSL technology and processed through
                    Stripe&apos;s secure payment infrastructure.
                  </p>
                </div>

                <div className="animate-fade-up delay-500">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    6. Cookies
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use cookies and similar tracking technologies to enhance your experience on our
                    website. You can control cookie preferences through your browser settings. Essential
                    cookies are necessary for the website to function properly, while optional cookies
                    help us analyze website traffic and personalize content.
                  </p>
                </div>

                <div className="animate-fade-up delay-600">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    7. Your Rights
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Depending on your location, you may have the following rights:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Access to your personal data</li>
                    <li>Correction of inaccurate data</li>
                    <li>Deletion of your data</li>
                    <li>Data portability</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Withdraw consent at any time</li>
                  </ul>
                </div>

                <div className="animate-fade-up delay-700">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    8. Children&apos;s Privacy
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our website is not intended for children under 16 years of age. We do not knowingly
                    collect personal information from children. If you believe we have collected
                    information from a child, please contact us immediately.
                  </p>
                </div>

                <div className="animate-fade-up delay-800">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    9. Changes to This Policy
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this privacy policy from time to time. We will notify you of any
                    changes by posting the new policy on this page and updating the &ldquo;Last updated&rdquo;
                    date. We encourage you to review this policy periodically.
                  </p>
                </div>

                <div className="animate-fade-up pt-8 border-t border-border">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    10. Contact Us
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us:
                  </p>
                  <div className="mt-4 p-6 rounded-2xl bg-card border border-border">
                    <p className="text-foreground font-medium">WoodMuse Privacy Team</p>
                    <p className="text-muted-foreground mt-2">Email: privacy@woodmuse.com</p>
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
