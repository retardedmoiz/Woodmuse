'use server'

import { promises as fs } from 'fs'
import path from 'path'
import { Product } from '@/lib/types'
import { revalidatePath } from 'next/cache'
import { kv } from '@vercel/kv'

const DATA_FILE_PATH = path.join(process.cwd(), 'lib/data/products.json')

export async function getProducts(): Promise<Product[]> {
    try {
        let items: any[] = []
        
        if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
            items = await kv.get<any[]>('products_data') || []
        } else {
            const data = await fs.readFile(DATA_FILE_PATH, 'utf-8')
            items = JSON.parse(data) as any[]
        }
        
        return items.map(item => ({
            ...item,
            category: item.category || item.categoryId // Ensure category slug exists for filtering
        })) as Product[]
    } catch (error) {
        console.error('Failed to read products:', error)
        return []
    }
}

async function writeProducts(products: Product[]) {
    if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
        await kv.set('products_data', products)
    } else {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(products, null, 2))
    }
}

export async function saveProduct(product: Product): Promise<{ success: boolean; message?: string }> {
    try {
        const products = await getProducts()
        const index = products.findIndex(p => p.id === product.id)

        if (index >= 0) {
            // Update
            products[index] = { ...products[index], ...product, updatedAt: new Date().toISOString() }
        } else {
            // Create
            products.push({
                ...product,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
        }

        await writeProducts(products)
        revalidatePath('/')
        revalidatePath('/shop')
        revalidatePath('/admin/products')
        return { success: true }
    } catch (error) {
        console.error('Failed to save product:', error)
        return { success: false, message: 'Failed to save product' }
    }
}

export async function deleteProduct(productId: string): Promise<{ success: boolean; message?: string }> {
    try {
        const products = await getProducts()
        const filtered = products.filter(p => p.id !== productId)

        if (products.length === filtered.length) {
            return { success: false, message: 'Product not found' }
        }

        await writeProducts(filtered)
        revalidatePath('/')
        revalidatePath('/shop')
        revalidatePath('/admin/products')
        return { success: true }
    } catch (error) {
        console.error('Failed to delete product:', error)
        return { success: false, message: 'Failed to delete product' }
    }
}

export async function duplicateProduct(productId: string): Promise<{ success: boolean; message?: string }> {
    try {
        const products = await getProducts()
        const product = products.find(p => p.id === productId)

        if (!product) {
            return { success: false, message: 'Product not found' }
        }

        const newProduct: Product = {
            ...product,
            id: `prod_${Date.now()}`,
            name: `${product.name} (Copy)`,
            slug: `${product.slug}-copy-${Date.now()}`,
            isActive: false, // Default to draft
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }

        products.push(newProduct)
        await writeProducts(products)

        revalidatePath('/')
        revalidatePath('/shop')
        revalidatePath('/admin/products')
        return { success: true }
    } catch (error) {
        console.error('Failed to duplicate product:', error)
        return { success: false, message: 'Failed to duplicate product' }
    }
}
