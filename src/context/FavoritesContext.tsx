import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { FavoriteAnswer } from '@/types'

interface FavoritesContextValue {
  productIds: number[]
  answers: FavoriteAnswer[]
  toggleProduct: (id: number) => void
  isProductFavorite: (id: number) => boolean
  toggleAnswer: (ruleId: number) => void
  isAnswerFavorite: (ruleId: number) => boolean
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [productIds, setProductIds] = useLocalStorage<number[]>('misbah-fav-products', [])
  const [answers, setAnswers] = useLocalStorage<FavoriteAnswer[]>('misbah-fav-answers', [])

  const toggleProduct = (id: number) => {
    setProductIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const isProductFavorite = (id: number) => productIds.includes(id)

  const toggleAnswer = (ruleId: number) => {
    setAnswers((prev) => {
      if (prev.some((a) => a.ruleId === ruleId)) {
        return prev.filter((a) => a.ruleId !== ruleId)
      }
      return [...prev, { ruleId, savedAt: new Date().toISOString() }]
    })
  }

  const isAnswerFavorite = (ruleId: number) => answers.some((a) => a.ruleId === ruleId)

  return (
    <FavoritesContext.Provider
      value={{
        productIds,
        answers,
        toggleProduct,
        isProductFavorite,
        toggleAnswer,
        isAnswerFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
