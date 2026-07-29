import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react'
import { ProductCard } from '@/components/ProductCard'
import { ProductImage } from '@/components/ProductImage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { products, materials, colors } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { cn, formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

type ViewMode = 'grid' | 'list'
type PriceRange = '' | 'under-150' | '150-300' | '300-600' | 'over-600'
type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name'

const priceRangeOptions = [
  { value: '', label: 'جميع الأسعار' },
  { value: 'under-150', label: 'أقل من 150' },
  { value: '150-300', label: '150 – 300' },
  { value: '300-600', label: '300 – 600' },
  { value: 'over-600', label: 'أكثر من 600' },
] as const

const sortOptions = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'السعر تصاعدي' },
  { value: 'price-desc', label: 'السعر تنازلي' },
  { value: 'name', label: 'الاسم' },
] as const

const beadCountOptions = ['', '33', '99'] as const
const weightOptions = ['', 'خفيف', 'متوسط', 'ثقيل'] as const
const usageOptions = ['', 'يومي', 'هدية', 'اقتناء', 'مناسبات', 'خفيف', 'فاخر'] as const

function matchesPriceRange(price: number, range: PriceRange): boolean {
  if (!range) return true
  if (range === 'under-150') return price < 150
  if (range === '150-300') return price >= 150 && price <= 300
  if (range === '300-600') return price >= 300 && price <= 600
  if (range === 'over-600') return price > 600
  return true
}

function matchesCategory(product: Product, category: string): boolean {
  if (!category) return true

  if (category === 'فاخر') {
    return (
      product.style === 'فاخر' ||
      product.category.includes('فاخر') ||
      product.usage.includes('فاخر') ||
      product.badges?.some((b) => b.includes('فاخر')) === true
    )
  }

  if (category === 'هدايا') {
    return product.giftSuitable
  }

  if (category === 'يومي') {
    return product.usage.includes('يومي') || product.style === 'يومي' || product.category === 'يومي'
  }

  return product.category === category || product.material === category
}

function getCategoryLabel(category: string): string {
  if (!category) return 'جميع التصنيفات'
  return category
}

interface FiltersPanelProps {
  search: string
  onSearchChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
  material: string
  onMaterialChange: (value: string) => void
  priceRange: PriceRange
  onPriceRangeChange: (value: PriceRange) => void
  color: string
  onColorChange: (value: string) => void
  beadCount: string
  onBeadCountChange: (value: string) => void
  weight: string
  onWeightChange: (value: string) => void
  usage: string
  onUsageChange: (value: string) => void
  sort: SortOption
  onSortChange: (value: SortOption) => void
  onClear: () => void
  className?: string
}

function FiltersPanel({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  material,
  onMaterialChange,
  priceRange,
  onPriceRangeChange,
  color,
  onColorChange,
  beadCount,
  onBeadCountChange,
  weight,
  onWeightChange,
  usage,
  onUsageChange,
  sort,
  onSortChange,
  onClear,
  className,
}: FiltersPanelProps) {
  const categoryOptions = [
    '',
    'كهرمان',
    'يسر',
    'مستكة',
    'حجر طبيعي',
    'خشب',
    'فاخر',
    'هدايا',
    'يومي',
  ]

  return (
    <div className={cn('flex flex-col gap-6 text-right', className)}>
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onClear} className="text-brown/60 dark:text-beige-text/60">
          مسح الكل
        </Button>
        <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
          تصفية النتائج
        </h2>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">بحث</label>
        <Input
          placeholder="اسم السبحة، خامة، لون..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">التصنيف</label>
        <Select value={category || 'all'} onValueChange={(v) => onCategoryChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="جميع التصنيفات" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع التصنيفات</SelectItem>
            {categoryOptions.filter(Boolean).map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">الخامة</label>
        <Select value={material || 'all'} onValueChange={(v) => onMaterialChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="جميع الخامات" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الخامات</SelectItem>
            {materials.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">نطاق السعر</label>
        <Select
          value={priceRange || 'all'}
          onValueChange={(v) => onPriceRangeChange((v === 'all' ? '' : v) as PriceRange)}
        >
          <SelectTrigger>
            <SelectValue placeholder="جميع الأسعار" />
          </SelectTrigger>
          <SelectContent>
            {priceRangeOptions.map((opt) => (
              <SelectItem key={opt.value || 'all'} value={opt.value || 'all'}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">اللون</label>
        <Select value={color || 'all'} onValueChange={(v) => onColorChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="جميع الألوان" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الألوان</SelectItem>
            {colors.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">عدد الحبات</label>
        <Select value={beadCount || 'all'} onValueChange={(v) => onBeadCountChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="الكل" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">الكل</SelectItem>
            {beadCountOptions.filter(Boolean).map((b) => (
              <SelectItem key={b} value={b}>
                {b} حبة
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">الوزن</label>
        <Select value={weight || 'all'} onValueChange={(v) => onWeightChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="الكل" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">الكل</SelectItem>
            {weightOptions.filter(Boolean).map((w) => (
              <SelectItem key={w} value={w}>
                {w}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">الاستخدام</label>
        <Select value={usage || 'all'} onValueChange={(v) => onUsageChange(v === 'all' ? '' : v)}>
          <SelectTrigger>
            <SelectValue placeholder="الكل" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">الكل</SelectItem>
            {usageOptions.filter(Boolean).map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-brown-deep dark:text-beige-text">الترتيب</label>
        <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const urlQ = searchParams.get('q') ?? ''
  const urlCategory = searchParams.get('category') ?? ''
  const urlMaterial = searchParams.get('material') ?? ''

  const [search, setSearch] = useState(urlQ)
  const [category, setCategory] = useState(urlCategory)
  const [material, setMaterial] = useState(urlMaterial)
  const [priceRange, setPriceRange] = useState<PriceRange>('')
  const [color, setColor] = useState('')
  const [beadCount, setBeadCount] = useState('')
  const [weight, setWeight] = useState('')
  const [usage, setUsage] = useState('')
  const [sort, setSort] = useState<SortOption>('newest')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  useEffect(() => {
    setSearch(urlQ)
    setCategory(urlCategory)
    setMaterial(urlMaterial)
  }, [urlQ, urlCategory, urlMaterial])

  const syncUrlParams = (next: { q?: string; category?: string; material?: string }) => {
    const params = new URLSearchParams(searchParams)
    const entries: Record<string, string> = {
      q: next.q ?? search,
      category: next.category ?? category,
      material: next.material ?? material,
    }
    for (const [key, value] of Object.entries(entries)) {
      if (value) params.set(key, value)
      else params.delete(key)
    }
    setSearchParams(params, { replace: true })
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    syncUrlParams({ q: value })
  }

  const handleCategoryChange = (value: string) => {
    setCategory(value)
    syncUrlParams({ category: value })
  }

  const handleMaterialChange = (value: string) => {
    setMaterial(value)
    syncUrlParams({ material: value })
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('')
    setMaterial('')
    setPriceRange('')
    setColor('')
    setBeadCount('')
    setWeight('')
    setUsage('')
    setSort('newest')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const q = search.trim().toLowerCase()
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.color.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)

      const matchesCat = matchesCategory(product, category)
      const matchesMat =
        !material || product.material === material || product.category === material
      const matchesPrice = matchesPriceRange(product.price, priceRange)
      const matchesColor = !color || product.color === color
      const matchesBeads = !beadCount || product.beadCount === Number(beadCount)
      const matchesWeight = !weight || product.weight === weight
      const matchesUsage = !usage || product.usage.includes(usage)

      return (
        matchesSearch &&
        matchesCat &&
        matchesMat &&
        matchesPrice &&
        matchesColor &&
        matchesBeads &&
        matchesWeight &&
        matchesUsage
      )
    })

    result = [...result].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name, 'ar')
      return b.id - a.id
    })

    return result
  }, [search, category, material, priceRange, color, beadCount, weight, usage, sort])

  const activeFilterCount = [
    search,
    category,
    material,
    priceRange,
    color,
    beadCount,
    weight,
    usage,
  ].filter(Boolean).length

  const pageTitle = category
    ? getCategoryLabel(category)
    : material
      ? `سبح ${material}`
      : search
        ? `نتائج "${search}"`
        : 'جميع السبح'

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Page header */}
      <div className="mb-8 flex flex-col gap-4 text-right sm:mb-10">
        <div>
          <p className="text-sm text-brown/55 dark:text-beige-text/55">متجر مِسباح</p>
          <h1 className="font-display text-3xl font-bold text-brown-deep dark:text-beige-text sm:text-4xl">
            {pageTitle}
          </h1>
        </div>
        <p className="max-w-2xl text-brown/65 dark:text-beige-text/65">
          {filteredProducts.length > 0
            ? 'تصفّح مجموعتنا واختر السبحة التي تناسب ذوقك — مع إمكانية التصفية حسب الخامة والسعر والاستخدام.'
            : 'لم نجد نتائج مطابقة. جرّب تعديل الفلاتر أو تصفّح جميع السبح.'}
        </p>
      </div>

      <div className="flex gap-8 lg:gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-sand/80 bg-white p-6 shadow-soft dark:bg-[#1F1915] dark:border-[#3A3028]">
            <FiltersPanel
              search={search}
              onSearchChange={handleSearchChange}
              category={category}
              onCategoryChange={handleCategoryChange}
              material={material}
              onMaterialChange={handleMaterialChange}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              color={color}
              onColorChange={setColor}
              beadCount={beadCount}
              onBeadCountChange={setBeadCount}
              weight={weight}
              onWeightChange={setWeight}
              usage={usage}
              onUsageChange={setUsage}
              sort={sort}
              onSortChange={setSort}
              onClear={clearFilters}
            />
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('grid')}
                aria-label="عرض شبكي"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('list')}
                aria-label="عرض قائمة"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-brown/60 dark:text-beige-text/60">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'منتج' : 'منتجات'}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden gap-2"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                الفلاتر
                {activeFilterCount > 0 && (
                  <Badge className="bg-brown-deep text-ivory dark:bg-gold dark:text-charcoal">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="mb-6 flex flex-wrap gap-2 justify-end">
              {search && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  بحث: {search}
                </Badge>
              )}
              {category && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {category}
                </Badge>
              )}
              {material && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {material}
                </Badge>
              )}
              {priceRange && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {priceRangeOptions.find((p) => p.value === priceRange)?.label}
                </Badge>
              )}
              {color && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {color}
                </Badge>
              )}
              {beadCount && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {beadCount} حبة
                </Badge>
              )}
              {weight && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {weight}
                </Badge>
              )}
              {usage && (
                <Badge className="gap-1 border-sand bg-transparent dark:border-[#3A3028]">
                  {usage}
                </Badge>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-brown/50 hover:text-brown dark:text-beige-text/50 dark:hover:text-beige-text underline-offset-2 hover:underline cursor-pointer"
              >
                مسح الكل
              </button>
            </div>
          )}

          {/* Product grid */}
          {filteredProducts.length > 0 ? (
            <div
              className={cn(
                viewMode === 'grid'
                  ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'
                  : 'flex flex-col gap-4'
              )}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  view={viewMode}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-sand-dark/60 bg-cream/50 px-6 py-16 text-center dark:bg-[#1F1915] dark:border-[#3A3028]">
              <p className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
                لا توجد نتائج
              </p>
              <p className="max-w-md text-sm text-brown/60 dark:text-beige-text/60">
                جرّب توسيع معايير البحث أو تصفّح مجموعتنا الكاملة.
              </p>
              <Button onClick={clearFilters}>عرض جميع السبح</Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 start-0 flex w-[min(100%,22rem)] flex-col bg-ivory shadow-card dark:bg-[#1F1915]">
            <div className="flex items-center justify-between border-b border-sand/60 p-4 dark:border-[#3A3028]">
              <Button variant="ghost" size="icon" onClick={() => setFiltersOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
              <h2 className="font-display text-lg font-semibold text-brown-deep dark:text-beige-text">
                الفلاتر
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FiltersPanel
                search={search}
                onSearchChange={handleSearchChange}
                category={category}
                onCategoryChange={handleCategoryChange}
                material={material}
                onMaterialChange={handleMaterialChange}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                color={color}
                onColorChange={setColor}
                beadCount={beadCount}
                onBeadCountChange={setBeadCount}
                weight={weight}
                onWeightChange={setWeight}
                usage={usage}
                onUsageChange={setUsage}
                sort={sort}
                onSortChange={setSort}
                onClear={clearFilters}
              />
            </div>
            <div className="border-t border-sand/60 p-4 dark:border-[#3A3028]">
              <Button className="w-full" onClick={() => setFiltersOpen(false)}>
                عرض {filteredProducts.length} منتج
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Quick view dialog */}
      <Dialog open={!!quickViewProduct} onOpenChange={(open) => !open && setQuickViewProduct(null)}>
        <DialogContent className="max-w-md sm:max-w-lg">
          {quickViewProduct && (
            <>
              <DialogHeader>
                <DialogTitle>{quickViewProduct.name}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col gap-5">
                <ProductImage
                  colors={quickViewProduct.images}
                  name={quickViewProduct.name}
                  beadCount={quickViewProduct.beadCount}
                  className="aspect-[4/3] w-full"
                />

                <div className="flex flex-wrap gap-1.5 justify-end">
                  {quickViewProduct.badges?.map((b) => (
                    <Badge key={b} className="bg-gold/10 border-gold/20 text-brown dark:text-gold-soft">
                      {b}
                    </Badge>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-brown/70 dark:text-beige-text/70 text-right">
                  {quickViewProduct.description}
                </p>

                <div className="flex flex-wrap gap-3 text-sm text-brown/60 dark:text-beige-text/60 justify-end">
                  <span>{quickViewProduct.material}</span>
                  <span>·</span>
                  <span>{quickViewProduct.beadCount} حبة</span>
                  <span>·</span>
                  <span>{quickViewProduct.weight}</span>
                  <span>·</span>
                  <span>{quickViewProduct.color}</span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-sand/60 pt-4 dark:border-[#3A3028]">
                  <span className="text-xl font-semibold text-brown-deep dark:text-gold-soft">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link to={`/products/${quickViewProduct.id}`}>
                        <ExternalLink className="h-4 w-4" />
                        التفاصيل
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        addItem(quickViewProduct.id)
                        setQuickViewProduct(null)
                        navigate('/bag')
                      }}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      أضف للحقيبة
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
