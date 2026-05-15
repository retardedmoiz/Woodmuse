import React from "react"
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import { StoreProvider } from '@/lib/store'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: {
    default: 'WoodMuse | Premium Wooden Home Décor & Furniture',
    template: '%s | WoodMuse',
  },
  description: 'Discover handcrafted wooden clocks, tables, and home décor. Premium quality, affordable luxury. Shop antique wooden tables, luxury wooden crafts, and unique home accents.',
  keywords: [
    'wooden clocks online',
    'wooden home décor',
    'luxury wooden crafts',
    'antique wooden tables',
    'affordable wooden furniture',
    'handcrafted wood products',
    'premium home décor',
  ],
  authors: [{ name: 'WoodMuse' }],
  creator: 'WoodMuse',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'WoodMuse',
    title: 'WoodMuse | Premium Wooden Home Décor & Furniture',
    description: 'Discover handcrafted wooden clocks, tables, and home décor. Premium quality, affordable luxury.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WoodMuse | Premium Wooden Home Décor & Furniture',
    description: 'Discover handcrafted wooden clocks, tables, and home décor. Premium quality, affordable luxury.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfbf7' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <StoreProvider>
          {children}
          <Toaster position="bottom-right" />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  )
}
