import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with WoodMuse. We are here to help with questions about our handcrafted wooden furniture, orders, or custom pieces.',
}

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    details: 'hello@woodmuse.com',
    description: 'We respond within 24 hours',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: '+1 (555) 123-4567',
    description: 'Mon-Fri, 9am-6pm EST',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    details: '123 Artisan Way, Portland, OR',
    description: 'By appointment only',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Monday - Friday',
    description: '9:00 AM - 6:00 PM EST',
  },
]

const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business days delivery.',
  },
  {
    question: 'Do you offer custom pieces?',
    answer: 'Yes! We work with our artisan partners to create custom pieces. Contact us to discuss your vision.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for unused items in original packaging. Custom pieces are final sale.',
  },
  {
    question: 'How do I care for wooden furniture?',
    answer: 'We recommend regular dusting and occasional treatment with natural wood oil. Avoid direct sunlight and moisture.',
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
          <div className="absolute bottom-0 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Get in Touch</span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mt-4">
                We&apos;d Love to Hear From You
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Whether you have a question about our products, need help with an order,
                or want to discuss a custom piece, our team is here to help.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 border-y border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={item.title}
                  className="text-center p-6 rounded-2xl bg-background border border-border hover-lift animate-fade-up"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="inline-flex h-14 w-14 rounded-2xl bg-secondary items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <p className="text-primary font-semibold mt-1">{item.details}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & FAQs */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Contact Form */}
              <div className="animate-fade-up">
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  Send Us a Message
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </p>

                <form className="mt-8 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" className="h-12" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" className="h-12" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help?" className="h-12" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      className="min-h-[150px] resize-none"
                    />
                  </div>

                  <Button size="lg" className="w-full h-14 hover-lift">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* FAQs */}
              <div className="animate-fade-up delay-200">
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Find quick answers to common questions below.
                </p>

                <div className="mt-8 space-y-6">
                  {faqs.map((faq, index) => (
                    <div
                      key={faq.question}
                      className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors"
                    >
                      <h3 className="font-medium text-foreground">{faq.question}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section Placeholder */}
        <section className="h-96 bg-secondary/50 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="mt-4 text-muted-foreground">
                Visit our showroom at 123 Artisan Way, Portland, OR
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                By appointment only - Contact us to schedule a visit
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
