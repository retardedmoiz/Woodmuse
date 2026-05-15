'use server'

import { stripe } from '@/lib/stripe'
import { PRODUCTS, getProductById } from '@/lib/data/products'

interface CartItem {
  productId: string
  quantity: number
}

export async function startCheckoutSession(cartItems: CartItem[]) {
  // Validate all cart items exist and build line items
  const lineItems = cartItems.map(item => {
    const product = getProductById(item.productId)
    if (!product) {
      throw new Error(`Product with id "${item.productId}" not found`)
    }
    
    return {
      price_data: {
        currency: 'usd',
        product_data: {
          name: product.name,
          description: product.shortDescription || product.description,
        },
        unit_amount: product.priceInCents,
      },
      quantity: item.quantity,
    }
  })

  if (lineItems.length === 0) {
    throw new Error('Cart is empty')
  }

  // Create Checkout Session
  const session = await stripe.checkout.sessions.create({
    ui_mode: 'embedded',
    redirect_on_completion: 'never',
    line_items: lineItems,
    mode: 'payment',
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'AU'],
    },
    billing_address_collection: 'required',
  })

  return session.client_secret
}

export async function startSingleProductCheckout(productId: string, quantity: number = 1) {
  const product = getProductById(productId)
  if (!product) {
    throw new Error(`Product with id "${productId}" not found`)
  }

  const session = await stripe.checkout.sessions.create({
    ui_mode: 'embedded',
    redirect_on_completion: 'never',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: product.shortDescription || product.description,
          },
          unit_amount: product.priceInCents,
        },
        quantity: quantity,
      },
    ],
    mode: 'payment',
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'AU'],
    },
    billing_address_collection: 'required',
  })

  return session.client_secret
}
