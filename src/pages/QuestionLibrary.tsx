import { useMemo, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Heart, MessageCircle, Clock, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  expertRules,
  expertCategories,
  getAllQuestions,
  getRuleById,
} from '@/data/expertRules'
import { useExpert } from '@/context/ExpertContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface RecentQuestion {
  id: number
  viewedAt: string
}

const ALL_CATEGORIES = [
  'الكل',
  ...expertCategories.map((c) => c.id),
  'الأسعار',
] as const

export default function QuestionLibrary() {
  const navigate = useNavigate()
  const { setPrefillQuestion } = useExpert()
  const { isAnswerFavorite, toggleAnswer } = useFavorites()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('الكل')
  const [recentQuestions, setRecentQuestions] = useLocalStorage<RecentQuestion[]>(
    'misbah-recent-questions',
    []
  )

  const allQuestions = useMemo(() => getAllQuestions(), [])

  const filteredRules = useMemo(() => {
    let rules = expertRules

    if (activeCategory !== 'الكل') {
      rules = rules.filter((r) => r.category === activeCategory)
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      rules = rules.filter(
        (r) =>
          r.questionAr.toLowerCase().includes(q) ||
          r.answer.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      )
    }

    return rules
  }, [activeCategory, search])

  const recentRules = useMemo(() => {
    return recentQuestions
      .slice()
      .sort((a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime())
      .slice(0, 5)
      .map((r) => getRuleById(r.id))
      .filter(Boolean)
  }, [recentQuestions])

  const trackView = useCallback(
    (id: number) => {
      setRecentQuestions((prev) => {
        const filtered = prev.filter((r) => r.id !== id)
        return [{ id, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 10)
      })
    },
    [setRecentQuestions]
  )

  const handleAskQuestion = (questionAr: string) => {
    setPrefillQuestion(questionAr)
    navigate('/expert')
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-medium text-brown dark:text-gold-soft">
          <BookOpen className="h-3.5 w-3.5" />
          مكتبة الأسئلة
        </div>
        <h1 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
          {allQuestions.length} سؤالاً عن السبح
        </h1>
        <p className="mt-3 text-sm text-brown/65 dark:text-beige-text/65 max-w-lg mx-auto leading-relaxed">
          تصفّح جميع الأسئلة الشائعة مع إجابات خبير مِسباح. ابحث، تصنّف، واحفظ ما يهمّك.
        </p>
      </motion.header>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/40 dark:text-beige-text/40" />
        <Input
          type="search"
          placeholder="ابحث في الأسئلة والإجابات..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ps-11"
          dir="rtl"
        />
      </div>

      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer',
              activeCategory === cat
                ? 'bg-brown-deep text-ivory shadow-soft dark:bg-gold dark:text-charcoal'
                : 'border border-sand bg-white text-brown/75 hover:border-gold/40 dark:bg-[#1F1915] dark:border-[#3A3028] dark:text-beige-text/75'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Question count */}
      <p className="mb-4 text-sm text-brown/60 dark:text-beige-text/60">
        {filteredRules.length === allQuestions.length
          ? `عرض جميع الأسئلة (${filteredRules.length})`
          : `${filteredRules.length} سؤالاً مطابقاً`}
      </p>

      {/* Recently viewed */}
      {recentRules.length > 0 && !search && activeCategory === 'الكل' && (
        <section className="mb-8 rounded-2xl border border-sand bg-cream/50 p-5 dark:bg-[#1F1915] dark:border-[#3A3028]">
          <div className="mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold" />
            <h2 className="text-sm font-semibold text-brown-deep dark:text-beige-text">
              شاهدتها مؤخراً
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentRules.map((rule) =>
              rule ? (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => {
                    trackView(rule.id)
                    handleAskQuestion(rule.questionAr)
                  }}
                  className="rounded-full border border-sand bg-white px-3 py-1.5 text-xs text-brown/80 hover:border-gold/40 transition-colors dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text/80 cursor-pointer"
                >
                  {rule.questionAr}
                </button>
              ) : null
            )}
          </div>
        </section>
      )}

      {/* Questions accordion */}
      {filteredRules.length === 0 ? (
        <div className="rounded-2xl border border-sand bg-white p-12 text-center dark:bg-[#1F1915] dark:border-[#3A3028]">
          <p className="text-brown/60 dark:text-beige-text/60">لم نجد أسئلة مطابقة لبحثك.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setSearch('')}>
            مسح البحث
          </Button>
        </div>
      ) : (
        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-sand bg-white px-4 sm:px-6 dark:bg-[#1F1915] dark:border-[#3A3028]"
          onValueChange={(value) => {
            if (value) {
              const id = parseInt(value.replace('q-', ''), 10)
              if (!isNaN(id)) trackView(id)
            }
          }}
        >
          {filteredRules.map((rule, index) => {
            const fav = isAnswerFavorite(rule.id)
            return (
              <AccordionItem key={rule.id} value={`q-${rule.id}`}>
                <AccordionTrigger className="text-brown-deep dark:text-beige-text hover:no-underline">
                  <span className="flex flex-1 items-start gap-3 text-right pe-2">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream text-xs font-semibold text-brown/60 dark:bg-[#2A221C] dark:text-beige-text/60">
                      {index + 1}
                    </span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-medium leading-snug">{rule.questionAr}</span>
                      <Badge className="w-fit bg-sand/50 border-sand text-brown/70 dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text/70">
                        {rule.category}
                      </Badge>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 ps-9">
                    <section>
                      <h4 className="text-xs font-semibold text-gold mb-2">الإجابة المختصرة</h4>
                      <p className="leading-relaxed">{rule.answer}</p>
                    </section>

                    {rule.recommendation && (
                      <section className="rounded-xl bg-cream/80 p-4 dark:bg-[#2A221C]">
                        <h4 className="text-xs font-semibold text-muted-green mb-2">ما ننصحك به</h4>
                        <p className="leading-relaxed">{rule.recommendation}</p>
                      </section>
                    )}

                    {rule.tip && (
                      <section>
                        <h4 className="text-xs font-semibold text-gold mb-2">نصيحة مِسباح</h4>
                        <p className="leading-relaxed">{rule.tip}</p>
                      </section>
                    )}

                    {rule.warning && (
                      <section className="rounded-xl border border-amber-200/60 bg-amber-50/50 p-4 dark:bg-amber-950/20 dark:border-amber-900/40">
                        <h4 className="text-xs font-semibold text-amber-800 dark:text-amber-200 mb-1">
                          تنبيه
                        </h4>
                        <p className="text-amber-900/80 dark:text-amber-100/80">{rule.warning}</p>
                      </section>
                    )}

                    <div className="flex flex-wrap gap-2 pt-2">
                      <Button size="sm" onClick={() => handleAskQuestion(rule.questionAr)}>
                        <MessageCircle className="h-3.5 w-3.5" />
                        اسأل هذا السؤال
                      </Button>
                      <Button
                        size="sm"
                        variant={fav ? 'secondary' : 'outline'}
                        onClick={() => toggleAnswer(rule.id)}
                      >
                        <Heart className={cn('h-3.5 w-3.5', fav && 'fill-red-500 text-red-500')} />
                        {fav ? 'محفوظة' : 'حفظ الإجابة'}
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      )}
    </div>
  )
}
