import { Link } from 'react-router-dom'
import { Home, ShoppingBag, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md text-center"
      >
        {/* Decorative number */}
        <div className="relative mx-auto mb-8">
          <span className="font-display text-[8rem] font-bold leading-none text-sand/80 dark:text-[#3A3028] select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-16 w-16 rounded-full bg-gold/10 flex items-center justify-center">
              <Search className="h-7 w-7 text-gold" />
            </div>
          </div>
        </div>

        <h1 className="font-display text-2xl font-bold text-brown-deep dark:text-beige-text sm:text-3xl">
          الصفحة غير موجودة
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-brown/65 dark:text-beige-text/65">
          يبدو أن الرابط الذي اتبعته غير صحيح، أو أن الصفحة نُقلت. لا تقلق —
          يمكنك العودة للرئيسية أو تصفّح مجموعتنا.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link to="/">
              <Home className="h-4 w-4" />
              العودة للرئيسية
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/products">
              <ShoppingBag className="h-4 w-4" />
              تصفح المنتجات
            </Link>
          </Button>
        </div>

        <p className="mt-10 text-xs text-brown/40 dark:text-beige-text/40">
          مِسباح · تفاصيل تحمل معنى
        </p>
      </motion.div>
    </div>
  )
}
