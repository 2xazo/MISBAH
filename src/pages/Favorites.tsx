import { useMemo, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFavorites } from '@/context/FavoritesContext'
import { useExpert } from '@/context/ExpertContext'
import { getRuleById } from '@/data/expertRules'
import { products } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Favorites() {
  const { productIds, answers } = useFavorites()
  const { askRuleById } = useExpert()
  const navigate = useNavigate()

  const favoriteProducts = useMemo(
    () => products.filter((p) => productIds.includes(p.id)),
    [productIds]
  )

  const favoriteAnswers = useMemo(() => {
    return answers
      .slice()
      .sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime())
      .map((a) => ({ ...a, rule: getRuleById(a.ruleId) }))
      .filter((a) => a.rule)
  }, [answers])

  const handleAskAgain = (ruleId: number) => {
    askRuleById(ruleId)
    navigate('/expert')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-medium text-red-700 dark:bg-red-950/30 dark:text-red-300">
          <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
          المفضلة
        </div>
        <h1 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text">
          محفوظاتك
        </h1>
        <p className="mt-2 text-sm text-brown/65 dark:text-beige-text/65">
          المنتجات والإجابات التي أضفتها إلى قائمة المفضلة.
        </p>
      </motion.header>

      <Tabs defaultValue="products" dir="rtl">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="products" className="gap-2">
            <ShoppingBag className="h-3.5 w-3.5" />
            المنتجات
            {productIds.length > 0 && (
              <span className="rounded-full bg-brown-deep/10 px-1.5 py-0.5 text-[10px] dark:bg-gold/20">
                {productIds.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="answers" className="gap-2">
            <MessageCircle className="h-3.5 w-3.5" />
            إجابات الخبير
            {answers.length > 0 && (
              <span className="rounded-full bg-brown-deep/10 px-1.5 py-0.5 text-[10px] dark:bg-gold/20">
                {answers.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          {favoriteProducts.length === 0 ? (
            <EmptyState
              icon={<ShoppingBag className="h-10 w-10 text-brown/30 dark:text-beige-text/30" />}
              title="لا توجد منتجات محفوظة"
              description="تصفّح مجموعتنا وأضف السبح التي تعجبك إلى المفضلة."
              linkTo="/products"
              linkLabel="تصفح المنتجات"
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="answers">
          {favoriteAnswers.length === 0 ? (
            <EmptyState
              icon={<MessageCircle className="h-10 w-10 text-brown/30 dark:text-beige-text/30" />}
              title="لا توجد إجابات محفوظة"
              description="اسأل خبير مِسباح واحفظ الإجابات المفيدة للرجوع إليها لاحقاً."
              linkTo="/expert"
              linkLabel="اسأل الخبير"
            />
          ) : (
            <div className="space-y-4">
              {favoriteAnswers.map(({ rule, savedAt }) =>
                rule ? (
                  <motion.article
                    key={rule.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-sand bg-white p-5 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
                  >
                    <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Badge className="mb-2 bg-gold/10 border-gold/20 text-brown dark:text-gold-soft">
                          {rule.category}
                        </Badge>
                        <h3 className="font-display text-base font-semibold text-brown-deep dark:text-beige-text">
                          {rule.questionAr}
                        </h3>
                      </div>
                      <time
                        dateTime={savedAt}
                        className="text-xs text-brown/45 dark:text-beige-text/45 shrink-0"
                      >
                        {new Date(savedAt).toLocaleDateString('ar-SA', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-brown/80 dark:text-beige-text/80 line-clamp-3">
                      {rule.answer}
                    </p>

                    {rule.recommendation && (
                      <p className="mb-4 text-xs leading-relaxed text-muted-green/90 line-clamp-2">
                        {rule.recommendation}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" onClick={() => handleAskAgain(rule.id)}>
                        <MessageCircle className="h-3.5 w-3.5" />
                        اسأل مرة أخرى
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link to="/questions">تصفح المكتبة</Link>
                      </Button>
                    </div>
                  </motion.article>
                ) : null
              )}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState({
  icon,
  title,
  description,
  linkTo,
  linkLabel,
}: {
  icon: ReactNode
  title: string
  description: string
  linkTo: string
  linkLabel: string
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sand bg-cream/30 p-12 text-center dark:bg-[#1F1915] dark:border-[#3A3028]">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-[#2A221C]">
        {icon}
      </div>
      <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
        {title}
      </h2>
      <p className="mt-2 text-sm text-brown/60 dark:text-beige-text/60 max-w-sm mx-auto">
        {description}
      </p>
      <Button className="mt-6" asChild>
        <Link to={linkTo}>{linkLabel}</Link>
      </Button>
    </div>
  )
}
