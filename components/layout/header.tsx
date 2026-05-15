'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, Search, ShoppingBag, Heart, User, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { CartSheet } from '@/components/cart/cart-sheet'
import { CATEGORIES } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const pathname = usePathname()
  const { state, cartCount, toggleCart, settings } = useStore()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)


  // Handle scroll effect for luxury glass header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <header className={cn(
      "fixed top-0 z-50 w-full transition-all duration-700 ease-[0.16, 1, 0.3, 1]",
      isScrolled || pathname !== '/'
        ? "bg-background/95 backdrop-blur-2xl border-b border-border/10"
        : "bg-transparent py-4"
    )}>
      {/* Editorial Top Bar */}
      {!isScrolled && (
        <div className="bg-primary/5 text-primary text-[10px] uppercase tracking-[0.4em] font-bold text-center py-2.5 animate-fade-down">
          Complimentary Worldwide Shipping on Orders Over {settings ? formatPrice(settings.freeShippingThreshold * 100, settings.currency) : (settings?.currency === 'gbp' ? '£150.00' : '$150.00')}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 lg:h-20 items-center justify-between">
          {/* Mobile menu button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-secondary/80 transition-colors duration-300">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[320px] p-0">
              <SheetHeader className="p-6 border-b border-border bg-secondary/30">
                <SheetTitle className="font-serif text-2xl text-primary">WoodMuse</SheetTitle>
              </SheetHeader>
              <nav className="p-6 flex flex-col gap-2">
                {navigation.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'text-lg font-medium py-3 px-4 rounded-lg transition-all duration-300 animate-fade-up',
                      pathname === item.href
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-secondary'
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="border-t border-border pt-6 mt-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-4">
                    Shop by Category
                  </p>
                  {CATEGORIES.map((category, index) => (
                    <Link
                      key={category.id}
                      href={`/shop?category=${category.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 py-3 px-4 rounded-lg text-foreground hover:bg-secondary transition-all duration-300 animate-fade-up"
                      style={{ animationDelay: `${(navigation.length + index) * 50}ms` }}
                    >
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {category.name}
                    </Link>
                  ))}
                </div>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo with elegant typography */}
          <Link href="/" className="flex items-center group py-2">
            <div className={cn(
              "relative h-16 w-56 sm:h-24 sm:w-[18rem] lg:h-28 lg:w-[22rem] transition-all duration-500",
              !isScrolled && pathname === '/' ? "brightness-0 invert opacity-90" : "brightness-100 opacity-100"
            )}>
              <Image
                src="/logo.png"
                alt={settings?.storeName || 'WoodMuse Logo'}
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop navigation with premium hover effects */}
          <nav className="hidden lg:flex lg:gap-2 items-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'relative px-5 py-2 text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500',
                  !isScrolled && pathname === '/'
                    ? (pathname === item.href ? 'text-white' : 'text-white/60 hover:text-white')
                    : (pathname === item.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground')
                )}
              >
                {item.name}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
                )}
              </Link>
            ))}
            {/* Categories Dropdown - Robust CSS implementation */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 rounded-lg hover:bg-secondary/50 outline-none">
                Categories
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>

              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top w-64 z-50">
                <div className="bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-xl overflow-hidden p-2">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.id}
                      href={`/shop?category=${category.slug}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group/item"
                    >
                      <div className="relative w-10 h-10 rounded-md overflow-hidden shrink-0">
                        <Image
                          src={category.image || "/placeholder.svg"}
                          alt={category.name}
                          fill
                          className="object-cover group-hover/item:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{category.name}</p>
                        <p className="text-[10px] text-muted-foreground line-clamp-1">{category.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Actions with smooth transitions */}
          <div className={cn(
            "flex items-center gap-1 sm:gap-2 transition-colors duration-500",
            !isScrolled && pathname === '/' ? "text-white" : "text-foreground"
          )}>
            {/* Search with elegant expansion */}
            <div className={cn(
              "flex items-center transition-all duration-500 overflow-hidden",
              isSearchOpen ? "w-64" : "w-10"
            )}>
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2 w-full animate-fade-in">
                  <Input
                    type="search"
                    placeholder="Search our collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border-primary/20 focus:border-primary text-foreground"
                    autoFocus
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setIsSearchOpen(false)
                      setSearchQuery('')
                    }}
                    className="hover:bg-secondary/80"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </form>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  className="hover:bg-white/10 transition-all duration-300 rounded-none"
                >
                  <Search className="h-5 w-5" />
                  <span className="sr-only">Search</span>
                </Button>
              )}
            </div>

            {/* Wishlist with pulse animation on items */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative hover:bg-white/10 transition-all duration-300 group rounded-none">
                <Heart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                {state.wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent animate-pulse shadow-lg" />
                )}
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>

            {/* User Account */}
            <div className="relative group">
              <Link
                href={state.user ? "/dashboard" : "/login"}
                className="flex items-center justify-center w-10 h-10 hover:bg-white/10 transition-all duration-300 group outline-none"
              >
                <User className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="sr-only">Account</span>
              </Link>

              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right w-64 z-50">
                <div className="bg-card/95 backdrop-blur-xl border border-border rounded-none shadow-2xl overflow-hidden p-2">
                  {state.user ? (
                    <>
                      <div className="px-4 py-3 mb-2 bg-secondary/30">
                        <p className="text-xs font-bold text-foreground uppercase tracking-widest">{state.user.name}</p>
                        <p className="text-[10px] text-muted-foreground truncate uppercase tracking-wider">{state.user.email}</p>
                      </div>
                      <div className="space-y-1">
                        <Link href="/dashboard" className="flex items-center px-4 py-2.5 text-[10px] uppercase tracking-widest font-bold text-foreground hover:bg-secondary transition-colors">
                          Dashboard
                        </Link>
                        {state.user.role === 'admin' && (
                          <Link href="/admin" className="flex items-center px-4 py-2.5 text-[10px] uppercase tracking-widest font-bold text-primary hover:bg-primary/10 transition-colors">
                            Admin Portal
                          </Link>
                        )}
                        <div className="h-px bg-border my-1" />
                        <button
                          onClick={async () => {
                            const { logoutAction } = await import('@/app/actions/auth')
                            await logoutAction()
                            setUser(null)
                            window.location.href = '/'
                          }}
                          className="flex items-center w-full px-4 py-2.5 text-[10px] uppercase tracking-widest font-bold text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          Log Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-1 p-2">
                      <Link href="/login" className="flex items-center justify-center w-full px-4 py-4 text-[10px] uppercase tracking-[0.2em] font-bold bg-primary text-primary-foreground hover:bg-black transition-all">
                        Sign In
                      </Link>
                      <Link href="/signup" className="flex items-center justify-center w-full px-4 py-4 text-[10px] uppercase tracking-[0.2em] font-bold text-foreground hover:bg-secondary transition-all">
                        Join Circle
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Cart with elegant hover */}
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-white/10 transition-all duration-300 group rounded-none"
              onClick={() => toggleCart(true)}
            >
              <ShoppingBag className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary text-[8px] font-bold flex items-center justify-center text-primary-foreground shadow-lg">
                  {cartCount}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Cart Sheet */}
      <CartSheet />
    </header>
  )
}
