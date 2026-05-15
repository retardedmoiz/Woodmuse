'use client'

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { CartItem, WishlistItem, User } from '@/lib/types'
import { StoreSettings } from '@/lib/db/settings'
import { PRODUCTS } from '@/lib/data/products'

interface StoreState {
  cart: CartItem[]
  wishlist: WishlistItem[]
  user: User | null
  isCartOpen: boolean
  settings: StoreSettings | null
}

type StoreAction =
  | { type: 'ADD_TO_CART'; payload: { productId: string; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART'; payload?: boolean }
  | { type: 'ADD_TO_WISHLIST'; payload: string }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_SETTINGS'; payload: StoreSettings }
  | { type: 'LOAD_STATE'; payload: Partial<StoreState> }

const initialState: StoreState = {
  cart: [],
  wishlist: [],
  user: null,
  isCartOpen: false,
  settings: null,
}

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.productId === action.payload.productId)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.productId === action.payload.productId
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        }
      }
      return {
        ...state,
        cart: [...state.cart, { productId: action.payload.productId, quantity: action.payload.quantity }],
      }
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.productId !== action.payload),
      }
    case 'UPDATE_CART_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(item => item.productId !== action.payload.productId),
        }
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'TOGGLE_CART':
      return { ...state, isCartOpen: action.payload ?? !state.isCartOpen }
    case 'ADD_TO_WISHLIST': {
      const exists = state.wishlist.some(item => item.productId === action.payload)
      if (exists) return state
      return {
        ...state,
        wishlist: [...state.wishlist, { productId: action.payload, addedAt: new Date().toISOString() }],
      }
    }
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.productId !== action.payload),
      }
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload }
    case 'LOAD_STATE':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

interface StoreContextValue {
  state: StoreState
  addToCart: (productId: string, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: (isOpen?: boolean) => void
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  isInCart: (productId: string) => boolean
  getCartQuantity: (productId: string) => number
  cartCount: number
  cartTotal: number
  setUser: (user: User | null) => void
  settings: StoreSettings | null
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)

  // Load state from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('woodmuse_cart')
    const savedWishlist = localStorage.getItem('woodmuse_wishlist')
    const savedUser = localStorage.getItem('woodmuse_user')

    dispatch({
      type: 'LOAD_STATE',
      payload: {
        cart: savedCart ? JSON.parse(savedCart) : [],
        wishlist: savedWishlist ? JSON.parse(savedWishlist) : [],
        user: savedUser ? JSON.parse(savedUser) : null,
      },
    })

    // Fetch site settings and current user session
    const syncStore = async () => {
      try {
        // Fetch settings
        const settingsRes = await fetch('/api/settings')
        if (settingsRes.ok) {
          const settingsData = await settingsRes.json()
          dispatch({ type: 'SET_SETTINGS', payload: settingsData })
        }

        // Fetch current user from server (source of truth)
        const userRes = await fetch('/api/auth/me')
        if (userRes.ok) {
          const userData = await userRes.json()
          dispatch({ type: 'SET_USER', payload: userData })
        }
      } catch (error) {
        console.error('Failed to sync store:', error)
      }
    }
    syncStore()
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('woodmuse_cart', JSON.stringify(state.cart))
  }, [state.cart])

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('woodmuse_wishlist', JSON.stringify(state.wishlist))
  }, [state.wishlist])

  // Save user to localStorage
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('woodmuse_user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('woodmuse_user')
    }
  }, [state.user])

  const addToCart = (productId: string, quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { productId, quantity } })
  }

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const toggleCart = (isOpen?: boolean) => {
    dispatch({ type: 'TOGGLE_CART', payload: isOpen })
  }

  const addToWishlist = (productId: string) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: productId })
  }

  const removeFromWishlist = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId })
  }

  const isInWishlist = (productId: string) => {
    return state.wishlist.some((item: WishlistItem) => item.productId === productId)
  }

  const isInCart = (productId: string) => {
    return state.cart.some((item: CartItem) => item.productId === productId)
  }

  const getCartQuantity = (productId: string) => {
    const item = state.cart.find((item: CartItem) => item.productId === productId)
    return item?.quantity ?? 0
  }

  const cartCount = state.cart.reduce((total: number, item: CartItem) => total + item.quantity, 0)
  const cartTotal = state.cart.reduce((total: number, item: CartItem) => {
    const product = PRODUCTS.find(p => p.id === item.productId)
    return total + (product ? product.priceInCents * item.quantity : 0)
  }, 0)

  const setUser = (user: User | null) => {
    dispatch({ type: 'SET_USER', payload: user })
  }

  return (
    <StoreContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleCart,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        isInCart,
        getCartQuantity,
        cartCount,
        cartTotal,
        setUser,
        settings: state.settings,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
