import type { Product } from '../types'
import { products } from '../data/products'

export function recommendForDaily(): Product[] {
  return products.filter(
    (p) => p.usage.includes('يومي') && (p.weight === 'خفيف' || p.weight === 'متوسط')
  )
}

export function recommendForGift(): Product[] {
  return products.filter((p) => p.giftSuitable)
}

export function recommendUnderPrice(max: number): Product[] {
  return products.filter((p) => p.price <= max).sort((a, b) => a.price - b.price)
}

export function recommendLuxuryGift(): Product[] {
  return products.filter((p) => p.giftSuitable && p.style === 'فاخر')
}

export function recommendForElderly(): Product[] {
  return products.filter((p) => p.beadSize !== 'صغير' && p.weight !== 'ثقيل')
}

export function recommendForTravel(): Product[] {
  return products.filter(
    (p) => p.usage.includes('سفر') || (p.weight === 'خفيف' && p.beadCount === 33)
  )
}

export function recommendByMaterial(material: string): Product[] {
  return products.filter((p) => p.material.includes(material) || material.includes(p.material))
}

export function getRecommendedProducts(ruleProductIds?: number[], fallbackFilter?: () => Product[]): Product[] {
  if (ruleProductIds && ruleProductIds.length > 0) {
    return ruleProductIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => !!p)
  }
  if (fallbackFilter) return fallbackFilter().slice(0, 3)
  return products.filter((p) => p.featured).slice(0, 3)
}

export function inferRecommendationsFromQuery(query: string): Product[] {
  const q = query.toLowerCase()
  if (q.includes('يومي') || q.includes('استخدام يومي')) return recommendForDaily().slice(0, 3)
  if (q.includes('سفر')) return recommendForTravel().slice(0, 3)
  if (q.includes('هدية') || q.includes('اهدي') || q.includes('هدية')) return recommendForGift().slice(0, 3)
  if (q.includes('كبير') || q.includes('والد') || q.includes('سن')) return recommendForElderly().slice(0, 3)
  if (q.includes('فاخر')) return recommendLuxuryGift().slice(0, 3)
  if (q.includes('150')) return recommendUnderPrice(150).slice(0, 3)
  if (q.includes('200')) return recommendUnderPrice(200).slice(0, 3)
  if (q.includes('300')) return recommendUnderPrice(300).slice(0, 3)
  if (q.includes('كهرمان')) return recommendByMaterial('كهرمان').slice(0, 3)
  if (q.includes('مستكة')) return recommendByMaterial('مستكة').slice(0, 3)
  if (q.includes('يسر')) return recommendByMaterial('يسر').slice(0, 3)
  return []
}
