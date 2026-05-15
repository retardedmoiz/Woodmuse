'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getProductById } from '@/lib/data/products'
import { formatPrice } from '@/lib/types'
import { useStore } from '@/lib/store'

interface CartItem {
  productId: string
  quantity: number
}

interface WhatsappCheckoutProps {
  cartItems?: CartItem[]
  productId?: string
  quantity?: number
}

export default function WhatsappCheckout({ cartItems, productId, quantity = 1 }: WhatsappCheckoutProps) {
  const { settings, clearCart } = useStore()
  const currency = settings?.currency || 'USD'
  const freeShippingThreshold = settings?.freeShippingThreshold || 150
  const shippingCost = settings?.shippingCost || 15
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    notes: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    let itemsToProcess = []
    
    if (cartItems && cartItems.length > 0) {
      itemsToProcess = cartItems
    } else if (productId) {
      itemsToProcess = [{ productId, quantity }]
    }

    let message = `*New Order from WoodMuse*\n\n`
    message += `*Customer Details:*\n`
    message += `Name: ${formData.name}\n`
    message += `Phone: ${formData.phone}\n`
    message += `Email: ${formData.email || 'N/A'}\n`
    message += `Address: ${formData.address}, ${formData.city}\n`
    if (formData.notes) {
      message += `Notes: ${formData.notes}\n`
    }
    
    message += `\n*Order Details:*\n`
    
    let subtotal = 0
    itemsToProcess.forEach((item, index) => {
      const product = getProductById(item.productId)
      if (product) {
        const itemTotal = product.priceInCents * item.quantity
        subtotal += itemTotal
        message += `${index + 1}. ${product.name} (x${item.quantity}) - ${formatPrice(itemTotal, currency)}\n`
      }
    })

    const isFreeShipping = subtotal >= (freeShippingThreshold * 100)
    const finalShippingCost = isFreeShipping ? 0 : (shippingCost * 100)
    const total = subtotal + finalShippingCost

    message += `\n*Summary:*\n`
    message += `Subtotal: ${formatPrice(subtotal, currency)}\n`
    message += `Shipping: ${isFreeShipping ? 'Free' : formatPrice(finalShippingCost, currency)}\n`
    message += `*Total: ${formatPrice(total, currency)}*\n`

    const encodedMessage = encodeURIComponent(message)
    const whatsappNumber = '923344948464' // Format without '+' for WhatsApp API
    
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
    
    // Optional: Clear cart after order is sent
    clearCart()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Shipping & Contact Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Street Address *</Label>
          <Input id="address" name="address" required value={formData.address} onChange={handleChange} placeholder="123 Main St, Apt 4B" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City / Postal Code *</Label>
          <Input id="city" name="city" required value={formData.city} onChange={handleChange} placeholder="New York, NY 10001" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Order Notes (Optional)</Label>
          <Textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} placeholder="Any custom requests or delivery instructions..." />
        </div>
      </div>

      <div className="pt-4">
        <Button type="submit" size="lg" className="w-full h-14 text-lg bg-green-600 hover:bg-green-700 text-white border-0 hover-lift">
          <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
          Place Order via WhatsApp
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-3">
          You will be redirected to WhatsApp to communicate directly with the owner for custom orders and final confirmation.
        </p>
      </div>
    </form>
  )
}
