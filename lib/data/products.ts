import { Product, Category } from '@/lib/types'
import productsData from './products.json'

export const CATEGORIES: Category[] = [
  {
    id: 'clocks',
    name: 'Wooden Clocks',
    slug: 'clocks',
    description: 'Handcrafted wooden clocks that bring timeless elegance to any space',
    image: '/images/categories/clocks.jpg',
  },
  {
    id: 'tables',
    name: 'Wooden Tables',
    slug: 'tables',
    description: 'Exquisite wooden tables crafted with precision and care',
    image: '/images/categories/tables.jpg',
  },
  {
    id: 'decor',
    name: 'Home Décor',
    slug: 'decor',
    description: 'Beautiful wooden accents to elevate your living space',
    image: '/images/categories/decor.jpg',
  },
  {
    id: 'crafts',
    name: 'Wooden Crafts',
    slug: 'crafts',
    description: 'Unique handmade wooden crafts and artisanal pieces',
    image: '/images/categories/crafts.jpg',
  },
]

export const PRODUCTS: Product[] = (productsData as any[]).map(product => ({
  ...product,
  category: product.category || product.categoryId // Ensure category slug exists for filtering
})) as Product[]


// Helper functions to query products
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id)
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter(p => p.category === categorySlug && p.isActive)
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter(p => p.isFeatured && p.isActive)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return PRODUCTS.filter(p =>
    p.isActive && (
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    )
  )
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find(c => c.id === id)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find(c => c.slug === slug)
}

// Add category getter for products - used in filtering
export function getProductCategory(product: Product): string {
  return product.categoryId
}

// Get all active products
export function getActiveProducts(): Product[] {
  return PRODUCTS.filter(p => p.isActive)
}

// Sort products by different criteria
export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.priceInCents - b.priceInCents)
    case 'price-desc':
      return sorted.sort((a, b) => b.priceInCents - a.priceInCents)
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return sorted
  }
}
