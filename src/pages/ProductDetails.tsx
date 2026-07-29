import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
  Sparkles,
  Check,
  ZoomIn,
  Package,
  ChevronLeft,
} from 'lucide-react'
import { ProductImage } from '@/components/ProductImage'
import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { getProductById, getRelatedProducts } from '@/data/products'
import { useCart, GIFT_PACKAGING_PRICE } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useExpert } from '@/context/ExpertContext'
import { formatPrice, cn } from '@/lib/utils'

const EXPERT_QUESTIONS = [
  'هل هذه السبحة مناسبة للاستخدام اليومي؟',
  'هل وزنها خفيف؟',
  'كيف أحافظ على هذه الخامة؟',
  'هل تصلح كهدية؟',
  'ما الفرق بينها وبين المستكة؟',
  'هل يوجد خيار أقل سعرا؟',
]

function reorderColors(colors: string[], index: number): string[] {
  if (index <= 0) return colors
  return [colors[index], ...colors.filter((_, i) => i !== index)]
}

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const productId = Number(id)
  const product = getProductById(productId)

  const { addItem } = useCart()
  const { isProductFavorite, toggleProduct } = useFavorites()
  const { setProductContext, setPrefillQuestion } = useExpert()

  const [selectedColor, setSelectedColor] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [giftPackaging, setGiftPackaging] = useState(false)
  const [added, setAdded] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)

  if (!product || Number.isNaN(productId)) {
    return <Navigate to="/404" replace />
  }

  const related = getRelatedProducts(product)
  const fav = isProductFavorite(product.id)
  const inStock = product.stock > 0
  const displayColors = reorderColors(product.images, selectedColor)

  const handleAddToBag = () => {
    addItem(product.id, quantity, giftPackaging)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleShare = async () => {
    const url = window.location.href
    const text = `${product.name} — مِسباح`
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, text, url })
      } else {
        await navigator.clipboard.writeText(url)
        setShareCopied(true)
        setTimeout(() => setShareCopied(false), 2000)
      }
    } catch {
      /* user cancelled share */
    }
  }

  const askExpert = (question: string, goToExpert = true) => {
    setProductContext({ id: product.id, material: product.material, name: product.name })
    setPrefillQuestion(question)
    if (goToExpert) navigate('/expert')
  }

  return (
    <div className="bg-ivory dark:bg-[#1A1512]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-brown/55 dark:text-beige-text/55">
          <Link to="/" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
          <Link to="/products" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">
            جميع السبح
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
          <span className="text-brown-deep dark:text-beige-text truncate">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
              <div className="group relative overflow-hidden rounded-3xl border border-sand bg-cream shadow-card dark:border-[#3A3028] dark:bg-[#1F1915]">
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="relative block w-full cursor-zoom-in overflow-hidden"
                    aria-label="تكبير الصورة"
                  >
                    <ProductImage
                      colors={displayColors}
                      name={product.name}
                      beadCount={product.beadCount}
                      className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 start-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs text-brown-deep opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 dark:bg-[#1F1915]/90 dark:text-beige-text">
                      <ZoomIn className="h-3.5 w-3.5" />
                      تكبير
                    </span>
                  </button>
                </DialogTrigger>
              </div>
              <DialogContent className="max-w-2xl border-none bg-transparent p-0 shadow-none">
                <DialogHeader className="sr-only">
                  <DialogTitle>{product.name}</DialogTitle>
                </DialogHeader>
                <ProductImage
                  colors={displayColors}
                  name={product.name}
                  beadCount={product.beadCount}
                  className="aspect-square w-full rounded-3xl"
                />
              </DialogContent>
            </Dialog>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((color, i) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(i)}
                    className={cn(
                      'relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer',
                      selectedColor === i
                        ? 'border-gold shadow-soft scale-105'
                        : 'border-sand hover:border-gold/40 dark:border-[#3A3028]'
                    )}
                    aria-label={`لون ${i + 1}`}
                  >
                    <ProductImage
                      colors={reorderColors(product.images, i)}
                      name={product.name}
                      beadCount={product.beadCount}
                      className="h-full w-full rounded-lg"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="mb-4 flex flex-wrap gap-2">
              {product.badges?.map((b) => (
                <Badge key={b} className="bg-gold/10 border-gold/25 text-brown dark:text-gold-soft">
                  {b}
                </Badge>
              ))}
              {product.giftSuitable && (
                <Badge className="bg-muted-green/10 border-muted-green/25 text-muted-green">
                  مناسب للهدية
                </Badge>
              )}
            </div>

            <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text sm:text-3xl">
              {product.name}
            </h1>

            {product.story && (
              <p className="mt-4 text-sm leading-relaxed text-brown/75 dark:text-beige-text/75">
                {product.story}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-brown/65 dark:text-beige-text/65">
              {product.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {[
                { label: 'الخامة', value: product.material },
                { label: 'اللون', value: product.color },
                { label: 'عدد الحبات', value: `${product.beadCount} حبة` },
                { label: 'مقاس الحبة', value: product.beadSize },
                { label: 'الوزن', value: product.weight },
                { label: 'الشرابة', value: product.tasselType || '—' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-brown/45 dark:text-beige-text/45">{label}</p>
                  <p className="text-sm font-medium text-brown-deep dark:text-beige-text">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-sand pt-6 dark:border-[#3A3028]">
              <div>
                <p className="text-xs text-brown/50 dark:text-beige-text/50">السعر</p>
                <p className="font-display text-3xl font-bold text-brown-deep dark:text-gold-soft">
                  {formatPrice(product.price)}
                </p>
              </div>
              <div className="text-start">
                {inStock ? (
                  <Badge className="bg-muted-green/15 border-muted-green/30 text-muted-green">
                    متوفر — {product.stock} قطعة
                  </Badge>
                ) : (
                  <Badge className="bg-red-50 border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300">
                    غير متوفر حالياً
                  </Badge>
                )}
              </div>
            </div>

            {/* Quantity & actions */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-brown/60 dark:text-beige-text/60">الكمية</span>
                <div className="flex items-center rounded-xl border border-sand dark:border-[#3A3028]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center text-brown hover:bg-cream dark:hover:bg-[#2A221C] cursor-pointer"
                    aria-label="تقليل الكمية"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium text-brown-deep dark:text-beige-text">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    disabled={quantity >= product.stock}
                    className="flex h-10 w-10 items-center justify-center text-brown hover:bg-cream disabled:opacity-40 dark:hover:bg-[#2A221C] cursor-pointer"
                    aria-label="زيادة الكمية"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-sand bg-cream/50 px-4 py-3 dark:border-[#3A3028] dark:bg-[#2A221C]/50">
                <input
                  type="checkbox"
                  checked={giftPackaging}
                  onChange={(e) => setGiftPackaging(e.target.checked)}
                  className="h-4 w-4 rounded border-sand accent-brown-deep"
                />
                <Package className="h-4 w-4 text-gold shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-brown-deep dark:text-beige-text">
                    تغليف هدية فاخر
                  </p>
                  <p className="text-xs text-brown/50 dark:text-beige-text/50">
                    +{formatPrice(GIFT_PACKAGING_PRICE)} لكل قطعة
                  </p>
                </div>
              </label>

              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="flex-1 min-w-[160px]"
                  onClick={handleAddToBag}
                  disabled={!inStock}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      تمت الإضافة
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      أضف إلى الحقيبة
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => toggleProduct(product.id)}
                  aria-label="مفضلة"
                >
                  <Heart className={cn('h-4 w-4', fav && 'fill-red-500 text-red-500')} />
                </Button>
                <Button variant="outline" size="lg" onClick={handleShare} aria-label="مشاركة">
                  {shareCopied ? <Check className="h-4 w-4 text-muted-green" /> : <Share2 className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Care instructions */}
            <section className="mt-10 rounded-2xl border border-sand bg-white p-5 dark:border-[#3A3028] dark:bg-[#1F1915]">
              <h2 className="font-display text-base font-semibold text-brown-deep dark:text-beige-text mb-3">
                تعليمات العناية
              </h2>
              <ul className="space-y-2">
                {product.careInstructions.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2 text-sm text-brown/75 dark:text-beige-text/75 before:content-['•'] before:text-gold before:shrink-0"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        </div>

        {/* Expert section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-sand bg-gradient-to-br from-cream via-ivory to-sand/30 p-6 sm:p-8 dark:border-[#3A3028] dark:from-[#1F1915] dark:via-[#1A1512] dark:to-[#2A221C]"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brown-deep dark:bg-gold/20">
                <Sparkles className="h-5 w-5 text-gold dark:text-gold-soft" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-brown-deep dark:text-beige-text">
                  اسأل الخبير عن هذا المنتج
                </h2>
                <p className="mt-1 text-sm text-brown/60 dark:text-beige-text/60">
                  احصل على إجابات مخصصة حول الخامة، الاستخدام، والعناية
                </p>
              </div>
            </div>
            <Button variant="secondary" asChild>
              <Link to="/expert">فتح خبير السبحة</Link>
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXPERT_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askExpert(q)}
                className="rounded-full border border-sand bg-white/80 px-4 py-2.5 text-xs text-brown-deep transition-colors hover:border-gold/40 hover:bg-gold/10 dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text dark:hover:border-gold/30 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-xl font-semibold text-brown-deep dark:text-beige-text mb-6">
              قد يعجبك أيضاً
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
