import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, MessageCircle, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const storeInfo = [
  {
    icon: MapPin,
    label: 'الموقع',
    value: 'المملكة العربية السعودية',
    sub: 'شحن لجميع مناطق المملكة',
  },
  {
    icon: Phone,
    label: 'الجوال',
    value: '920001234',
    sub: 'من الأحد إلى الخميس، 9 ص — 6 م',
    dir: 'ltr' as const,
  },
  {
    icon: Mail,
    label: 'البريد الإلكتروني',
    value: 'hello@misbah.sa',
    sub: 'نرد خلال 24 ساعة',
    dir: 'ltr' as const,
  },
  {
    icon: Clock,
    label: 'ساعات العمل',
    value: 'الأحد — الخميس',
    sub: '9:00 ص — 6:00 م',
  },
]

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'الاسم مطلوب'
    if (!email.trim()) next.email = 'البريد الإلكتروني مطلوب'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'أدخل بريداً إلكترونياً صحيحاً'
    if (!message.trim()) next.message = 'الرسالة مطلوبة'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h1 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text">
          تواصل معنا
        </h1>
        <p className="mt-3 text-sm text-brown/65 dark:text-beige-text/65 max-w-md mx-auto leading-relaxed">
          لديك سؤال عن منتج، طلب، أو اقتراح؟ يسعدنا سماعك. أو جرّب خبير مِسباح للإجابة الفورية.
        </p>
      </motion.header>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Contact form */}
        <motion.section
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-sand bg-white p-6 sm:p-8 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
        >
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted-green/15">
                <CheckCircle2 className="h-7 w-7 text-muted-green" />
              </div>
              <h2 className="font-display text-xl font-semibold text-brown-deep dark:text-beige-text">
                شكراً لتواصلك!
              </h2>
              <p className="mt-2 text-sm text-brown/65 dark:text-beige-text/65">
                استلمنا رسالتك {name} وسنرد على {email} في أقرب وقت.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSubmitted(false)
                  setName('')
                  setEmail('')
                  setMessage('')
                }}
              >
                إرسال رسالة أخرى
              </Button>
            </div>
          ) : (
            <>
              <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-5">
                أرسل رسالة
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-brown-deep dark:text-beige-text">
                    الاسم
                  </label>
                  <Input
                    id="contact-name"
                    placeholder="اسمك الكامل"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    dir="rtl"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-brown-deep dark:text-beige-text">
                    البريد الإلكتروني
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    dir="ltr"
                    className="text-left"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-brown-deep dark:text-beige-text">
                    الرسالة
                  </label>
                  <Textarea
                    id="contact-message"
                    placeholder="اكتب رسالتك هنا..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[140px]"
                    dir="rtl"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  إرسال الرسالة
                </Button>
              </form>
            </>
          )}
        </motion.section>

        {/* Store info */}
        <motion.aside
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="rounded-2xl border border-sand bg-cream/50 p-6 dark:bg-[#1F1915] dark:border-[#3A3028]">
            <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text mb-5">
              معلومات المتجر
            </h2>
            <ul className="space-y-5">
              {storeInfo.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-[#2A221C]">
                    <item.icon className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-brown/50 dark:text-beige-text/50">{item.label}</p>
                    <p
                      className="text-sm font-medium text-brown-deep dark:text-beige-text"
                      dir={item.dir}
                    >
                      {item.value}
                    </p>
                    <p className="text-xs text-brown/55 dark:text-beige-text/55 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gold/20 bg-gold/5 p-6 dark:bg-gold/10 dark:border-gold/30">
            <div className="flex items-start gap-3">
              <MessageCircle className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-semibold text-brown-deep dark:text-beige-text">
                  هل لديك سؤال عن السبح؟
                </h3>
                <p className="mt-1 text-sm text-brown/65 dark:text-beige-text/65 leading-relaxed">
                  خبير مِسباح يجيب على 60 سؤالاً شائعاً فوراً — من الخامات والمقاسات إلى الهدايا والأسعار.
                </p>
                <Button variant="gold" size="sm" className="mt-4" asChild>
                  <Link to="/expert">اسأل الخبير</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  )
}
