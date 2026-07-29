export interface Product {
  id: number
  name: string
  material: string
  price: number
  color: string
  beadCount: number
  beadSize: string
  weight: 'خفيف' | 'متوسط' | 'ثقيل'
  usage: string[]
  style: 'يومي' | 'كلاسيكي' | 'فاخر' | 'تراثي'
  description: string
  careInstructions: string[]
  images: string[]
  stock: number
  featured: boolean
  giftSuitable: boolean
  badges?: string[]
  story?: string
  tasselType?: string
  category: string
}

export interface ExpertRule {
  id: number
  questionAr: string
  category: string
  keywords: string[]
  synonyms: string[]
  importantPhrases: string[]
  answer: string
  recommendation?: string
  tip?: string
  warning?: string
  relatedQuestionIds: number[]
  recommendedProductIds?: number[]
}

export interface CartItem {
  productId: number
  quantity: number
  giftPackaging: boolean
  giftMessage?: string
}

export interface FavoriteAnswer {
  ruleId: number
  savedAt: string
}

export interface ExpertMessage {
  id: string
  type: 'question' | 'answer' | 'no-match'
  question: string
  ruleId?: number
  confidence?: 'تطابق قوي' | 'تطابق جيد' | 'تطابق تقريبي'
  closestQuestions?: { id: number; questionAr: string; score: number }[]
  timestamp: string
}

export interface ExpertSession {
  questionCount: number
  messages: ExpertMessage[]
  askedQuestionIds: number[]
  shownSuggestions: string[]
  recentQuestions: string[]
  startedAt: string
}

export type ExpertCategory =
  | 'اختيار السبحة'
  | 'الخامات'
  | 'المقاسات'
  | 'الهدايا'
  | 'العناية'
  | 'الطلب والشحن'
  | 'الأسعار'
  | 'الكل'
