import { Link } from 'react-router-dom'
import { Logo } from '@/components/Logo'

export function Footer() {
  return (
    <footer className="border-t border-sand/60 bg-cream/50 dark:bg-[#15110E] dark:border-[#3A3028]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-brown/70 dark:text-beige-text/70 max-w-xs">
              متجر سعودي متخصص في السبح المختارة، يجمع بين جودة الخامات، جمال التفاصيل وتجربة شراء تساعدك على اختيار السبحة المناسبة.
            </p>
            <p className="text-xs text-gold font-medium tracking-wide">تفاصيل تحمل معنى</p>
          </div>

          <div>
            <h3 className="mb-4 font-display font-semibold text-brown-deep dark:text-beige-text">تسوق</h3>
            <ul className="space-y-2 text-sm text-brown/70 dark:text-beige-text/70">
              <li><Link to="/products" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">جميع السبح</Link></li>
              <li><Link to="/products?category=فاخر" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">السبح الفاخرة</Link></li>
              <li><Link to="/products?category=هدايا" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">الهدايا</Link></li>
              <li><Link to="/products?filter=material" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">حسب الخامة</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display font-semibold text-brown-deep dark:text-beige-text">خبير السبحة</h3>
            <ul className="space-y-2 text-sm text-brown/70 dark:text-beige-text/70">
              <li><Link to="/expert" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">اسأل الخبير</Link></li>
              <li><Link to="/questions" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">مكتبة الأسئلة</Link></li>
              <li><Link to="/about" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">عن مِسباح</Link></li>
              <li><Link to="/contact" className="hover:text-brown-deep dark:hover:text-gold-soft transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display font-semibold text-brown-deep dark:text-beige-text">خدمة العملاء</h3>
            <ul className="space-y-2 text-sm text-brown/70 dark:text-beige-text/70">
              <li>الشحن لجميع مدن السعودية</li>
              <li>تغليف فاخر للهدايا</li>
              <li>استشارات اختيار مجانية</li>
              <li>دعم عبر واتساب</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-sand/60 pt-6 dark:border-[#3A3028]">
          <p className="text-xs text-brown/50 dark:text-beige-text/50">
            © {new Date().getFullYear()} مِسباح | Misbah. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-brown/40 dark:text-beige-text/40">نموذج تجريبي — بدون دفع حقيقي</p>
        </div>
      </div>
    </footer>
  )
}
