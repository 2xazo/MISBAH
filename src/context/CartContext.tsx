import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { CartItem } from '@/types'
import { products } from '@/data/products'

interface CartContextValue {
  items: CartItem[]
  addItem: (productId: number, quantity?: number, giftPackaging?: boolean) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  setGiftPackaging: (productId: number, giftPackaging: boolean) => void
  setGiftMessage: (productId: number, message: string) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  giftPackagingTotal: number
  total: number
}

const CartContext = createContext<CartContextValue | null>(null)
const GIFT_PACKAGING_PRICE = 25

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('misbah-cart', [])

  const addItem = (productId: number, quantity = 1, giftPackaging = false) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId)
      if (existing) {
        return prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + quantity, giftPackaging: giftPackaging || i.giftPackaging }
            : i
        )
      }
      return [...prev, { productId, quantity, giftPackaging }]
    })
  }

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId))
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)))
  }

  const setGiftPackaging = (productId: number, giftPackaging: boolean) => {
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, giftPackaging } : i)))
  }

  const setGiftMessage = (productId: number, giftMessage: string) => {
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, giftMessage } : i)))
  }

  const clearCart = () => setItems([])

  const { itemCount, subtotal, giftPackagingTotal, total } = useMemo(() => {
    let count = 0
    let sub = 0
    let gift = 0
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId)
      if (!product) continue
      count += item.quantity
      sub += product.price * item.quantity
      if (item.giftPackaging) gift += GIFT_PACKAGING_PRICE * item.quantity
    }
    return {
      itemCount: count,
      subtotal: sub,
      giftPackagingTotal: gift,
      total: sub + gift,
    }
  }, [items])

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        setGiftPackaging,
        setGiftMessage,
        clearCart,
        itemCount,
        subtotal,
        giftPackagingTotal,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export { GIFT_PACKAGING_PRICE }
