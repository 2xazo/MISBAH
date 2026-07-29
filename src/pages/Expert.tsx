import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Compass,
  Gem,
  Ruler,
  Gift,
  Truck,
  Trash2,
  Clock,
  TrendingUp,
} from 'lucide-react'
import { ExpertInput, SuggestedQuestionsBar } from '@/components/expert/ExpertInput'
import { AnswerCard, QuestionBubble } from '@/components/expert/AnswerCard'
import { useExpert, MAX_QUESTIONS } from '@/context/ExpertContext'
import { expertCategories } from '@/data/expertRules'
import { getFeaturedProducts, getProductById } from '@/data/products'
import { getRuleById } from '@/data/expertRules'
import { getRecommendedProducts } from '@/utils/recommendations'
import { ProductImage } from '@/components/ProductImage'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatPrice, cn } from '@/lib/utils'
import type { Product } from '@/types'

const categoryIcons: Record<string, typeof Compass> = {
  compass: Compass,
  gem: Gem,
  ruler: Ruler,
  gift: Gift,
  sparkles: Sparkles,
  truck: Truck,
}

export default function Expert() {
  const {
    session,
    category,
    setCategory,
    productContext,
    clearSession,
    setPrefillQuestion,
  } = useExpert()

  const conversationRef = useRef<HTMLDivElement>(null)
  const prevMessageCount = useRef(session.messages.length)

  useEffect(() => {
    if (session.messages.length > prevMessageCount.current) {
      conversationRef.current?.scrollTo({
        top: conversationRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
    prevMessageCount.current = session.messages.length
  }, [session.messages.length])

  const recommendedProducts: Product[] = useMemo(() => {
    if (productContext) {
      const ctx = getProductById(productContext.id)
      if (ctx) return [ctx, ...getFeaturedProducts().filter((p) => p.id !== ctx.id)].slice(0, 3)
    }
    for (let i = session.messages.length - 1; i >= 0; i--) {
      const m = session.messages[i]
      if (m.type === 'answer' && m.ruleId) {
        const rule = getRuleById(m.ruleId)
        if (rule) {
          const recs = getRecommendedProducts(rule.recommendedProductIds)
          if (recs.length > 0) return recs.slice(0, 3)
        }
      }
    }
    return getFeaturedProducts().slice(0, 3)
  }, [session.messages, productContext])

  const progress = (session.questionCount / MAX_QUESTIONS) * 100

  return (
    <div className="min-h-screen bg-ivory dark:bg-[#1A1512]">
      {/* Header */}
      <div className="border-b border-sand bg-gradient-to-b from-cream/80 to-ivory dark:border-[#3A3028] dark:from-[#1F1915] dark:to-[#1A1512]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-start justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brown-deep shadow-soft dark:bg-gold/20">
                <svg
                  viewBox="0 0 64 64"
                  className="h-8 w-8"
                  aria-hidden
                >
                  <circle cx="32" cy="16" r="5" className="fill-gold" />
                  <circle cx="22" cy="26" r="4" className="fill-gold-soft opacity-90" />
                  <circle cx="42" cy="26" r="4" className="fill-gold-soft opacity-90" />
                  <circle cx="26" cy="36" r="3.5" className="fill-sand-dark dark:fill-gold/60" />
                  <circle cx="38" cy="36" r="3.5" className="fill-sand-dark dark:fill-gold/60" />
                  <path
                    d="M32 38 L32 50 M27 46 Q32 54 37 46"
                    className="stroke-gold"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text sm:text-3xl">
                    خبير السبحة
                  </h1>
                  <Badge className="bg-gold/10 border-gold/25 text-brown dark:text-gold-soft">
                    مساعد مبني على قواعد واضحة
                  </Badge>
                </div>
                <p className="text-sm text-brown/65 dark:text-beige-text/65 max-w-xl leading-relaxed">
                  اسأل عن الخامات، المقاسات، الأسعار، الاستخدام، الهدايا والعناية.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-sand bg-white px-4 py-3 text-center dark:border-[#3A3028] dark:bg-[#1F1915]">
              <p className="text-xs text-brown/50 dark:text-beige-text/50 mb-0.5">جلسة الاستشارة</p>
              <p className="font-display text-lg font-semibold text-brown-deep dark:text-gold-soft">
                {session.questionCount} من {MAX_QUESTIONS} سؤالاً
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:gap-10">
          {/* Main column */}
          <div className="flex flex-col min-h-[60vh]">
            <div
              id="conversation"
              ref={conversationRef}
              className="flex-1 space-y-5 mb-6 max-h-[calc(100vh-22rem)] overflow-y-auto scrollbar-hide pe-1"
            >
              {session.messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-sand bg-white p-6 sm:p-8 dark:border-[#3A3028] dark:bg-[#1F1915]"
                >
                  <h2 className="font-display text-xl font-semibold text-brown-deep dark:text-beige-text mb-2">
                    أهلاً بك في خبير السبحة
                  </h2>
                  <p className="text-sm text-brown/65 dark:text-beige-text/65 mb-8 leading-relaxed max-w-lg">
                    اختر تصنيفاً للبدء، أو اكتب سؤالك مباشرة. نساعدك في اختيار السبحة المناسبة
                    بناءً على خامات موثقة وقواعد واضحة — ليس ردوداً عشوائية.
                  </p>

                  {productContext && (
                    <div className="mb-6 flex items-center gap-3 rounded-xl border border-gold/25 bg-gold/5 p-3 dark:bg-gold/10">
                      <Sparkles className="h-4 w-4 text-gold shrink-0" />
                      <p className="text-sm text-brown-deep dark:text-beige-text">
                        تستفسر عن:{' '}
                        <span className="font-medium">{productContext.name}</span>
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {expertCategories.map((cat, i) => {
                      const Icon = categoryIcons[cat.icon] || Sparkles
                      const active = category === cat.id
                      return (
                        <motion.button
                          key={cat.id}
                          type="button"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => setCategory(cat.id)}
                          className={cn(
                            'flex items-center gap-3 rounded-2xl border p-4 text-right transition-all cursor-pointer',
                            active
                              ? 'border-gold/50 bg-gold/10 shadow-soft dark:bg-gold/15'
                              : 'border-sand bg-cream/50 hover:border-gold/30 hover:bg-cream dark:border-[#3A3028] dark:bg-[#2A221C] dark:hover:border-gold/25'
                          )}
                        >
                          <div
                            className={cn(
                              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                              active
                                ? 'bg-brown-deep text-gold dark:bg-gold/25 dark:text-gold-soft'
                                : 'bg-white text-brown dark:bg-[#1F1915] dark:text-beige-text'
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-brown-deep dark:text-beige-text">
                              {cat.label}
                            </p>
                            <p className="text-xs text-brown/50 dark:text-beige-text/50 mt-0.5">
                              اضغط للتصفية
                            </p>
                          </div>
                        </motion.button>
                      )
                    })}
                  </div>
                </motion.div>
              ) : (
                session.messages.map((msg) => (
                  <div key={msg.id}>
                    {msg.type === 'question' ? (
                      <QuestionBubble text={msg.question} />
                    ) : (
                      <AnswerCard message={msg} />
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="mt-auto space-y-0">
              <ExpertInput sticky />
              <SuggestedQuestionsBar onSelect={(q) => setPrefillQuestion(q)} />
            </div>
          </div>

          {/* Side panel */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {/* Progress */}
            <div className="rounded-2xl border border-sand bg-white p-5 dark:border-[#3A3028] dark:bg-[#1F1915]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-brown-deep dark:text-beige-text">
                  تقدم الجلسة
                </h3>
                <span className="text-xs text-brown/50 dark:text-beige-text/50">
                  {session.questionCount}/{MAX_QUESTIONS}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-sand/50 dark:bg-[#2A221C]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-l from-gold to-brown-deep dark:from-gold-soft dark:to-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="mt-2 text-xs text-brown/50 dark:text-beige-text/50">
                {MAX_QUESTIONS - session.questionCount} سؤال متبقٍ
              </p>
            </div>

            {/* Popular categories */}
            <div className="rounded-2xl border border-sand bg-white p-5 dark:border-[#3A3028] dark:bg-[#1F1915]">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-4 w-4 text-gold" />
                <h3 className="text-sm font-semibold text-brown-deep dark:text-beige-text">
                  تصنيفات شائعة
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {expertCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(category === cat.id ? null : cat.id)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-xs transition-colors cursor-pointer',
                      category === cat.id
                        ? 'border-gold/50 bg-gold/10 text-brown-deep dark:text-gold-soft'
                        : 'border-sand text-brown/70 hover:border-gold/30 dark:border-[#3A3028] dark:text-beige-text/70'
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent questions */}
            {session.recentQuestions.length > 0 && (
              <div className="rounded-2xl border border-sand bg-white p-5 dark:border-[#3A3028] dark:bg-[#1F1915]">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-gold" />
                  <h3 className="text-sm font-semibold text-brown-deep dark:text-beige-text">
                    أسئلة سابقة
                  </h3>
                </div>
                <ul className="space-y-2">
                  {session.recentQuestions.slice(0, 5).map((q) => (
                    <li key={q}>
                      <button
                        type="button"
                        onClick={() => setPrefillQuestion(q)}
                        className="w-full rounded-lg px-2 py-1.5 text-right text-xs text-brown/70 hover:bg-cream hover:text-brown-deep transition-colors dark:text-beige-text/70 dark:hover:bg-[#2A221C] dark:hover:text-beige-text cursor-pointer line-clamp-2"
                      >
                        {q}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommended products */}
            {recommendedProducts.length > 0 && (
              <div className="rounded-2xl border border-sand bg-white p-5 dark:border-[#3A3028] dark:bg-[#1F1915]">
                <h3 className="text-sm font-semibold text-brown-deep dark:text-beige-text mb-4">
                  منتجات مقترحة
                </h3>
                <div className="space-y-3">
                  {recommendedProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      className="flex gap-3 rounded-xl border border-sand p-2 hover:border-gold/40 transition-colors dark:border-[#3A3028]"
                    >
                      <ProductImage
                        colors={p.images}
                        name={p.name}
                        beadCount={p.beadCount}
                        className="h-14 w-14 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0 flex flex-col justify-center">
                        <p className="text-xs font-medium text-brown-deep dark:text-beige-text line-clamp-2">
                          {p.name}
                        </p>
                        <p className="text-xs text-gold mt-0.5">{formatPrice(p.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Button
              variant="outline"
              className="w-full gap-2 text-brown/60 dark:text-beige-text/60"
              onClick={clearSession}
            >
              <Trash2 className="h-4 w-4" />
              مسح الجلسة
            </Button>
          </aside>
        </div>
      </div>
    </div>
  )
}
