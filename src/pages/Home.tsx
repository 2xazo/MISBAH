import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Gift,
  MessageSquare,
  Package,
  FileHeart,
  Sparkles,
} from 'lucide-react'
import { ProductImage } from '@/components/ProductImage'
import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/button'
import { categories, getFeaturedProducts } from '@/data/products'
import { cn } from '@/lib/utils'

const categoryParamMap: Record<string, string> = {
  amber: 'كهرمان',
  yusr: 'يسر',
  mastika: 'مستكة',
  stones: 'حجر طبيعي',
  wood: 'خشب',
  luxury: 'فاخر',
  gifts: 'هدايا',
  daily: 'يومي',
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
}

const giftFeatures = [
  {
    icon: Gift,
    title: 'علبة هدايا فاخرة',
    description: 'تغليف أنيق يليق بالمناسبة، جاهز للإهداء من لحظة الاستلام.',
  },
  {
    icon: MessageSquare,
    title: 'رسالة شخصية',
    description: 'أضف كلماتك الخاصة على بطاقة أنيقة تُرسل مع السبحة.',
  },
  {
    icon: Package,
    title: 'تغليف مميز',
    description: 'طبقات تغليف محكمة تحفظ القطعة وتمنح تجربة فتح لا تُنسى.',
  },
  {
    icon: FileHeart,
    title: 'بطاقة العناية',
    description: 'إرشادات العناية بالخامة لتبقى السبحة جميلة لسنوات.',
  },
]

export default function Home() {
  const featured = getFeaturedProducts()
  const heroProduct = featured[0]

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-ivory to-sand/30 dark:from-[#1F1915] dark:via-[#1A1512] dark:to-[#1A1512]" />
        <div className="absolute inset-0 opacity-[0.35] dark:opacity-20">
          <div className="absolute start-0 top-1/4 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute end-0 bottom-0 h-96 w-96 rounded-full bg-sand-dark/30 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <motion.div
            {...fadeUp}
            className="flex flex-col gap-6 text-right"
          >
            <p className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
              مِسباح
              <span className="ms-3 text-base font-medium tracking-widest text-brown/45 dark:text-beige-text/45 uppercase">
                Misbah
              </span>
            </p>

            <h1 className="font-display text-3xl font-semibold leading-[1.25] text-brown/90 dark:text-beige-text/90 sm:text-4xl lg:text-[2.75rem] text-balance">
              تفاصيل تحمل معنى
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-brown/70 dark:text-beige-text/70 sm:text-lg">
              اكتشف مجموعة مختارة من السبح المصممة للاستخدام اليومي، الاقتناء والهدايا، واختر ما يناسبك بمساعدة خبير السبحة.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link to="/products">استكشف المجموعة</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/expert">اسأل خبير السبحة</Link>
              </Button>
            </div>

            <p className="text-sm text-brown/55 dark:text-beige-text/55">
              خامات مختارة • تغليف فاخر • تجربة شراء سهلة
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold/15 via-transparent to-sand-dark/20 blur-2xl" />
            {heroProduct && (
              <ProductImage
                colors={heroProduct.images}
                name={heroProduct.name}
                beadCount={heroProduct.beadCount}
                className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none shadow-card ring-1 ring-sand/60 dark:ring-[#3A3028]"
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-3 text-right sm:mb-14"
        >
          <h2 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
            تصفّح حسب التصنيف
          </h2>
          <p className="max-w-2xl text-brown/65 dark:text-beige-text/65">
            من الكهرمان النادر إلى سبح الاستخدام اليومي — اكتشف مجموعاتنا المصنّفة
            بعناية لتجد ما يناسب ذوقك ومناسبتك.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                to={`/products?category=${encodeURIComponent(categoryParamMap[category.id] ?? category.id)}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-hover dark:bg-[#1F1915] dark:border-[#3A3028]"
              >
                <div
                  className="relative aspect-[5/4] overflow-hidden"
                  style={{
                    background: `linear-gradient(145deg, hsl(${category.imageHue} 45% 88%) 0%, hsl(${category.imageHue} 35% 72%) 55%, hsl(${category.imageHue} 30% 58%) 100%)`,
                  }}
                >
                  <div className="absolute inset-0 opacity-30">
                    <svg viewBox="0 0 120 120" className="h-full w-full p-6">
                      {Array.from({ length: 5 }, (_, i) => (
                        <circle
                          key={i}
                          cx={60 + Math.sin(i * 1.2) * 12}
                          cy={24 + i * 18}
                          r={7 + (i % 2)}
                          fill={`hsl(${category.imageHue} 40% ${42 + i * 4}%)`}
                          opacity={0.85}
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5 text-right">
                  <div className="flex items-center justify-between gap-2">
                    <ArrowLeft className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:-translate-x-1" />
                    <h3 className="font-display text-base font-semibold text-brown-deep dark:text-beige-text">
                      {category.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-brown/60 dark:text-beige-text/60">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-cream/60 dark:bg-[#1F1915]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex flex-col gap-3 text-right sm:mb-14"
          >
            <h2 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
              اختيارات مِسباح
            </h2>
            <p className="text-brown/65 dark:text-beige-text/65">
              قطع مختارة بعناية من فريقنا — الأكثر طلباً والأجمل في التفاصيل.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/products">عرض جميع السبح</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Expert Promo */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn(
            'relative overflow-hidden rounded-3xl border-2 border-gold/35 bg-gradient-to-br from-cream via-ivory to-sand/40 p-8 sm:p-12 lg:p-16',
            'dark:from-[#1F1915] dark:via-[#1A1512] dark:to-[#241E19] dark:border-gold/25'
          )}
        >
          <div className="absolute -start-16 -top-16 h-48 w-48 rounded-full bg-muted-green/10 blur-3xl" />
          <div className="absolute -end-10 -bottom-10 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />

          <div className="relative flex flex-col gap-6 text-right lg:max-w-2xl lg:ms-auto">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-muted-green/10 px-4 py-1.5 text-xs font-medium text-muted-green dark:text-muted-green-light">
              <Sparkles className="h-3.5 w-3.5" />
              خبير السبحة
            </span>
            <h2 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl text-balance">
              محتار أي سبحة تناسبك؟
            </h2>
            <p className="text-base leading-relaxed text-brown/70 dark:text-beige-text/70 sm:text-lg">
              اطرح سؤالك بلغة طبيعية — عن الخامة، المقاس، الهدية، أو العناية — ودع
              خبير مِسباح يرشّح لك ما يناسب ذوقك وميزانيتك وطريقة استخدامك.
            </p>
            <div className="pt-2">
              <Button asChild size="lg" variant="gold">
                <Link to="/expert">ابدأ مع الخبير</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Gift Section */}
      <section className="border-y border-sand/60 bg-white dark:bg-[#1A1512] dark:border-[#3A3028]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col gap-3 text-right"
          >
            <h2 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
              هدية تحمل قيمة
            </h2>
            <p className="max-w-2xl text-brown/65 dark:text-beige-text/65">
              السبحة هدية عريقة في ثقافتنا. نمنحك تجربة إهداء متكاملة — من التغليف
              إلى الرسالة الشخصية — لتصل هديتك كما تستحق.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {giftFeatures.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex flex-col gap-4 rounded-2xl border border-sand/70 bg-ivory p-6 text-right dark:bg-[#1F1915] dark:border-[#3A3028]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-brown dark:text-gold-soft">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-brown/65 dark:text-beige-text/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild variant="secondary">
              <Link to="/products?category=هدايا">تصفّح هدايا مِسباح</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-medium tracking-wide text-gold dark:text-gold-soft">
            قصة مِسباح
          </p>
          <h2 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text sm:text-3xl text-balance">
            السبحة أكثر من منتج — هي رفيق يومي وذكرى تُهدى
          </h2>
          <p className="mt-6 text-base leading-[1.9] text-brown/70 dark:text-beige-text/70 sm:text-lg">
            نؤمن في مِسباح أن كل سبحة تحمل قصة: خامة تُختار، حبة تُصقل، ويد تُمسكها
            في لحظات الذكر والطمأنينة. لذلك لا نبيع قطعاً فقط — نقدّم تجربة اختيار
            واعٍ، بخامات موثوقة وتفاصيل تليق بقيمة السبحة في حياتنا.
          </p>
          <div className="mt-8">
            <Button asChild variant="ghost">
              <Link to="/about">تعرّف على مِسباح</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
