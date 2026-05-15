import { getProducts } from "@/lib/actions"
import { ProductsTable } from "@/components/admin/products-table"

export default async function AdminProductsPage() {
  const products = await getProducts()

  return <ProductsTable products={products} />
}
