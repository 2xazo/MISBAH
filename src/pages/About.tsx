import { Link } from 'react-router-dom'
import { Gem, Gift, Sparkles, MessageCircle, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

const values = [
  {
    icon: Gem,
    title: 'جودة أصيلة',
    description:
      'نختار خامات موثوقة — يسر، مستكة، كهرمان، وأكريليك فاخر — ونراجع كل سبحة قبل عرضها. الجودة عندنا ليست شعاراً، بل معيار.',
  },
  {
    icon: Sparkles,
    title: 'حرفية وتفاصيل',
    description:
      'من حجم الحبات إلى نوع الشرابة، نؤمن أن التفاصيل الصغيرة تصنع فرقاً كبيراً. كل سبحة في مِسباح تحمل بصمة عناية حقيقية.',
  },
  {
    icon: Gift,
    title: 'هدايا تحمل معنى',
    description:
      'السبحة هدية عاطفية وروحية. نوفر تغليفاً أنيقاً ورسائل شخصية، لأننا نعرف أن الهدية أحياناً أهم من المنتج نفسه.',
  },
  {
    icon: MessageCircle,
    title: 'إرشاد الخبير',
    description:
      'ستون سؤالاً وإجابة من خبير السبح يساعدك على الاختيار بثقة — من الخامة والمقاس إلى العناية والأسعار.',
  },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream dark:bg-[#1F1915]">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%235C4033' fill-opacity='1'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 font-display text-sm tracking-widest text-gold uppercase">
              مِسباح · Misbah
            </p>
            <h1 className="font-display text-4xl font-bold text-brown-deep dark:text-beige-text sm:text-5xl leading-tight">
              تفاصيل تحمل معنى
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brown/70 dark:text-beige-text/70">
              مِسباح متجر سعودي متخصص في السبح الفاخرة. نؤمن أن السبحة ليست مجرد إكسسوار،
              بل رفيق يومي يحمل ذكراً وذوقاً وقصة. منذ البداية، هدفنا واحد: تقديم سبح
              أصيلة بجودة عالية، مع إرشاد حقيقي يساعدك على الاختيار.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-sand bg-white p-8 sm:p-10 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
        >
          <h2 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text mb-6">
            قصتنا
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-brown/80 dark:text-beige-text/80">
            <p>
              بدأت فكرة مِسباح من شغف بعالم السبح وصعوبة إيجاد مصدر موثوق يجمع بين
              الجودة والإرشاد. لاحظنا أن كثيراً من الناس يريدون شراء سبحة لكنهم لا يعرفون
              الفرق بين الخامات، أو المقاس المناسب، أو ما يناسب الاستخدام اليومي مقابل
              الاقتناء.
            </p>
            <p>
              قررنا بناء تجربة مختلفة: متجر يعرض سبحاً مختارة بعناية، مع خبير افتراضي
              يجيب على ستين سؤالاً شائعاً — من «كيف أختار السبحة المناسبة؟» إلى «ما
              الفرق بين 33 و99 حبة؟». نريد أن تشعر بالثقة قبل أن تضغط «أضف للحقيبة».
            </p>
            <p>
              اسم «مِسباح» يعكس هويتنا: نور هادئ، تفاصيل دقيقة، ومعنى عميق في كل
              قطعة. سواء كنت تبحث عن سبحة يومية خفيفة، أو قطعة فاخرة للاقتناء، أو
              هدية تحمل رسالة — نحن هنا لنساعدك.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-cream/50 dark:bg-[#1F1915] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text">
              قيمنا
            </h2>
            <p className="mt-2 text-sm text-brown/60 dark:text-beige-text/60">
              ما يميز مِسباح عن غيره
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value, i) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-sand bg-white p-6 shadow-soft dark:bg-[#241E19] dark:border-[#3A3028]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10">
                  <value.icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown/70 dark:text-beige-text/70">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 text-center">
        <Heart className="mx-auto mb-4 h-8 w-8 text-gold" />
        <h2 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text">
          جاهز لاكتشاف سبحتك؟
        </h2>
        <p className="mt-3 text-sm text-brown/65 dark:text-beige-text/65">
          تصفّح مجموعتنا أو اسأل خبيرنا — نحن معك في كل خطوة.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link to="/products">تصفح المنتجات</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/expert">اسأل الخبير</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
