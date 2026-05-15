"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Upload, X, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { CATEGORIES } from "@/lib/data/products"
import { toast } from "sonner"
import { saveProduct, deleteProduct } from "@/lib/actions"
import { Product } from "@/lib/types"

interface ProductFormProps {
    initialData?: Product
}

export function ProductForm({ initialData }: ProductFormProps) {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        description: initialData?.description || "",
        price: initialData ? (initialData.priceInCents / 100).toFixed(2) : "",
        compareAtPrice: initialData?.compareAtPriceInCents ? (initialData.compareAtPriceInCents / 100).toFixed(2) : "",
        stock: initialData?.stock.toString() || "",
        category: initialData?.category || "",
        status: initialData?.isActive ? "active" : "draft",
        featured: initialData?.isFeatured || false,
        supplierUrl: initialData?.supplierUrl || "",
        supplierPrice: initialData?.supplierPrice?.toString() || "",
        // Additional fields that might not be in generic Product type but are in form
        sku: initialData?.id || "",
        dimensions: "",
        weight: "",
        material: "",
    })

    // Ensure images is at least empty array
    const [images, setImages] = useState<string[]>(initialData?.images || [])
    const [tags, setTags] = useState<string[]>(initialData?.tags || [])
    const [newTag, setNewTag] = useState("")

    const fileInputRef = useRef<HTMLInputElement>(null)
    const [isUploading, setIsUploading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

            const productData: any = {
                ...initialData,
                id: initialData?.id || formData.sku || `prod_${Date.now()}`,
                name: formData.name,
                slug: initialData?.slug || slug,
                description: formData.description,
                shortDescription: formData.description.slice(0, 150) + (formData.description.length > 150 ? '...' : ''),
                priceInCents: Math.round(parseFloat(formData.price) * 100),
                compareAtPriceInCents: formData.compareAtPrice ? Math.round(parseFloat(formData.compareAtPrice) * 100) : undefined,
                images: images.length > 0 ? images : ["/placeholder.svg"],
                categoryId: formData.category,
                category: formData.category,
                tags: tags,
                stock: parseInt(formData.stock),
                isActive: formData.status === 'active',
                isFeatured: formData.featured,
                supplierUrl: formData.supplierUrl,
                supplierPrice: formData.supplierPrice ? parseFloat(formData.supplierPrice) : undefined,
                updatedAt: new Date().toISOString(),
                createdAt: initialData?.createdAt || new Date().toISOString(),
            }

            const result = await saveProduct(productData)
            if (result.success) {
                toast.success(initialData ? "Product updated successfully!" : "Product created successfully!")
                router.push("/admin/products")
            } else {
                toast.error("Failed to save product")
            }
        } catch (error) {
            console.error(error)
            toast.error("Failed to save product")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async () => {
        if (!initialData) return
        if (!confirm("Are you sure you want to delete this product?")) return

        setIsSubmitting(true)
        try {
            await deleteProduct(initialData.id)
            toast.success("Product deleted successfully")
            router.push("/admin/products")
        } catch (error) {
            toast.error("Failed to delete product")
            setIsSubmitting(false)
        }
    }

    const addTag = () => {
        if (newTag && !tags.includes(newTag)) {
            setTags([...tags, newTag])
            setNewTag("")
        }
    }

    const removeTag = (tag: string) => {
        setTags(tags.filter((t) => t !== tag))
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        try {
            const formData = new FormData()
            formData.append('file', file)

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            })

            const data = await response.json()
            if (data.success) {
                setImages([...images, data.url])
                toast.success("Image uploaded successfully")
            } else {
                toast.error(data.error || "Failed to upload image")
            }
        } catch (error) {
            console.error('Upload error:', error)
            toast.error("Error uploading image")
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/products">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="font-serif text-3xl font-bold text-foreground">
                            {initialData ? "Edit Product" : "Add New Product"}
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            {initialData ? `Editing ${initialData.name}` : "Add a new product to your catalog"}
                        </p>
                    </div>
                </div>
                {initialData && (
                    <Button variant="destructive" size="icon" onClick={handleDelete}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Basic Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Basic Information</CardTitle>
                                <CardDescription>
                                    Enter the basic product details
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Product Name *</Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        placeholder="e.g., Antique Walnut Wall Clock"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description *</Label>
                                    <Textarea
                                        id="description"
                                        value={formData.description}
                                        onChange={(e) =>
                                            setFormData({ ...formData, description: e.target.value })
                                        }
                                        placeholder="Describe your product..."
                                        rows={5}
                                        required
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Images */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Product Images</CardTitle>
                                <CardDescription>
                                    Add images from your supplier or upload your own
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {images.map((img, index) => (
                                        <div
                                            key={index}
                                            className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
                                        >
                                            <img
                                                src={img || "/placeholder.svg"}
                                                alt={`Product ${index + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setImages(images.filter((_, i) => i !== index))
                                                }
                                                className="absolute right-2 top-2 rounded-full bg-destructive p-1 text-destructive-foreground opacity-0 transition-opacity group-hover:opacity-100"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        className="hidden" 
                                        ref={fileInputRef}
                                        onChange={handleFileUpload}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={isUploading}
                                        className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 transition-colors hover:border-muted-foreground/50 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <div className="text-center">
                                            {isUploading ? (
                                                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
                                            ) : (
                                                <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                                            )}
                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {isUploading ? "Uploading..." : "Upload Image"}
                                            </p>
                                        </div>
                                    </button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Pricing */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Pricing</CardTitle>
                                <CardDescription>Set your pricing and margins</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="price">Selling Price *</Label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                $
                                            </span>
                                            <Input
                                                id="price"
                                                type="number"
                                                step="0.01"
                                                value={formData.price}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, price: e.target.value })
                                                }
                                                className="pl-7"
                                                placeholder="0.00"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="compareAtPrice">Compare at Price</Label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                $
                                            </span>
                                            <Input
                                                id="compareAtPrice"
                                                type="number"
                                                step="0.01"
                                                value={formData.compareAtPrice}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        compareAtPrice: e.target.value,
                                                    })
                                                }
                                                className="pl-7"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-dashed p-4">
                                    <p className="text-sm font-medium">Dropship Supplier Info</p>
                                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="supplierPrice">Supplier Cost</Label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                    $
                                                </span>
                                                <Input
                                                    id="supplierPrice"
                                                    type="number"
                                                    step="0.01"
                                                    value={formData.supplierPrice}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            supplierPrice: e.target.value,
                                                        })
                                                    }
                                                    className="pl-7"
                                                    placeholder="0.00"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="supplierUrl">Supplier URL</Label>
                                            <Input
                                                id="supplierUrl"
                                                type="url"
                                                value={formData.supplierUrl}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        supplierUrl: e.target.value,
                                                    })
                                                }
                                                placeholder="https://..."
                                            />
                                        </div>
                                    </div>
                                    {formData.price && formData.supplierPrice && (
                                        <div className="mt-3 rounded bg-muted/50 px-3 py-2">
                                            <p className="text-sm">
                                                <span className="text-muted-foreground">
                                                    Profit Margin:{" "}
                                                </span>
                                                <span className="font-medium text-green-600">
                                                    $
                                                    {(
                                                        parseFloat(formData.price) -
                                                        parseFloat(formData.supplierPrice)
                                                    ).toFixed(2)}{" "}
                                                    (
                                                    {(
                                                        ((parseFloat(formData.price) -
                                                            parseFloat(formData.supplierPrice)) /
                                                            parseFloat(formData.price)) *
                                                        100
                                                    ).toFixed(1)}
                                                    %)
                                                </span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Inventory */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Inventory</CardTitle>
                                <CardDescription>Track your stock levels</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="sku">SKU / ID</Label>
                                        <Input
                                            id="sku"
                                            value={formData.sku}
                                            onChange={(e) =>
                                                setFormData({ ...formData, sku: e.target.value })
                                            }
                                            placeholder="WM-CLK-001"
                                            disabled={!!initialData} // ID shouldn't change
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="stock">Stock Quantity *</Label>
                                        <Input
                                            id="stock"
                                            type="number"
                                            value={formData.stock}
                                            onChange={(e) =>
                                                setFormData({ ...formData, stock: e.target.value })
                                            }
                                            placeholder="0"
                                            required
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Specifications */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Specifications</CardTitle>
                                <CardDescription>
                                    Product details and dimensions
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-3">
                                    <div className="space-y-2">
                                        <Label htmlFor="dimensions">Dimensions</Label>
                                        <Input
                                            id="dimensions"
                                            value={formData.dimensions}
                                            onChange={(e) =>
                                                setFormData({ ...formData, dimensions: e.target.value })
                                            }
                                            placeholder='12" x 12" x 2"'
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="weight">Weight</Label>
                                        <Input
                                            id="weight"
                                            value={formData.weight}
                                            onChange={(e) =>
                                                setFormData({ ...formData, weight: e.target.value })
                                            }
                                            placeholder="2.5 lbs"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="material">Material</Label>
                                        <Input
                                            id="material"
                                            value={formData.material}
                                            onChange={(e) =>
                                                setFormData({ ...formData, material: e.target.value })
                                            }
                                            placeholder="Walnut Wood"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Status */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Status</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Product Status</Label>
                                    <Select
                                        value={formData.status}
                                        onValueChange={(value) =>
                                            setFormData({ ...formData, status: value })
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">Draft</SelectItem>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="archived">Archived</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="featured">Featured Product</Label>
                                    <Switch
                                        id="featured"
                                        checked={formData.featured}
                                        onCheckedChange={(checked) =>
                                            setFormData({ ...formData, featured: checked })
                                        }
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Category */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, category: value })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIES.map((category) => (
                                            <SelectItem key={category.slug} value={category.slug}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </CardContent>
                        </Card>

                        {/* Tags */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Tags</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-sm"
                                        >
                                            {tag}
                                            <button
                                                type="button"
                                                onClick={() => removeTag(tag)}
                                                className="text-muted-foreground hover:text-foreground"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        placeholder="Add tag..."
                                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                                    />
                                    <Button type="button" variant="outline" size="icon" onClick={addTag}>
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-4 border-t pt-6">
                    <Button type="button" variant="outline" asChild>
                        <Link href="/admin/products">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : (initialData ? "Update Product" : "Create Product")}
                    </Button>
                </div>
            </form>
        </div>
    )
}
