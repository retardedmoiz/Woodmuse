import { notFound } from "next/navigation"
import { getProducts } from "@/lib/actions"
import { ProductForm } from "@/components/admin/product-form"

interface EditProductPageProps {
    params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: EditProductPageProps) {
    const { id } = await params
    const products = await getProducts()
    const product = products.find(p => p.id === id)

    if (!product) {
        notFound()
    }

    return <ProductForm initialData={product} />
}
