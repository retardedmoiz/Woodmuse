import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Leaf, Award, Users, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Discover the story behind WoodMuse - premium handcrafted wooden home décor and furniture. Learn about our artisan partners, sustainable practices, and commitment to quality.',
}

const values = [
  {
    icon: Leaf,
    title: 'Sustainability First',
    description: 'We source only FSC-certified and reclaimed wood, ensuring every piece contributes to forest preservation rather than depletion.',
  },
  {
    icon: Award,
    title: 'Artisan Excellence',
    description: 'Each WoodMuse piece is crafted by skilled artisans who have honed their craft over generations, combining traditional techniques with modern design.',
  },
  {
    icon: Users,
    title: 'Community Focused',
    description: 'We partner with local craftsmen communities worldwide, providing fair wages and preserving traditional woodworking heritage.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every product tells a story. From the grain of the wood to the final finish, passion is embedded in every detail.',
  },
]

const milestones = [
  { year: '2015', title: 'The Beginning', description: 'Founded with a vision to bring authentic woodcraft to modern homes.' },
  { year: '2017', title: 'First Workshop', description: 'Opened our first artisan workshop partnering with master craftsmen.' },
  { year: '2019', title: 'Global Expansion', description: 'Expanded our network to 50+ artisan partners across 3 continents.' },
  { year: '2022', title: 'Sustainability Award', description: 'Recognized for our commitment to sustainable forestry practices.' },
  { year: '2025', title: '10,000 Happy Homes', description: 'Milestone of furnishing homes worldwide with our handcrafted pieces.' },
  { year: '2026', title: 'Carbon Neutral', description: 'Achieved carbon neutrality across our entire supply chain.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 sm:pt-32">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="animate-fade-up">
                <span className="text-accent font-medium text-sm uppercase tracking-widest">Our Story</span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mt-4 leading-tight">
                  Crafting Timeless Beauty from Nature&apos;s Canvas
                </h1>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  WoodMuse was born from a simple belief: that the beauty of natural wood,
                  shaped by skilled hands, has the power to transform any space into a sanctuary.
                  Since 2015, we&apos;ve been on a mission to connect discerning homeowners with
                  the world&apos;s finest artisan woodworkers.
                </p>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Every piece in our collection carries the soul of its maker and the story of
                  its origin - from sustainably sourced forests to the workshops where ancient
                  techniques meet contemporary design.
                </p>
              </div>

              <div className="relative animate-fade-up delay-200">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/hero-bg.jpg"
                    alt="Artisan crafting wooden furniture"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-card rounded-2xl p-6 shadow-xl border border-border">
                  <div className="text-5xl font-serif font-bold text-primary">9+</div>
                  <div className="text-muted-foreground mt-1">Years of Craftsmanship</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 lg:py-32 bg-card border-y border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Our Values</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                What We Stand For
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-to-br from-secondary to-accent/20 items-center justify-center mb-6 shadow-lg">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey Timeline */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Our Journey</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                Milestones Along the Way
              </h2>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`relative flex flex-col lg:flex-row lg:items-center gap-8 animate-fade-up ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      }`}
                    style={{ animationDelay: `${(index + 1) * 100}ms` }}
                  >
                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:pl-12'}`}>
                      <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover-lift">
                        <span className="text-accent font-medium text-sm">{milestone.year}</span>
                        <h3 className="font-serif text-2xl font-semibold text-foreground mt-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground mt-3 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex h-4 w-4 rounded-full bg-accent shadow-lg" />

                    <div className="lg:w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {[
                { value: '500+', label: 'Unique Products' },
                { value: '50+', label: 'Artisan Partners' },
                { value: '10,000+', label: 'Happy Customers' },
                { value: '15', label: 'Countries Served' },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="text-5xl sm:text-6xl font-serif font-bold">{stat.value}</div>
                  <div className="text-primary-foreground/70 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto animate-fade-up">
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground">
                Ready to Transform Your Space?
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Explore our curated collection and discover the perfect piece to complement your home.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button size="lg" className="h-14 px-8 hover-lift" asChild>
                  <Link href="/shop">
                    Shop Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent" asChild>
                  <Link href="/contact">Get in Touch</Link>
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
