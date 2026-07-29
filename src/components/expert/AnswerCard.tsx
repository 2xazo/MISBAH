import { Link } from 'react-router-dom'
import { Copy, Heart, Check } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { getRuleById } from '@/data/expertRules'
import { getProductById } from '@/data/products'
import { ProductImage } from '@/components/ProductImage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { useFavorites } from '@/context/FavoritesContext'
import { useExpert } from '@/context/ExpertContext'
import { getRecommendedProducts, inferRecommendationsFromQuery } from '@/utils/recommendations'
import type { ExpertMessage } from '@/types'
import { cn } from '@/lib/utils'

interface AnswerCardProps {
  message: ExpertMessage
}

export function AnswerCard({ message }: AnswerCardProps) {
  const rule = message.ruleId ? getRuleById(message.ruleId) : null
  const { isAnswerFavorite, toggleAnswer } = useFavorites()
  const { setPrefillQuestion, askRuleById } = useExpert()
  const [copied, setCopied] = useState(false)

  if (message.type === 'no-match') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-sand bg-white p-5 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
      >
        <p className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-2">
          لم أجد إجابة مطابقة تماماً لسؤالك.
        </p>
        <p className="text-sm text-brown/70 dark:text-beige-text/70 mb-4">هل تقصد أحد هذه الأسئلة؟</p>
        <div className="space-y-2 mb-4">
          {message.closestQuestions?.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => askRuleById(q.id)}
              className="block w-full rounded-xl border border-sand bg-cream/50 px-4 py-3 text-right text-sm text-brown-deep hover:border-gold/40 transition-colors dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text cursor-pointer"
            >
              {q.questionAr}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to="/questions">تصفح جميع الأسئلة</Link>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPrefillQuestion(message.question)}
          >
            أعد صياغة سؤالك
          </Button>
        </div>
      </motion.div>
    )
  }

  if (!rule) return null

  const products =
    getRecommendedProducts(rule.recommendedProductIds).length > 0
      ? getRecommendedProducts(rule.recommendedProductIds)
      : inferRecommendationsFromQuery(rule.questionAr)

  const fav = isAnswerFavorite(rule.id)

  const copyAnswer = async () => {
    const text = [
      rule.questionAr,
      '',
      'الإجابة المختصرة:',
      rule.answer,
      rule.recommendation ? `\nما ننصحك به:\n${rule.recommendation}` : '',
      rule.tip ? `\nنصيحة مِسباح:\n${rule.tip}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-sand bg-white p-5 sm:p-6 shadow-card dark:bg-[#1F1915] dark:border-[#3A3028]"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-brown/50 dark:text-beige-text/50 mb-1">السؤال المطابق</p>
          <h3 className="font-display text-base font-semibold text-brown-deep dark:text-beige-text">
            {rule.questionAr}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {message.confidence && (
            <Badge
              className={cn(
                message.confidence === 'تطابق قوي' && 'bg-muted-green/15 border-muted-green/30 text-muted-green',
                message.confidence === 'تطابق جيد' && 'bg-gold/15 border-gold/30 text-brown dark:text-gold-soft',
                message.confidence === 'تطابق تقريبي' && 'bg-sand border-sand-dark text-brown/70'
              )}
            >
              {message.confidence}
            </Badge>
          )}
          <Button variant="ghost" size="icon" onClick={copyAnswer} aria-label="نسخ">
            {copied ? <Check className="h-4 w-4 text-muted-green" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => toggleAnswer(rule.id)} aria-label="مفضلة">
            <Heart className={cn('h-4 w-4', fav && 'fill-red-500 text-red-500')} />
          </Button>
        </div>
      </div>

      <section className="mb-5">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gold mb-2">الإجابة المختصرة</h4>
        <p className="text-sm leading-relaxed text-brown-deep/90 dark:text-beige-text/90">{rule.answer}</p>
      </section>

      {rule.recommendation && (
        <section className="mb-5 rounded-xl bg-cream/80 p-4 dark:bg-[#2A221C]">
          <h4 className="text-xs font-semibold text-muted-green mb-2">ما ننصحك به</h4>
          <p className="text-sm leading-relaxed text-brown/80 dark:text-beige-text/80">{rule.recommendation}</p>
        </section>
      )}

      {rule.tip && (
        <section className="mb-5">
          <h4 className="text-xs font-semibold text-gold mb-2">نصيحة مِسباح</h4>
          <p className="text-sm leading-relaxed text-brown/75 dark:text-beige-text/75">{rule.tip}</p>
        </section>
      )}

      {rule.warning && (
        <section className="mb-5 rounded-xl border border-amber-200/60 bg-amber-50/50 p-4 dark:bg-amber-950/20 dark:border-amber-900/40">
          <h4 className="text-xs font-semibold text-amber-800 dark:text-amber-200 mb-1">تنبيه</h4>
          <p className="text-sm text-amber-900/80 dark:text-amber-100/80">{rule.warning}</p>
        </section>
      )}

      {products.length > 0 && (
        <section className="mb-5">
          <h4 className="text-xs font-semibold text-brown-deep dark:text-beige-text mb-3">منتجات مناسبة</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {products.slice(0, 3).map((p) => {
              const product = typeof p === 'object' ? p : getProductById(p as number)
              if (!product) return null
              return (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="flex gap-3 rounded-xl border border-sand p-2 hover:border-gold/40 transition-colors dark:border-[#3A3028]"
                >
                  <ProductImage
                    colors={product.images}
                    name={product.name}
                    className="h-16 w-16 shrink-0 rounded-lg"
                    beadCount={product.beadCount}
                  />
                  <div className="min-w-0 flex flex-col justify-center">
                    <p className="text-xs font-medium text-brown-deep dark:text-beige-text line-clamp-2">
                      {product.name}
                    </p>
                    <p className="text-xs text-gold mt-1">{formatPrice(product.price)}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {rule.relatedQuestionIds.length > 0 && (
        <section>
          <h4 className="text-xs font-semibold text-brown-deep dark:text-beige-text mb-2">أسئلة مرتبطة</h4>
          <div className="flex flex-wrap gap-2">
            {rule.relatedQuestionIds.map((id) => {
              const related = getRuleById(id)
              if (!related) return null
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPrefillQuestion(related.questionAr)}
                  className="rounded-full border border-sand px-3 py-1.5 text-xs text-brown/80 hover:bg-cream dark:border-[#3A3028] dark:text-beige-text/80 dark:hover:bg-[#2A221C] cursor-pointer"
                >
                  {related.questionAr}
                </button>
              )
            })}
          </div>
        </section>
      )}
    </motion.div>
  )
}

export function QuestionBubble({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-start"
    >
      <div className="max-w-[90%] rounded-2xl rounded-tr-md bg-brown-deep px-4 py-3 text-sm text-ivory dark:bg-gold/20 dark:text-beige-text">
        {text}
      </div>
    </motion.div>
  )
}
