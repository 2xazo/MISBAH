import { createContext, useContext, useCallback, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { matchQuestion } from '@/utils/ruleMatcher'
import { getSuggestedQuestions, getMoreQuestions } from '@/data/suggestedQuestions'
import type { ExpertMessage, ExpertSession } from '@/types'
import { getRuleById } from '@/data/expertRules'

const MAX_QUESTIONS = 20

const defaultSession = (): ExpertSession => ({
  questionCount: 0,
  messages: [],
  askedQuestionIds: [],
  shownSuggestions: [],
  recentQuestions: [],
  startedAt: new Date().toISOString(),
})

interface ExpertContextValue {
  session: ExpertSession
  remaining: number
  isLimitReached: boolean
  category: string | null
  setCategory: (cat: string | null) => void
  productContext: { id: number; material: string; name: string } | null
  setProductContext: (p: { id: number; material: string; name: string } | null) => void
  askQuestion: (question: string) => void
  askRuleById: (ruleId: number) => void
  clearSession: () => void
  suggestedQuestions: string[]
  loadMoreSuggestions: () => string[]
  markSuggestionShown: (q: string) => void
  prefillQuestion: string
  setPrefillQuestion: (q: string) => void
}

const ExpertContext = createContext<ExpertContextValue | null>(null)

export function ExpertProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useLocalStorage<ExpertSession>('misbah-expert-session', defaultSession())
  const [category, setCategory] = useLocalStorage<string | null>('misbah-expert-category', null)
  const [productContext, setProductContext] = useLocalStorage<{
    id: number
    material: string
    name: string
  } | null>('misbah-expert-product', null)
  const [prefillQuestion, setPrefillQuestion] = useLocalStorage<string>('misbah-expert-prefill', '')

  const remaining = Math.max(0, MAX_QUESTIONS - session.questionCount)
  const isLimitReached = session.questionCount >= MAX_QUESTIONS

  const lastMatchedRule = useMemo(() => {
    for (let i = session.messages.length - 1; i >= 0; i--) {
      const m = session.messages[i]
      if (m.type === 'answer' && m.ruleId) {
        const rule = getRuleById(m.ruleId)
        if (rule) {
          return {
            id: rule.id,
            questionAr: rule.questionAr,
            category: rule.category,
            keywords: rule.keywords,
          }
        }
      }
    }
    return null
  }, [session.messages])

  const noMatch = useMemo(() => {
    const last = session.messages[session.messages.length - 1]
    return last?.type === 'no-match'
  }, [session.messages])

  const suggestedQuestions = useMemo(() => {
    return getSuggestedQuestions({
      category,
      lastMatchedRule,
      selectedProduct: productContext,
      conversationHistory: session.recentQuestions,
      shownSuggestions: session.shownSuggestions,
      noMatch,
    })
  }, [category, lastMatchedRule, productContext, session.recentQuestions, session.shownSuggestions, noMatch])

  const markSuggestionShown = useCallback(
    (q: string) => {
      setSession((prev) => ({
        ...prev,
        shownSuggestions: prev.shownSuggestions.includes(q)
          ? prev.shownSuggestions
          : [...prev.shownSuggestions, q],
      }))
    },
    [setSession]
  )

  const loadMoreSuggestions = useCallback(() => {
    const more = getMoreQuestions(
      {
        category,
        lastMatchedRule,
        selectedProduct: productContext,
        conversationHistory: session.recentQuestions,
        shownSuggestions: session.shownSuggestions,
        noMatch,
      },
      suggestedQuestions
    )
    setSession((prev) => ({
      ...prev,
      shownSuggestions: [...prev.shownSuggestions, ...suggestedQuestions],
    }))
    return more
  }, [
    category,
    lastMatchedRule,
    productContext,
    session.recentQuestions,
    session.shownSuggestions,
    noMatch,
    suggestedQuestions,
    setSession,
  ])

  const askQuestion = useCallback(
    (question: string) => {
      const trimmed = question.trim()
      if (!trimmed || session.questionCount >= MAX_QUESTIONS) return

      const result = matchQuestion(trimmed, {
        category,
        productMaterial: productContext?.material,
      })

      const qMsg: ExpertMessage = {
        id: `q-${Date.now()}`,
        type: 'question',
        question: trimmed,
        timestamp: new Date().toISOString(),
      }

      let aMsg: ExpertMessage

      if (result.rule && result.confidence) {
        aMsg = {
          id: `a-${Date.now()}`,
          type: 'answer',
          question: trimmed,
          ruleId: result.rule.id,
          confidence: result.confidence,
          timestamp: new Date().toISOString(),
        }
        setSession((prev) => ({
          ...prev,
          questionCount: prev.questionCount + 1,
          messages: [...prev.messages, qMsg, aMsg],
          askedQuestionIds: [...prev.askedQuestionIds, result.rule!.id],
          recentQuestions: [trimmed, ...prev.recentQuestions].slice(0, 10),
          shownSuggestions: [...prev.shownSuggestions, trimmed],
        }))
      } else {
        aMsg = {
          id: `nm-${Date.now()}`,
          type: 'no-match',
          question: trimmed,
          closestQuestions: result.closestQuestions,
          timestamp: new Date().toISOString(),
        }
        setSession((prev) => ({
          ...prev,
          questionCount: prev.questionCount + 1,
          messages: [...prev.messages, qMsg, aMsg],
          recentQuestions: [trimmed, ...prev.recentQuestions].slice(0, 10),
          shownSuggestions: [...prev.shownSuggestions, trimmed],
        }))
      }
    },
    [session.questionCount, category, productContext, setSession]
  )

  const askRuleById = useCallback(
    (ruleId: number) => {
      const rule = getRuleById(ruleId)
      if (rule) askQuestion(rule.questionAr)
    },
    [askQuestion]
  )

  const clearSession = useCallback(() => {
    setSession(defaultSession())
    setCategory(null)
    setProductContext(null)
    setPrefillQuestion('')
  }, [setSession, setCategory, setProductContext, setPrefillQuestion])

  return (
    <ExpertContext.Provider
      value={{
        session,
        remaining,
        isLimitReached,
        category,
        setCategory,
        productContext,
        setProductContext,
        askQuestion,
        askRuleById,
        clearSession,
        suggestedQuestions,
        loadMoreSuggestions,
        markSuggestionShown,
        prefillQuestion,
        setPrefillQuestion,
      }}
    >
      {children}
    </ExpertContext.Provider>
  )
}

export function useExpert() {
  const ctx = useContext(ExpertContext)
  if (!ctx) throw new Error('useExpert must be used within ExpertProvider')
  return ctx
}

export { MAX_QUESTIONS }
