'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/shop' },
    { name: 'Wooden Clocks', href: '/shop?category=clocks' },
    { name: 'Wooden Tables', href: '/shop?category=tables' },
    { name: 'Home Décor', href: '/shop?category=decor' },
    { name: 'Wooden Crafts', href: '/shop?category=crafts' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQs', href: '/faq' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Shipping Policy', href: '/shipping' },
    { name: 'Return Policy', href: '/returns' },
  ],
}

export function Footer() {
  const { settings } = useStore()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <footer className="bg-background border-t border-border/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Superior Editorial Footer */}
        <div className="py-24 grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24">
          {/* Brand Philosophy */}
          <div className="md:col-span-4 lg:col-span-5 space-y-8">
            <Link href="/" className="inline-block transition-transform duration-500 hover:scale-105">
              <div className="relative h-16 w-56 sm:h-20 sm:w-64 transition-all duration-500">
                <Image
                  src="/logo.png"
                  alt={settings?.storeName || 'WoodMuse Logo'}
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-muted-foreground text-lg leading-relaxed font-light tracking-wide max-w-sm">
              {settings?.storeDescription || 'Curating sustainable, heirloom-quality wooden masterpieces for the modern home. Handcrafted in our atelier, where every piece tells a story of natural beauty.'}
            </p>
            <div className="flex gap-8 pt-4">
              <a href="#" className="text-foreground/40 hover:text-primary transition-all duration-500 transform hover:-translate-y-1">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground/40 hover:text-primary transition-all duration-500 transform hover:-translate-y-1">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="mailto:hello@woodmuse.com" className="text-foreground/40 hover:text-primary transition-all duration-500 transform hover:-translate-y-1">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Nav - Two columns for desktop */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40">Collections</h4>
              <ul className="space-y-5">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 tracking-wide font-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40">Atelier</h4>
              <ul className="space-y-5">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 tracking-wide font-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 col-span-2 md:col-span-1">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40">Legal</h4>
              <ul className="space-y-5">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 tracking-wide font-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar - Pure Minimalist */}
        <div className="py-12 border-t border-border/5 flex flex-col sm:flex-row items-center justify-between gap-8">
          <p className="text-[10px] text-muted-foreground tracking-[0.3em] uppercase font-bold">
            &copy; {mounted ? new Date().getFullYear() : '2024'} {settings?.storeName || 'WoodMuse'} Atelier — Crafted in Earth
          </p>
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3 group cursor-pointer">
              <span className="text-[9px] text-muted-foreground tracking-[0.3em] uppercase font-bold group-hover:text-primary transition-colors">
                Region: {settings?.currency || 'USD'}
              </span>
            </div>
            <div className="h-px w-8 bg-border/20" />
            <span className="text-[9px] text-muted-foreground tracking-[0.3em] uppercase font-bold">
              All Rights Reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
