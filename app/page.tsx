import { getProducts } from "@/lib/actions"
import HomePageClient from "@/components/home/home-page-client"

export default async function HomePage() {
    const products = await getProducts()

    // Filter for featured products
    const featuredProducts = products.filter(p => p.isActive && p.isFeatured).slice(0, 8)

    // Filter for new arrivals (sorted by date)
    const newArrivals = [...products]
        .filter(p => p.isActive)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4)

    return (
        <HomePageClient
            featuredProducts={featuredProducts}
            newArrivals={newArrivals}
            products={products}
        />
    )
}
