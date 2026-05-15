"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
    Plus,
    Search,
    MoreHorizontal,
    Pencil,
    Trash2,
    Eye,
    Copy,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { CATEGORIES } from "@/lib/data/products"
import { toast } from "sonner"
import { Product } from "@/lib/types"
import { deleteProduct, duplicateProduct } from "@/lib/actions"

interface ProductsTableProps {
    products: Product[]
}

export function ProductsTable({ products }: ProductsTableProps) {
    const [searchQuery, setSearchQuery] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        const matchesCategory =
            categoryFilter === "all" || product.category === categoryFilter
        const matchesStatus =
            statusFilter === "all" || product.status === statusFilter || (statusFilter === "active" && product.isActive)
        return matchesSearch && matchesCategory && matchesStatus
    })

    const handleDelete = async (productId: string) => {
        try {
            const result = await deleteProduct(productId)
            if (result.success) {
                toast.success("Product deleted successfully")
            } else {
                toast.error("Failed to delete product")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const handleDuplicate = async (productId: string) => {
        try {
            const result = await duplicateProduct(productId)
            if (result.success) {
                toast.success("Product duplicated successfully")
            } else {
                toast.error("Failed to duplicate product")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="font-serif text-3xl font-bold text-foreground">Products</h1>
                    <p className="mt-1 text-muted-foreground">
                        Manage your product catalog
                    </p>
                </div>
                <Button asChild>
                    <Link href="/admin/products/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Product
                    </Link>
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {CATEGORIES.map((category) => (
                            <SelectItem key={category.slug} value={category.slug}>
                                {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Products Table */}
            <div className="rounded-lg border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">Image</TableHead>
                            <TableHead>Product</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="w-[70px]" />
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredProducts.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    <div className="relative h-12 w-12 overflow-hidden rounded-md border">
                                        <Image
                                            src={product.images[0] || "/placeholder.svg"}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div>
                                        <p className="font-medium line-clamp-1">{product.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            SKU: {product.id}
                                        </p>
                                    </div>
                                </TableCell>
                                <TableCell className="capitalize">{product.category}</TableCell>
                                <TableCell>
                                    <div>
                                        <p className="font-medium">
                                            ${(product.priceInCents / 100).toFixed(2)}
                                        </p>
                                        {product.compareAtPriceInCents && (
                                            <p className="text-xs text-muted-foreground line-through">
                                                ${(product.compareAtPriceInCents / 100).toFixed(2)}
                                            </p>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant={product.stock > 10 ? "default" : "destructive"}
                                    >
                                        {product.stock} in stock
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant={
                                            product.isActive
                                                ? "default"
                                                : "secondary"
                                        }
                                    >
                                        {product.isActive ? 'Active' : 'Draft'}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Actions</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild>
                                                <Link href={`/product/${product.slug}`}>
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link href={`/admin/products/${product.id}`}>
                                                    <Pencil className="mr-2 h-4 w-4" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => handleDuplicate(product.id)}
                                            >
                                                <Copy className="mr-2 h-4 w-4" />
                                                Duplicate
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                onClick={() => handleDelete(product.id)}
                                                className="text-destructive focus:text-destructive"
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                {filteredProducts.length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-muted-foreground">No products found</p>
                    </div>
                )}
            </div>
        </div>
    )
}
