'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Truck, Shield, Leaf, Award, Star, Play, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductCard } from '@/components/products/product-card'
import { Product, formatPrice } from '@/lib/types'
import { CATEGORIES } from '@/lib/data/products'
import { cn } from '@/lib/utils'
import { useStore } from '@/lib/store'

interface HomePageClientProps {
  featuredProducts: Product[]
  newArrivals: Product[]
  products: Product[]
}



const testimonials = [
  {
    quote: "The craftsmanship is absolutely stunning. Each piece feels like a work of art that adds warmth to our home.",
    author: "Sarah Mitchell",
    role: "Interior Designer",
    rating: 5,
  },
  {
    quote: "WoodMuse pieces are investment worthy. The live edge coffee table we purchased is the centerpiece of our living room.",
    author: "James Chen",
    role: "Architect",
    rating: 5,
  },
  {
    quote: "Exceptional quality and customer service. The attention to detail in every piece is remarkable.",
    author: "Emma Thompson",
    role: "Homeowner",
    rating: 5,
  },
]

export default function HomePageClient({ featuredProducts, newArrivals, products }: HomePageClientProps) {
  const { settings } = useStore()


  const dynamicFeatures = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: `Complimentary delivery on orders over ${settings ? formatPrice(settings.freeShippingThreshold * 100, settings.currency) : '$150'}`,
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'Bank-grade encryption for your safety',
    },
    {
      icon: Leaf,
      title: 'Sustainably Sourced',
      description: 'Eco-conscious materials & practices',
    },
    {
      icon: Award,
      title: 'Lifetime Quality',
      description: 'Handcrafted excellence guaranteed',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* Hero Section - Superior Lifestyle Experience */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <motion.div
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src="/images/site/cozy-interior.jpg"
                alt="Cozy wooden interior"
                fill
                className="object-cover object-center brightness-[0.8]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
            </motion.div>
          </div>

          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <div className="overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="text-white/80 uppercase tracking-[0.5em] text-xs font-bold block mb-4"
                >
                  Est. 2024 — Handcrafted Excellence
                </motion.span>
              </div>

              <h1 className="font-serif text-6xl sm:text-8xl lg:text-9xl xl:text-[10rem] text-white font-light leading-[1.05] tracking-tight">
                The Art of <br />
                <span className="italic font-normal">Living Well</span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="text-white/70 text-lg sm:text-xl font-light tracking-wide max-w-2xl mx-auto"
              >
                Curating sustainable, heirloom-quality wooden masterpieces for the modern home.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.8 }}
                className="flex justify-center pt-10"
              >
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-black hover:text-white rounded-none px-12 h-16 uppercase tracking-[0.2em] text-xs font-bold transition-all duration-500 shadow-2xl"
                  asChild
                >
                  <Link href="/shop">Explore Collection</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
          >
            <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
          </motion.div>
        </section>

        {/* The Atelier Section - Crafting visual story */}
        <section className="py-24 lg:py-40 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative aspect-[4/5] rounded-none overflow-hidden"
              >
                <Image
                  src="/images/site/workshop.jpg"
                  alt="Our workshop"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="space-y-8"
              >
                <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold">L'Atelier</span>
                <h2 className="font-serif text-4xl lg:text-6xl text-foreground font-light leading-tight">
                  Where Every <span className="italic">Shaving</span> Tells a Story
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  In our workshop, time slows down. We honor the material, listening to the grain and respecting the heritage of every piece of wood we touch. It's not just furniture; it's a piece of our soul.
                </p>
                <div className="pt-4">
                  <Link
                    href="/about"
                    className="group inline-flex items-center text-sm uppercase tracking-widest font-bold text-foreground"
                  >
                    Our craftsmanship
                    <div className="ml-4 w-12 h-px bg-foreground transition-all duration-300 group-hover:w-20" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* The Essence of Wood - Materials Showcase */}
        <section className="relative py-24 lg:py-48 overflow-hidden bg-secondary/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
              <div className="flex-1 order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8"
                >
                  <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold block">The Material Soul</span>
                  <h2 className="font-serif text-4xl lg:text-7xl text-foreground font-light leading-tight">
                    Honoring <br />the <span className="italic">Essence</span>
                  </h2>
                  <p className="text-muted-foreground text-xl leading-relaxed max-w-md font-light">
                    Every piece begins with a choice. We select timber that speaks—wood with knots, swirls, and stories etched into its grains over decades.
                  </p>
                  <div className="flex flex-col gap-6 pt-4">
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest">Premium Selection</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Only the top 5% of timber</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Leaf className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest">Natural Oils</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Organic, non-toxic finishes</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="flex-1 order-1 lg:order-2 w-full">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-square lg:aspect-[4/5] overflow-hidden shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-1000"
                >
                  <Image
                    src="/images/site/firewood.png"
                    alt="Stacked firewood texture"
                    fill
                    className="object-cover transition-transform duration-[2s] hover:scale-110"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Forest Roots - Origin Story: Premium Editorial Redesign */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
          <div className="absolute inset-0 z-0 w-full lg:w-3/5">
            <motion.div
              initial={{ y: "-10%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="relative h-full w-full"
            >
              <Image
                src="/images/site/forest-logs.jpg"
                alt="Forest logs"
                fill
                className="object-cover brightness-90 grayscale-[0.2]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background" />
            </motion.div>
          </div>

          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-end">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="lg:w-1/2 p-8 lg:p-20 bg-background/90 backdrop-blur-2xl border border-border/50 shadow-2xl relative"
              >
                {/* Decorative floating element */}
                <div className="absolute -top-12 -left-12 hidden lg:flex w-24 h-24 border border-primary/20 items-center justify-center">
                  <div className="w-12 h-12 bg-primary/5 animate-pulse" />
                </div>

                <span className="text-primary uppercase tracking-[0.5em] text-xs font-bold block mb-8">Rooted in Earth</span>

                <h2 className="font-serif text-5xl lg:text-7xl text-foreground font-light mb-10 leading-[1.1]">
                  Sourced from <br />
                  <span className="italic font-normal text-primary">Ancient Forests</span>
                </h2>

                <p className="text-muted-foreground text-xl leading-relaxed font-light mb-12">
                  Sustainability is not a feature; it's our foundation. We partner with managed forests that respect the cycle of life, ensuring for every masterpiece created, a legacy is planted.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                  <div className="flex items-center gap-4 group">
                    <div className="h-px w-8 bg-primary/40 transition-all duration-500 group-hover:w-12" />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">100% Certified</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="h-px w-8 bg-primary/40 transition-all duration-500 group-hover:w-12" />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Regenerative</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-12 h-16 uppercase tracking-widest text-xs font-bold transition-all duration-500 w-full lg:w-fit"
                  asChild
                >
                  <Link href="/about">Our Green Pact</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features - Elegant Grid */}
        <section className="py-24 lg:py-32 border-y border-border bg-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-50">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {dynamicFeatures.map((feature, index) => (
                <div
                  key={feature.title}
                  className={cn(
                    "group flex flex-col items-center text-center animate-fade-up",
                    `delay-${(index + 1) * 100}`
                  )}
                >
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories - Minimalist Grid */}
        <section className="py-24 lg:py-40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-primary uppercase tracking-[0.3em] text-xs font-bold block mb-4">Browse by</span>
              <h2 className="font-serif text-4xl lg:text-6xl text-foreground font-light">
                Curated <span className="italic">Collections</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {CATEGORIES.map((category, index) => (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.slug}`}
                  className="group relative aspect-[3/4] overflow-hidden bg-secondary/10"
                >
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-white font-serif text-2xl lg:text-3xl font-light tracking-wider">
                        {category.name}
                      </h3>
                      <div className="mt-4 h-px w-0 bg-white mx-auto transition-all duration-500 group-hover:w-16" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products - Elegant Showcase */}
        <section className="py-24 lg:py-32 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
              <div className="animate-fade-up">
                <span className="text-accent font-medium text-sm uppercase tracking-widest">Bestsellers</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                  Featured Collection
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl text-lg">
                  Our most coveted pieces, chosen by discerning customers worldwide
                </p>
              </div>
              <Button variant="outline" size="lg" className="animate-fade-up delay-200 hover-lift w-fit bg-transparent" asChild>
                <Link href="/shop">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={cn(
                    "animate-fade-up",
                    `delay-${Math.min((index + 1) * 100, 800)}`
                  )}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials - Premium Social Proof */}
        <section className="py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-up">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">Testimonials</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.author}
                  className={cn(
                    "bg-card rounded-3xl p-8 shadow-lg border border-border/50 hover-lift animate-fade-up",
                    `delay-${(index + 1) * 100}`
                  )}
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="text-foreground text-lg leading-relaxed mb-8">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                      <span className="font-serif text-lg font-semibold text-primary">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Banner - Luxurious CTA */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-primary animate-fade-up">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id="wood-grain" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M0 20 Q10 10, 20 20 T40 20" stroke="currentColor" fill="none" strokeWidth="0.5" />
                      <path d="M0 30 Q10 20, 20 30 T40 30" stroke="currentColor" fill="none" strokeWidth="0.3" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#wood-grain)" />
                </svg>
              </div>

              <div className="relative px-8 py-16 sm:px-16 sm:py-24 lg:py-32 flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
                <div className="flex-1">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium mb-6">
                    Our Philosophy
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-primary-foreground leading-tight">
                    Crafted with Passion,<br />Built to Last Generations
                  </h2>
                  <p className="mt-6 text-primary-foreground/80 leading-relaxed max-w-xl text-lg">
                    Every WoodMuse piece is a testament to the art of woodworking. Our master artisans
                    combine centuries-old techniques with contemporary design, sourcing only the finest
                    sustainable materials to create furniture that becomes part of your family&apos;s story.
                  </p>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="mt-10 h-14 px-8 hover-lift"
                    asChild
                  >
                    <Link href="/about">
                      Discover Our Heritage
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className="lg:w-96 shrink-0">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: '500+', label: 'Unique Pieces' },
                      { value: '50+', label: 'Master Artisans' },
                      { value: '10K+', label: 'Happy Homes' },
                      { value: '4.9', label: 'Customer Rating' },
                    ].map((stat, index) => (
                      <div
                        key={stat.label}
                        className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-primary-foreground/15 transition-colors"
                      >
                        <div className="text-4xl sm:text-5xl font-serif font-bold text-primary-foreground">
                          {stat.value}
                        </div>
                        <div className="text-sm text-primary-foreground/70 mt-2">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
              <div className="animate-fade-up">
                <span className="text-accent font-medium text-sm uppercase tracking-widest">Just Arrived</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                  New Arrivals
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl text-lg">
                  The latest additions to our exclusive collection
                </p>
              </div>
              <Button variant="outline" size="lg" className="animate-fade-up delay-200 hover-lift w-fit bg-transparent" asChild>
                <Link href="/shop?sort=newest">
                  See All New
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
              {newArrivals.map((product, index) => (
                <div
                  key={product.id}
                  className={cn(
                    "animate-fade-up",
                    `delay-${(index + 1) * 100}`
                  )}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter - Elegant Subscription */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-secondary/50 border border-border animate-fade-up">
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

              <div className="relative text-center px-8 py-16 sm:px-16 sm:py-24">
                <span className="text-accent font-medium text-sm uppercase tracking-widest">Join Our Circle</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-foreground mt-4">
                  Stay Connected
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
                  Be the first to discover new collections, receive exclusive offers, and get inspired by artisan stories.
                </p>

                <form className="mt-10 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                  />
                  <Button type="submit" size="lg" className="h-14 px-8 hover-lift">
                    Subscribe
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                <p className="mt-6 text-sm text-muted-foreground">
                  By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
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
