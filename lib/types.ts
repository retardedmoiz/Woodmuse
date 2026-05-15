// Core Types for WoodMuse E-commerce

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  priceInCents: number
  compareAtPriceInCents?: number
  images: string[]
  categoryId: string
  category: string // Category slug for filtering
  tags: string[]
  stock: number
  isActive: boolean
  isFeatured: boolean
  supplierUrl?: string
  supplierPrice?: number
  profitMargin?: number
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
  createdAt: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface Cart {
  items: CartItem[]
  updatedAt: string
}

export interface WishlistItem {
  productId: string
  addedAt: string
}

export interface OrderItem {
  productId: string
  productName: string
  productImage: string
  quantity: number
  priceInCents: number
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  subtotalInCents: number
  shippingInCents: number
  taxInCents: number
  totalInCents: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: ShippingAddress
  paymentIntentId?: string
  createdAt: string
  updatedAt: string
}

export interface ShippingAddress {
  fullName: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

// Helper functions
export function formatPrice(priceInCents: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(priceInCents / 100)
}

export function calculateDiscount(price: number, compareAt: number): number {
  if (!compareAt || compareAt <= price) return 0
  return Math.round(((compareAt - price) / compareAt) * 100)
}
