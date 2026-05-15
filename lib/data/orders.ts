import { Order } from '@/lib/types'

// Demo orders for display purposes
export const DEMO_ORDERS: Order[] = [
  {
    id: 'order-001-abc123',
    userId: 'customer-1',
    items: [
      {
        productId: 'antique-wall-clock',
        productName: 'Antique Walnut Wall Clock',
        productImage: '/images/products/antique-wall-clock-1.jpg',
        quantity: 1,
        priceInCents: 18999,
      },
      {
        productId: 'wooden-vase-set',
        productName: 'Natural Wood Vase Collection',
        productImage: '/images/products/wood-vase-set-1.jpg',
        quantity: 2,
        priceInCents: 12999,
      },
    ],
    subtotalInCents: 44997,
    shippingInCents: 0,
    taxInCents: 3600,
    totalInCents: 48597,
    status: 'delivered',
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94102',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentIntentId: 'pi_demo_001',
    createdAt: '2024-01-20T10:30:00Z',
    updatedAt: '2024-01-25T14:00:00Z',
  },
  {
    id: 'order-002-def456',
    userId: 'customer-1',
    items: [
      {
        productId: 'live-edge-coffee-table',
        productName: 'Live Edge Walnut Coffee Table',
        productImage: '/images/products/live-edge-coffee-table-1.jpg',
        quantity: 1,
        priceInCents: 89999,
      },
    ],
    subtotalInCents: 89999,
    shippingInCents: 0,
    taxInCents: 7200,
    totalInCents: 97199,
    status: 'shipped',
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94102',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentIntentId: 'pi_demo_002',
    createdAt: '2024-02-10T15:45:00Z',
    updatedAt: '2024-02-12T09:00:00Z',
  },
  {
    id: 'order-003-ghi789',
    userId: 'customer-1',
    items: [
      {
        productId: 'wooden-jewelry-box',
        productName: 'Artisan Jewelry Box',
        productImage: '/images/products/jewelry-box-1.jpg',
        quantity: 1,
        priceInCents: 16999,
      },
    ],
    subtotalInCents: 16999,
    shippingInCents: 999,
    taxInCents: 1360,
    totalInCents: 19358,
    status: 'processing',
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94102',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentIntentId: 'pi_demo_003',
    createdAt: '2024-02-20T11:20:00Z',
    updatedAt: '2024-02-20T11:20:00Z',
  },
]

// In-memory order storage for demo
let orders = [...DEMO_ORDERS]

export function getOrdersByUserId(userId: string): Order[] {
  return orders.filter(o => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getOrderById(orderId: string): Order | undefined {
  return orders.find(o => o.id === orderId)
}

export function getAllOrders(): Order[] {
  return [...orders].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export function createOrder(order: Order): Order {
  orders.push(order)
  return order
}

export function updateOrderStatus(orderId: string, status: Order['status']): Order | null {
  const index = orders.findIndex(o => o.id === orderId)
  if (index === -1) return null
  
  orders[index] = {
    ...orders[index],
    status,
    updatedAt: new Date().toISOString(),
  }
  
  return orders[index]
}
