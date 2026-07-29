import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, Gift, ShoppingBag as BagIcon, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCart, GIFT_PACKAGING_PRICE } from '@/context/CartContext'
import { getProductById } from '@/data/products'
import { ProductImage } from '@/components/ProductImage'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { formatPrice } from '@/lib/utils'

export default function ShoppingBag() {
  const {
    items,
    updateQuantity,
    removeItem,
    setGiftPackaging,
    setGiftMessage,
    subtotal,
    giftPackagingTotal,
    total,
  } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cream dark:bg-[#2A221C]">
            <BagIcon className="h-9 w-9 text-brown/30 dark:text-beige-text/30" />
          </div>
          <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text">
            حقيبة التسوق فارغة
          </h1>
          <p className="mt-3 text-sm text-brown/60 dark:text-beige-text/60 leading-relaxed">
            لم تضف أي سبحة بعد. تصفّح مجموعتنا واختر ما يناسب ذوقك.
          </p>
          <Button className="mt-8" size="lg" asChild>
            <Link to="/products">تصفح المنتجات</Link>
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text">
          حقيبة التسوق
        </h1>
        <p className="mt-2 text-sm text-brown/65 dark:text-beige-text/65">
          {items.length} {items.length === 1 ? 'منتج' : 'منتجات'} في حقيبتك
        </p>
      </motion.header>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Cart items */}
        <div className="space-y-4">
          {items.map((item) => {
            const product = getProductById(item.productId)
            if (!product) return null

            return (
              <motion.article
                key={item.productId}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-sand bg-white p-4 sm:p-5 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
              >
                <div className="flex gap-4">
                  <Link to={`/products/${product.id}`} className="shrink-0">
                    <ProductImage
                      colors={product.images}
                      name={product.name}
                      beadCount={product.beadCount}
                      className="h-24 w-24 sm:h-28 sm:w-28"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/products/${product.id}`}
                          className="font-display text-base font-semibold text-brown-deep dark:text-beige-text hover:text-brown transition-colors line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs text-brown/55 dark:text-beige-text/55">
                          {product.material} · {product.beadCount} حبة
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-brown/50 hover:text-red-600"
                        onClick={() => removeItem(item.productId)}
                        aria-label="حذف"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <p className="mt-2 text-base font-semibold text-brown-deep dark:text-gold-soft">
                      {formatPrice(product.price)}
                    </p>

                    {/* Quantity */}
                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-xs text-brown/60 dark:text-beige-text/60">الكمية</span>
                      <div className="flex items-center rounded-xl border border-sand dark:border-[#3A3028]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center text-brown hover:bg-cream transition-colors dark:hover:bg-[#2A221C] cursor-pointer"
                          aria-label="تقليل"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="flex h-9 w-10 items-center justify-center text-sm font-medium text-brown-deep dark:text-beige-text">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center text-brown hover:bg-cream transition-colors dark:hover:bg-[#2A221C] cursor-pointer"
                          aria-label="زيادة"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Gift packaging */}
                    <div className="mt-4 rounded-xl border border-sand/80 bg-cream/40 p-3 dark:bg-[#2A221C] dark:border-[#3A3028]">
                      <label className="flex cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={item.giftPackaging}
                          onChange={(e) => setGiftPackaging(item.productId, e.target.checked)}
                          className="h-4 w-4 rounded border-sand accent-brown-deep dark:accent-gold"
                        />
                        <div className="flex flex-1 items-center gap-2">
                          <Gift className="h-4 w-4 text-gold" />
                          <span className="text-sm text-brown-deep dark:text-beige-text">
                            تغليف هدية
                          </span>
                          <span className="text-xs text-brown/50 dark:text-beige-text/50">
                            (+{formatPrice(GIFT_PACKAGING_PRICE)})
                          </span>
                        </div>
                      </label>

                      {item.giftPackaging && (
                        <div className="mt-3">
                          <label
                            htmlFor={`gift-msg-${item.productId}`}
                            className="mb-1.5 block text-xs text-brown/60 dark:text-beige-text/60"
                          >
                            رسالة الهدية (اختياري)
                          </label>
                          <Textarea
                            id={`gift-msg-${item.productId}`}
                            placeholder="اكتب رسالتك للمهدى إليه..."
                            value={item.giftMessage ?? ''}
                            onChange={(e) => setGiftMessage(item.productId, e.target.value)}
                            className="min-h-[72px] text-xs"
                            dir="rtl"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Order summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-card dark:bg-[#1F1915] dark:border-[#3A3028]">
            <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-5">
              ملخص الطلب
            </h2>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-brown/65 dark:text-beige-text/65">المجموع الفرعي</dt>
                <dd className="font-medium text-brown-deep dark:text-beige-text">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              {giftPackagingTotal > 0 && (
                <div className="flex justify-between">
                  <dt className="text-brown/65 dark:text-beige-text/65">تغليف الهدايا</dt>
                  <dd className="font-medium text-brown-deep dark:text-beige-text">
                    {formatPrice(giftPackagingTotal)}
                  </dd>
                </div>
              )}
              <div className="border-t border-sand pt-3 dark:border-[#3A3028]">
                <div className="flex justify-between">
                  <dt className="font-semibold text-brown-deep dark:text-beige-text">الإجمالي</dt>
                  <dd className="text-lg font-bold text-brown-deep dark:text-gold-soft">
                    {formatPrice(total)}
                  </dd>
                </div>
              </div>
            </dl>

            <Button className="mt-6 w-full" size="lg" asChild>
              <Link to="/checkout">
                متابعة للدفع
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>

            <Button variant="ghost" className="mt-2 w-full" asChild>
              <Link to="/products">متابعة التسوق</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
