import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTheme } from '@/context/ThemeContext'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { cn } from '@/lib/utils'

const navLinks = [
  { to: '/', label: 'الرئيسية' },
  { to: '/products', label: 'جميع السبح' },
  { to: '/products?category=فاخر', label: 'السبح الفاخرة' },
  { to: '/products?category=هدايا', label: 'الهدايا' },
  { to: '/products?filter=material', label: 'حسب الخامة' },
  { to: '/expert', label: 'خبير السبحة' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { theme, toggleTheme } = useTheme()
  const { itemCount } = useCart()
  const { productIds } = useFavorites()
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
      setMobileOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-sand/60 bg-ivory/90 backdrop-blur-md dark:bg-[#1A1512]/90 dark:border-[#3A3028]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="القائمة"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Link to="/" className="shrink-0">
            <Logo size="sm" />
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to + link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative px-3 py-2 text-sm font-medium text-brown/70 transition-colors hover:text-brown-deep dark:text-beige-text/70 dark:hover:text-beige-text',
                  isActive && 'text-brown-deep dark:text-gold-soft'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => setSearchOpen((v) => !v)} aria-label="بحث">
            <Search className="h-5 w-5" />
          </Button>
          <Link to="/favorites">
            <Button variant="ghost" size="icon" className="relative" aria-label="المفضلة">
              <Heart className="h-5 w-5" />
              {productIds.length > 0 && (
                <span className="absolute top-1 end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brown-deep px-1 text-[10px] text-ivory dark:bg-gold dark:text-charcoal">
                  {productIds.length}
                </span>
              )}
            </Button>
          </Link>
          <Link to="/bag">
            <Button variant="ghost" size="icon" className="relative" aria-label="حقيبة التسوق">
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-muted-green px-1 text-[10px] text-white">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="تبديل المظهر">
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          <Link to="/expert" className="hidden sm:block ms-1">
            <Button size="sm" variant="gold" className="gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              الخبير
            </Button>
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-sand/60 bg-ivory px-4 py-3 dark:bg-[#1A1512] dark:border-[#3A3028]">
          <form onSubmit={handleSearch} className="mx-auto flex max-w-xl gap-2">
            <Input
              autoFocus
              placeholder="ابحث عن سبحة، خامة، لون..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit">بحث</Button>
          </form>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 start-0 w-[min(100%,20rem)] bg-ivory p-6 shadow-card dark:bg-[#1F1915] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <Logo size="sm" />
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to + link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-brown-deep hover:bg-cream dark:text-beige-text dark:hover:bg-[#2A221C]"
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/questions"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-brown-deep hover:bg-cream dark:text-beige-text dark:hover:bg-[#2A221C]"
              >
                مكتبة الأسئلة
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-brown-deep hover:bg-cream dark:text-beige-text dark:hover:bg-[#2A221C]"
              >
                عن مِسباح
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-brown-deep hover:bg-cream dark:text-beige-text dark:hover:bg-[#2A221C]"
              >
                تواصل معنا
              </NavLink>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
