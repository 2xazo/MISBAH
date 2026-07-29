import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Send, X, Mic, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { expertCategories } from '@/data/expertRules'
import { useExpert, MAX_QUESTIONS } from '@/context/ExpertContext'
import { cn } from '@/lib/utils'

interface ExpertInputProps {
  sticky?: boolean
  className?: string
}

export function ExpertInput({ sticky, className }: ExpertInputProps) {
  const {
    askQuestion,
    remaining,
    isLimitReached,
    category,
    setCategory,
    prefillQuestion,
    setPrefillQuestion,
  } = useExpert()
  const [value, setValue] = useState('')

  useEffect(() => {
    if (prefillQuestion) {
      setValue(prefillQuestion)
      setPrefillQuestion('')
    }
  }, [prefillQuestion, setPrefillQuestion])

  const handleSend = () => {
    if (!value.trim() || isLimitReached) return
    askQuestion(value)
    setValue('')
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-sand bg-white p-4 shadow-card dark:bg-[#1F1915] dark:border-[#3A3028]',
        sticky && 'sticky bottom-16 z-30 lg:bottom-4',
        className
      )}
    >
      {!isLimitReached ? (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Select
              value={category || 'الكل'}
              onValueChange={(v) => setCategory(v === 'الكل' ? null : v)}
            >
              <SelectTrigger className="w-[160px] h-9 text-xs">
                <SelectValue placeholder="التصنيف" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="الكل">كل التصنيفات</SelectItem>
                {expertCategories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.label}
                  </SelectItem>
                ))}
                <SelectItem value="الأسعار">الأسعار</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-xs text-brown/55 dark:text-beige-text/55">
              متبقي لك {remaining} سؤالاً في هذه الجلسة
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sand text-brown/40 dark:border-[#3A3028] cursor-default"
              aria-label="صوت (قريباً)"
              title="البحث الصوتي قريباً"
            >
              <Mic className="h-4 w-4" />
            </button>
            <div className="relative flex-1">
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اسأل خبير السبحة..."
                className="pe-10 h-12 text-base"
                disabled={isLimitReached}
              />
              {value && (
                <button
                  type="button"
                  onClick={() => setValue('')}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-brown/40 hover:text-brown cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button onClick={handleSend} disabled={!value.trim()} size="lg" className="h-12 px-4">
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">إرسال</span>
            </Button>
          </div>
          <p className="mt-2 text-[11px] text-brown/40 dark:text-beige-text/40">
            {MAX_QUESTIONS - remaining} من {MAX_QUESTIONS} سؤالاً · مساعد مبني على قواعد واضحة
          </p>
        </>
      ) : (
        <div className="text-center py-2 space-y-3">
          <p className="font-medium text-brown-deep dark:text-beige-text">
            لقد أكملت {MAX_QUESTIONS} سؤالاً في هذه الجلسة.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <LimitActions />
          </div>
        </div>
      )}
    </div>
  )
}

function LimitActions() {
  const { clearSession } = useExpert()
  return (
    <>
      <Button onClick={clearSession}>بدء جلسة جديدة</Button>
      <Button variant="secondary" asChild>
        <a href="#conversation">مراجعة الإجابات</a>
      </Button>
      <Button variant="outline" asChild>
        <Link to="/questions">استعراض جميع الأسئلة</Link>
      </Button>
    </>
  )
}

interface SuggestedQuestionsProps {
  onSelect: (q: string) => void
}

export function SuggestedQuestionsBar({ onSelect }: SuggestedQuestionsProps) {
  const { suggestedQuestions, loadMoreSuggestions, markSuggestionShown, isLimitReached } = useExpert()
  const [extra, setExtra] = useState<string[]>([])

  const questions = [...suggestedQuestions, ...extra]
    .filter((q, i, arr) => arr.indexOf(q) === i)
    .slice(0, 8)

  if (isLimitReached) return null

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-brown-deep dark:text-beige-text">أسئلة مقترحة لك</h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs gap-1"
          onClick={() => {
            const more = loadMoreSuggestions()
            setExtra((prev) => [...prev, ...more])
          }}
        >
          عرض المزيد من الأسئلة
          <ChevronDown className="h-3.5 w-3.5" />
        </Button>
      </div>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
        {questions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              markSuggestionShown(q)
              onSelect(q)
            }}
            className="shrink-0 rounded-full border border-sand bg-cream/80 px-4 py-2 text-xs text-brown-deep transition-colors hover:border-gold/40 hover:bg-gold/10 dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text dark:hover:border-gold/30 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
