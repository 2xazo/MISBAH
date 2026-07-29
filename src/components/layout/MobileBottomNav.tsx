import { Link, useLocation } from 'react-router-dom'
import { Home, Grid3x3, Sparkles, Heart, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'

const items = [
  { to: '/', label: 'الرئيسية', icon: Home },
  { to: '/products', label: 'السبح', icon: Grid3x3 },
  { to: '/expert', label: 'الخبير', icon: Sparkles },
  { to: '/favorites', label: 'المفضلة', icon: Heart },
  { to: '/bag', label: 'الحقيبة', icon: ShoppingBag },
]

export function MobileBottomNav() {
  const location = useLocation()
  const { itemCount } = useCart()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-sand/60 bg-ivory/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] dark:bg-[#1A1512]/95 dark:border-[#3A3028] lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2">
        {items.map(({ to, label, icon: Icon }) => {
          const active =
            to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium transition-colors',
                active
                  ? 'text-brown-deep dark:text-gold-soft'
                  : 'text-brown/50 dark:text-beige-text/50'
              )}
            >
              <Icon className={cn('h-5 w-5', active && 'stroke-[2.2px]')} />
              {label}
              {to === '/bag' && itemCount > 0 && (
                <span className="absolute top-0 end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-muted-green px-1 text-[9px] text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
