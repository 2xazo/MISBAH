import { Link } from 'react-router-dom'
import { Heart, Eye, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Product } from '@/types'
import { ProductImage } from '@/components/ProductImage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, cn } from '@/lib/utils'
import { useFavorites } from '@/context/FavoritesContext'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
  view?: 'grid' | 'list'
  onQuickView?: (product: Product) => void
}

export function ProductCard({ product, view = 'grid', onQuickView }: ProductCardProps) {
  const { isProductFavorite, toggleProduct } = useFavorites()
  const { addItem } = useCart()
  const fav = isProductFavorite(product.id)

  if (view === 'list') {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 rounded-2xl border border-sand bg-white p-4 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]"
      >
        <Link to={`/products/${product.id}`} className="shrink-0">
          <ProductImage
            colors={product.images}
            name={product.name}
            beadCount={product.beadCount}
            className="h-28 w-28 sm:h-36 sm:w-36"
          />
        </Link>
        <div className="flex flex-1 flex-col gap-2 min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {product.badges?.map((b) => (
              <Badge key={b} className="bg-gold/10 border-gold/20 text-brown dark:text-gold-soft">
                {b}
              </Badge>
            ))}
          </div>
          <Link to={`/products/${product.id}`} className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text hover:text-brown transition-colors truncate">
            {product.name}
          </Link>
          <p className="text-sm text-brown/60 dark:text-beige-text/60">
            {product.material} · {product.beadCount} حبة · {product.weight}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 flex-wrap">
            <span className="text-lg font-semibold text-brown-deep dark:text-gold-soft">
              {formatPrice(product.price)}
            </span>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" onClick={() => toggleProduct(product.id)} aria-label="مفضلة">
                <Heart className={cn('h-4 w-4', fav && 'fill-red-500 text-red-500')} />
              </Button>
              <Button size="sm" onClick={() => addItem(product.id)}>
                <ShoppingBag className="h-4 w-4" />
                أضف
              </Button>
            </div>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand/80 bg-white shadow-soft transition-shadow duration-300 hover:shadow-hover dark:bg-[#1F1915] dark:border-[#3A3028]"
    >
      <div className="relative">
        <Link to={`/products/${product.id}`}>
          <ProductImage
            colors={product.images}
            name={product.name}
            beadCount={product.beadCount}
            className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
        <div className="absolute start-3 top-3 flex flex-col gap-1.5">
          {product.badges?.slice(0, 2).map((b) => (
            <Badge key={b} className="bg-white/90 backdrop-blur-sm border-sand/50 text-brown shadow-soft dark:bg-[#1F1915]/80 dark:text-gold-soft">
              {b}
            </Badge>
          ))}
        </div>
        <button
          type="button"
          onClick={() => toggleProduct(product.id)}
          className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur-sm transition-colors hover:bg-white dark:bg-[#1F1915]/90 cursor-pointer"
          aria-label="إضافة للمفضلة"
        >
          <Heart className={cn('h-4 w-4', fav ? 'fill-red-500 text-red-500' : 'text-brown')} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 max-sm:opacity-100 max-sm:translate-y-0">
          {onQuickView && (
            <Button size="sm" variant="secondary" className="flex-1 bg-white/95 dark:bg-[#1F1915]/95" onClick={() => onQuickView(product)}>
              <Eye className="h-3.5 w-3.5" />
              عرضة سريعة
            </Button>
          )}
          <Button size="sm" className="flex-1" onClick={() => addItem(product.id)}>
            <ShoppingBag className="h-3.5 w-3.5" />
            أضف
          </Button>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Link
          to={`/products/${product.id}`}
          className="font-display text-base font-semibold text-brown-deep dark:text-beige-text hover:text-brown transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        <p className="text-xs text-brown/55 dark:text-beige-text/55">
          {product.material} · {product.beadCount} حبة
        </p>
        <p className="mt-auto pt-2 text-base font-semibold text-brown-deep dark:text-gold-soft">
          {formatPrice(product.price)}
        </p>
      </div>
    </motion.article>
  )
}
