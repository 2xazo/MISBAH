import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, MapPin, User, Phone, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { getProductById } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ProductImage } from '@/components/ProductImage'
import { formatPrice } from '@/lib/utils'

interface FormData {
  name: string
  phone: string
  city: string
  address: string
  notes: string
}

const initialForm: FormData = {
  name: '',
  phone: '',
  city: '',
  address: '',
  notes: '',
}

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, giftPackagingTotal, total, clearCart } = useCart()
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  if (items.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text">
          لا يوجد طلب للإتمام
        </h1>
        <p className="mt-3 text-sm text-brown/60 dark:text-beige-text/60">
          حقيبة التسوق فارغة. أضف منتجات قبل إتمام الطلب.
        </p>
        <Button className="mt-6" asChild>
          <Link to="/products">تصفح المنتجات</Link>
        </Button>
      </div>
    )
  }

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) next.name = 'الاسم مطلوب'
    if (!form.phone.trim()) next.phone = 'رقم الجوال مطلوب'
    else if (!/^05\d{8}$/.test(form.phone.replace(/\s/g, '')))
      next.phone = 'أدخل رقماً سعودياً صحيحاً (مثال: 0501234567)'
    if (!form.city.trim()) next.city = 'المدينة مطلوبة'
    if (!form.address.trim()) next.address = 'العنوان مطلوب'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    clearCart()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-sand bg-white p-10 shadow-card dark:bg-[#1F1915] dark:border-[#3A3028]"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-muted-green/15">
            <CheckCircle2 className="h-8 w-8 text-muted-green" />
          </div>
          <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text">
            تم استلام طلبك بنجاح
          </h1>
          <p className="mt-3 text-sm text-brown/65 dark:text-beige-text/65 leading-relaxed">
            شكراً لك {form.name}! سنتواصل معك على {form.phone} لتأكيد الطلب وترتيب الشحن.
            هذا نموذج تجريبي — لا يتم الدفع الفعلي.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link to="/">
                <Home className="h-4 w-4" />
                العودة للرئيسية
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/products">متابعة التسوق</Link>
            </Button>
          </div>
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
          إتمام الطلب
        </h1>
        <p className="mt-2 text-sm text-brown/65 dark:text-beige-text/65">
          أدخل بيانات التوصيل. الدفع عند الاستلام — لا حاجة لبيانات بطاقة.
        </p>
      </motion.header>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]">
            <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-5">
              بيانات التوصيل
            </h2>

            <div className="space-y-4">
              <Field label="الاسم الكامل" error={errors.name} icon={<User className="h-4 w-4" />}>
                <Input
                  id="name"
                  placeholder="مثال: محمد العتيبي"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  dir="rtl"
                />
              </Field>

              <Field label="رقم الجوال" error={errors.phone} icon={<Phone className="h-4 w-4" />}>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0501234567"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  dir="ltr"
                  className="text-left"
                />
              </Field>

              <Field label="المدينة" error={errors.city} icon={<MapPin className="h-4 w-4" />}>
                <Input
                  id="city"
                  placeholder="مثال: الرياض"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  dir="rtl"
                />
              </Field>

              <Field label="العنوان التفصيلي" error={errors.address}>
                <Textarea
                  id="address"
                  placeholder="الحي، الشارع، رقم المبنى..."
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  dir="rtl"
                />
              </Field>

              <Field label="ملاحظات إضافية (اختياري)">
                <Textarea
                  id="notes"
                  placeholder="تعليمات التوصيل أو وقت مفضل..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="min-h-[80px]"
                  dir="rtl"
                />
              </Field>
            </div>
          </section>

          <div className="flex gap-3">
            <Button type="submit" size="lg" className="flex-1 sm:flex-none">
              تأكيد الطلب
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate('/bag')}>
              العودة للحقيبة
            </Button>
          </div>
        </form>

        {/* Order summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-card dark:bg-[#1F1915] dark:border-[#3A3028]">
            <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-4">
              ملخص الطلب
            </h2>

            <ul className="mb-5 space-y-3 max-h-64 overflow-y-auto">
              {items.map((item) => {
                const product = getProductById(item.productId)
                if (!product) return null
                return (
                  <li key={item.productId} className="flex gap-3">
                    <ProductImage
                      colors={product.images}
                      name={product.name}
                      beadCount={product.beadCount}
                      className="h-14 w-14 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-brown-deep dark:text-beige-text line-clamp-2">
                        {product.name}
                      </p>
                      <p className="text-xs text-brown/50 dark:text-beige-text/50 mt-0.5">
                        {item.quantity} × {formatPrice(product.price)}
                        {item.giftPackaging && ' · تغليف هدية'}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>

            <dl className="space-y-2 text-sm border-t border-sand pt-4 dark:border-[#3A3028]">
              <div className="flex justify-between">
                <dt className="text-brown/65 dark:text-beige-text/65">المجموع الفرعي</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              {giftPackagingTotal > 0 && (
                <div className="flex justify-between">
                  <dt className="text-brown/65 dark:text-beige-text/65">تغليف الهدايا</dt>
                  <dd>{formatPrice(giftPackagingTotal)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-brown/65 dark:text-beige-text/65">الشحن</dt>
                <dd className="text-muted-green">مجاني</dd>
              </div>
              <div className="flex justify-between pt-2 font-semibold text-brown-deep dark:text-gold-soft">
                <dt>الإجمالي</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-brown/45 dark:text-beige-text/45 leading-relaxed">
              الدفع عند الاستلام. لا يتم خصم أي مبلغ الآن.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Field({
  label,
  error,
  icon,
  children,
}: {
  label: string
  error?: string
  icon?: ReactNode
  children: ReactNode
}) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-brown-deep dark:text-beige-text">
        {icon && <span className="text-brown/50 dark:text-beige-text/50">{icon}</span>}
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
