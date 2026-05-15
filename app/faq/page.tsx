import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about WoodMuse products, shipping, returns, and more.',
}

const faqCategories = [
  {
    title: 'Products & Quality',
    faqs: [
      {
        question: 'Are all products handmade?',
        answer: 'Yes, all WoodMuse products are handcrafted by skilled artisans using traditional woodworking techniques. Each piece is unique and may have slight variations in grain pattern and color, which is a hallmark of authentic handmade furniture.',
      },
      {
        question: 'What types of wood do you use?',
        answer: 'We use a variety of sustainably sourced hardwoods including walnut, oak, cherry, maple, teak, and mango wood. All our wood is either FSC-certified or reclaimed from sustainable sources.',
      },
      {
        question: 'How do I care for my wooden furniture?',
        answer: 'We recommend dusting regularly with a soft cloth and treating the wood with natural oil or wax every 6-12 months. Avoid placing items in direct sunlight or near heat sources. Wipe up spills immediately and use coasters under beverages.',
      },
      {
        question: 'Do products come assembled?',
        answer: 'Most decorative items and smaller pieces come fully assembled. Larger furniture items may require some assembly - clear instructions and necessary hardware are included. White glove delivery includes full assembly.',
      },
    ],
  },
  {
    title: 'Ordering & Payment',
    faqs: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and Apple Pay through our secure Stripe payment processing.',
      },
      {
        question: 'Can I modify or cancel my order?',
        answer: 'Orders can be modified or cancelled within 2 hours of placement. After this window, orders enter processing and cannot be changed. Please contact us immediately if you need to make changes.',
      },
      {
        question: 'Do you offer custom orders?',
        answer: 'Yes! We work with our artisan partners to create custom pieces. Contact us with your specifications for a quote. Custom orders typically have a 4-8 week lead time and require a 50% deposit.',
      },
      {
        question: 'Are prices in USD?',
        answer: 'Yes, all prices on our website are in US Dollars (USD). For international orders, your bank will convert the charge to your local currency at the current exchange rate.',
      },
    ],
  },
  {
    title: 'Shipping & Delivery',
    faqs: [
      {
        question: 'How long does shipping take?',
        answer: 'Standard shipping takes 5-7 business days within the US. Express shipping (2-3 days) is available for an additional fee. International orders typically take 10-21 business days.',
      },
      {
        question: 'Do you offer free shipping?',
        answer: 'Yes! We offer free standard shipping on all orders over $150 within the continental United States. Orders under $150 have a flat $15 shipping fee.',
      },
      {
        question: 'Do you ship internationally?',
        answer: 'We currently ship to the United States, Canada, United Kingdom, and Australia. International orders may be subject to customs duties and taxes which are the responsibility of the recipient.',
      },
      {
        question: 'How is furniture shipped?',
        answer: 'Large furniture items are carefully packaged with custom crating, foam padding, and corner protectors. We use trusted freight carriers for oversized items. White glove delivery is available for in-home setup.',
      },
    ],
  },
  {
    title: 'Returns & Warranty',
    faqs: [
      {
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for unused items in original packaging. Custom and personalized items are final sale. Return shipping costs are the customer\'s responsibility unless the return is due to our error.',
      },
      {
        question: 'What warranty do you offer?',
        answer: 'All WoodMuse products come with a 1-year limited warranty against manufacturing defects. This covers structural issues and craftsmanship defects but does not cover normal wear, damage from misuse, or environmental factors.',
      },
      {
        question: 'What if my item arrives damaged?',
        answer: 'Please inspect your order upon delivery and report any damage within 48 hours. Take photos of the damage and packaging, then contact us. We will arrange a replacement or full refund at no cost to you.',
      },
      {
        question: 'How do I start a return?',
        answer: 'Contact our customer service team at returns@woodmuse.com with your order number. We\'ll provide a Return Merchandise Authorization (RMA) number and prepaid shipping label for domestic returns.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-secondary via-background to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Support</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Frequently Asked Questions
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Find answers to common questions about our products, shipping, and policies.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {faqCategories.map((category, index) => (
                <div
                  key={category.title}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    {category.title}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${category.title}-${faqIndex}`}
                        className="bg-card rounded-xl border border-border px-6"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-16 text-center p-8 rounded-2xl bg-secondary/50 border border-border animate-fade-up">
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                Still Have Questions?
              </h3>
              <p className="mt-4 text-muted-foreground">
                Our customer service team is happy to help with any questions not covered here.
              </p>
              <Button size="lg" className="mt-6 hover-lift" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
