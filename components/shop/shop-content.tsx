'use client'

import { useState, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ProductCard } from '@/components/products/product-card'
import { Product } from '@/lib/types'
import { CATEGORIES } from '@/lib/data/products'
import { cn } from '@/lib/utils'

interface ShopContentProps {
  products: Product[]
  searchParams: {
    category?: string
    search?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
  }
}

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
]

export function ShopContent({ products: initialProducts, searchParams }: ShopContentProps) {
  const router = useRouter()
  const params = useSearchParams()

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.category ? [searchParams.category] : []
  )
  const [priceRange, setPriceRange] = useState({
    min: searchParams.minPrice || '',
    max: searchParams.maxPrice || '',
  })
  const [sortBy, setSortBy] = useState(searchParams.sort || 'featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const updateURL = (newParams: Record<string, string | undefined>) => {
    const urlParams = new URLSearchParams(params.toString())

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        urlParams.set(key, value)
      } else {
        urlParams.delete(key)
      }
    })

    router.push(`/shop?${urlParams.toString()}`, { scroll: false })
  }

  const handleCategoryChange = (categorySlug: string, checked: boolean) => {
    let newCategories: string[]
    if (checked) {
      newCategories = [...selectedCategories, categorySlug]
    } else {
      newCategories = selectedCategories.filter(c => c !== categorySlug)
    }
    setSelectedCategories(newCategories)
    updateURL({ category: newCategories.join(',') || undefined })
  }

  const handleSortChange = (value: string) => {
    setSortBy(value)
    updateURL({ sort: value === 'featured' ? undefined : value })
  }

  const handlePriceFilter = () => {
    updateURL({
      minPrice: priceRange.min || undefined,
      maxPrice: priceRange.max || undefined,
    })
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setPriceRange({ min: '', max: '' })
    setSortBy('featured')
    router.push('/shop')
  }

  const filteredProducts = useMemo(() => {
    let products = [...initialProducts].filter(p => p.isActive)

    // Search filter
    if (searchParams.search) {
      const query = searchParams.search.toLowerCase()
      products = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // Category filter
    if (selectedCategories.length > 0) {
      products = products.filter(p => selectedCategories.includes(p.category))
    }

    // Price filter
    if (searchParams.minPrice) {
      const minCents = parseFloat(searchParams.minPrice) * 100
      products = products.filter(p => p.priceInCents >= minCents)
    }
    if (searchParams.maxPrice) {
      const maxCents = parseFloat(searchParams.maxPrice) * 100
      products = products.filter(p => p.priceInCents <= maxCents)
    }

    // Sorting
    switch (sortBy) {
      case 'newest':
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'price-asc':
        products.sort((a, b) => a.priceInCents - b.priceInCents)
        break
      case 'price-desc':
        products.sort((a, b) => b.priceInCents - a.priceInCents)
        break
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        // Featured first, then by date
        products.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1
          if (!a.isFeatured && b.isFeatured) return 1
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        })
    }

    return products
  }, [initialProducts, searchParams.search, selectedCategories, searchParams.minPrice, searchParams.maxPrice, sortBy])

  const hasActiveFilters = selectedCategories.length > 0 || priceRange.min || priceRange.max

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium text-foreground hover:text-primary">
          Categories
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-3">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="flex items-center gap-3">
              <Checkbox
                id={`category-${category.id}`}
                checked={selectedCategories.includes(category.slug)}
                onCheckedChange={(checked) =>
                  handleCategoryChange(category.slug, checked as boolean)
                }
              />
              <Label
                htmlFor={`category-${category.id}`}
                className="text-sm font-normal cursor-pointer"
              >
                {category.name}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Price Range */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium text-foreground hover:text-primary">
          Price Range
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Label htmlFor="min-price" className="sr-only">Minimum price</Label>
              <Input
                id="min-price"
                type="number"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                className="h-9"
              />
            </div>
            <span className="text-muted-foreground">-</span>
            <div className="flex-1">
              <Label htmlFor="max-price" className="sr-only">Maximum price</Label>
              <Input
                id="max-price"
                type="number"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                className="h-9"
              />
            </div>
          </div>
          <Button size="sm" onClick={handlePriceFilter} className="w-full">
            Apply
          </Button>
        </CollapsibleContent>
      </Collapsible>

      {hasActiveFilters && (
        <Button variant="outline" size="sm" onClick={clearFilters} className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24">
          <h2 className="font-medium text-foreground mb-4">Filters</h2>
          <FilterContent />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            {/* Mobile filter button */}
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                  {hasActiveFilters && (
                    <span className="ml-1.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {selectedCategories.length + (priceRange.min || priceRange.max ? 1 : 0)}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg font-medium text-foreground">No products found</p>
            <p className="text-muted-foreground mt-1">
              Try adjusting your filters or search terms
            </p>
            <Button variant="outline" onClick={clearFilters} className="mt-4 bg-transparent">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
