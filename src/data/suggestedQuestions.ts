import { normalizeArabic } from '../utils/ruleMatcher'

export const suggestedQuestionGroups = {
  welcome: [
    'وش أفضل سبحة للاستخدام اليومي؟',
    'كيف أعرف الخامة المناسبة لي؟',
    'وش أفضل سبحة كهدية؟',
    'ما الفرق بين الكهرمان والمستكة؟',
    'كيف أحافظ على السبحة؟',
    'عندكم سبحة أقل من 300 ريال؟',
  ],
  materials: [
    'وش الفرق بين الكهرمان والمستكة؟',
    'وش مميزات سبحة الكهرمان؟',
    'وش مميزات سبحة المستكة؟',
    'وش مميزات سبحة اليسر؟',
    'كيف أعرف الكهرمان الأصلي؟',
    'هل الخامة الطبيعية أفضل من الصناعية؟',
  ],
  amber: [
    'كيف أعرف الكهرمان الأصلي؟',
    'هل الكهرمان مناسب للاستخدام اليومي؟',
    'كيف أحافظ على سبحة الكهرمان؟',
    'وش الفرق بين الكهرمان والمستكة؟',
    'وش مميزات سبحة الكهرمان؟',
    'وش أغلى خامة في المتجر؟',
  ],
  gifts: [
    'وش أفضل سبحة هدية للوالد؟',
    'هل يوجد تغليف هدايا؟',
    'وش الخامة المناسبة لشخص كبير في السن؟',
    'هل يمكن إضافة رسالة مع الهدية؟',
    'كيف أختار سبحة هدية بدون معرفة ذوق الشخص؟',
    'وش أفضل سبحة كهدية؟',
  ],
  price: [
    'وش أفضل خيار أقل من 200 ريال؟',
    'هل يوجد خيار فاخر بسعر متوسط؟',
    'كيف أختار سبحة حسب ميزانيتي؟',
    'هل السعر يختلف حسب الخامة؟',
    'عندكم سبحة أقل من 150 ريال؟',
    'عندكم سبحة أقل من 300 ريال؟',
  ],
  daily: [
    'وش أفضل سبحة للاستخدام اليومي؟',
    'وش أفضل خامة للاستخدام اليومي؟',
    'كيف أختار سبحة مريحة لليد؟',
    'هل الحبات الصغيرة مناسبة للاستخدام اليومي؟',
    'هل سبحة اليسر مناسبة للاستخدام اليومي؟',
    'وش أفضل سبحة أحملها معي في السفر؟',
  ],
  care: [
    'كيف أنظف السبحة؟',
    'كيف أحافظ على سبحة الكهرمان؟',
    'كيف أحافظ على سبحة اليسر؟',
    'هل أقدر أغسل السبحة بالماء؟',
    'كيف أخزن السبحة بشكل صحيح؟',
    'ماذا أفعل إذا انقطع خيط السبحة؟',
  ],
  productDetails: [
    'هل هذه السبحة مناسبة للاستخدام اليومي؟',
    'هل وزنها خفيف؟',
    'كيف أحافظ على هذه الخامة؟',
    'هل تصلح كهدية؟',
    'ما الفرق بينها وبين المستكة؟',
    'هل يوجد خيار أقل سعرا؟',
  ],
  orders: [
    'كم مدة تجهيز الطلب؟',
    'كم مدة الشحن داخل السعودية؟',
    'هل يوجد شحن لجميع مدن السعودية؟',
    'هل أقدر أعدل الطلب بعد تأكيده؟',
    'هل أقدر أستبدل أو أرجع السبحة؟',
    'كيف أتابع حالة طلبي؟',
  ],
  sizes: [
    'وش الفرق بين سبحة 33 و99 حبة؟',
    'كيف أختار حجم الحبات المناسب؟',
    'هل الحبات الكبيرة مريحة للاستخدام؟',
    'كيف أعرف طول السبحة المناسب؟',
    'هل حجم الحبات يؤثر على وزن السبحة؟',
    'هل الأفضل سبحة خفيفة أو ثقيلة؟',
  ],
  noMatch: [
    'كيف أختار السبحة المناسبة لي؟',
    'وش أفضل سبحة للاستخدام اليومي؟',
    'وش أفضل سبحة كهدية؟',
    'وش الفرق بين الكهرمان والمستكة؟',
    'كيف أنظف السبحة؟',
    'عندكم سبحة أقل من 300 ريال؟',
  ],
} as const

export type SuggestionContext = {
  category?: string | null
  lastMatchedRule?: { id: number; questionAr: string; category: string; keywords: string[] } | null
  selectedProduct?: { material: string; name: string } | null
  conversationHistory?: string[]
  shownSuggestions?: string[]
  noMatch?: boolean
}

type QuestionGroupKey = keyof typeof suggestedQuestionGroups

const MIN_SUGGESTIONS = 4
const MAX_SUGGESTIONS = 6

const CATEGORY_TO_GROUP: Record<string, QuestionGroupKey> = {
  الخامات: 'materials',
  الهدايا: 'gifts',
  العناية: 'care',
  'الطلب والشحن': 'orders',
  المقاسات: 'sizes',
  الأسعار: 'price',
  'اختيار السبحة': 'daily',
}

const RULE_KEYWORD_RULES: { group: QuestionGroupKey; patterns: string[] }[] = [
  { group: 'amber', patterns: ['كهرمان', 'عنبر'] },
  { group: 'gifts', patterns: ['هديه', 'هدية', 'اهداء', 'إهداء', 'تغليف', 'هديه'] },
  { group: 'price', patterns: ['سعر', 'ريال', 'ميزانيه', 'ميزانية', 'رخيص', 'غالي', 'تكلف'] },
  { group: 'daily', patterns: ['يومي', 'يوميه', 'سفر', 'استخدام يومي', 'حمل'] },
  { group: 'care', patterns: ['نظف', 'تنظيف', 'حافظ', 'عنايه', 'عناية', 'غسل', 'تخزين', 'خيط'] },
  { group: 'materials', patterns: ['مستكه', 'مستكة', 'يسر', 'خامه', 'خامة', 'صناعي', 'طبيعي'] },
  { group: 'sizes', patterns: ['مقاس', 'حبه', 'حبة', '33', '99', 'حجم', 'طول'] },
  { group: 'orders', patterns: ['طلب', 'شحن', 'توصيل', 'ارجاع', 'استبدال', 'تتبع'] },
]

const FILL_GROUP_ORDER: QuestionGroupKey[] = [
  'welcome',
  'materials',
  'daily',
  'gifts',
  'price',
  'care',
  'amber',
  'sizes',
  'orders',
]

function normalizeQuestion(q: string): string {
  return normalizeArabic(q)
}

function isQuestionUsed(question: string, usedSet: Set<string>): boolean {
  const nq = normalizeQuestion(question)
  for (const used of usedSet) {
    const nu = normalizeQuestion(used)
    if (nq === nu || nq.includes(nu) || nu.includes(nq)) {
      return true
    }
  }
  return false
}

function buildUsedSet(ctx: SuggestionContext, extra: string[] = []): Set<string> {
  const used = new Set<string>([
    ...(ctx.shownSuggestions ?? []),
    ...(ctx.conversationHistory ?? []),
    ...extra,
  ])
  return used
}

function adaptProductDetails(material: string): string[] {
  const norm = normalizeArabic(material)

  if (norm.includes('كهرمان') || norm.includes('عنبر')) {
    return [
      'هل هذه السبحة مناسبة للاستخدام اليومي؟',
      'هل وزنها خفيف؟',
      'كيف أحافظ على سبحة الكهرمان؟',
      'هل تصلح كهدية؟',
      'ما الفرق بينها وبين المستكة؟',
      'كيف أعرف الكهرمان الأصلي؟',
    ]
  }

  if (norm.includes('مستكه') || norm.includes('مسك')) {
    return [
      'هل هذه السبحة مناسبة للاستخدام اليومي؟',
      'هل وزنها خفيف؟',
      'وش مميزات سبحة المستكة؟',
      'هل تصلح كهدية؟',
      'ما الفرق بينها وبين الكهرمان؟',
      'هل يوجد خيار أقل سعرا؟',
    ]
  }

  if (norm.includes('يسر')) {
    return [
      'هل سبحة اليسر مناسبة للاستخدام اليومي؟',
      'هل وزنها خفيف؟',
      'كيف أحافظ على سبحة اليسر؟',
      'هل تصلح كهدية؟',
      'وش مميزات سبحة اليسر؟',
      'هل يوجد خيار أقل سعرا؟',
    ]
  }

  return [...suggestedQuestionGroups.productDetails]
}

function getGroupQuestions(group: QuestionGroupKey, ctx: SuggestionContext): string[] {
  if (group === 'productDetails' && ctx.selectedProduct?.material) {
    return adaptProductDetails(ctx.selectedProduct.material)
  }
  return [...suggestedQuestionGroups[group]]
}

function detectGroupFromRule(
  rule: NonNullable<SuggestionContext['lastMatchedRule']>
): QuestionGroupKey | null {
  const categoryGroup = rule.category ? CATEGORY_TO_GROUP[rule.category] : undefined
  if (categoryGroup) {
    return categoryGroup
  }

  const haystack = normalizeArabic(
    [rule.questionAr, ...rule.keywords, rule.category].filter(Boolean).join(' ')
  )

  for (const { group, patterns } of RULE_KEYWORD_RULES) {
    if (patterns.some((p) => haystack.includes(normalizeArabic(p)))) {
      return group
    }
  }

  return null
}

function resolveQuestionGroup(ctx: SuggestionContext): QuestionGroupKey {
  if (ctx.noMatch) {
    return 'noMatch'
  }

  if (ctx.selectedProduct) {
    return 'productDetails'
  }

  if (ctx.category) {
    const mapped = CATEGORY_TO_GROUP[ctx.category]
    if (mapped) {
      return mapped
    }
  }

  if (ctx.lastMatchedRule) {
    const fromRule = detectGroupFromRule(ctx.lastMatchedRule)
    if (fromRule) {
      return fromRule
    }
  }

  return 'welcome'
}

function pickUniqueQuestions(
  candidates: string[],
  usedSet: Set<string>,
  limit: number
): string[] {
  const picked: string[] = []
  const seen = new Set<string>()

  for (const question of candidates) {
    const nq = normalizeQuestion(question)
    if (seen.has(nq) || isQuestionUsed(question, usedSet)) {
      continue
    }
    picked.push(question)
    seen.add(nq)
    usedSet.add(question)
    if (picked.length >= limit) {
      break
    }
  }

  return picked
}

function fillQuestions(
  primary: string[],
  ctx: SuggestionContext,
  usedSet: Set<string>,
  limit: number
): string[] {
  const result = pickUniqueQuestions(primary, usedSet, limit)

  if (result.length >= MIN_SUGGESTIONS) {
    return result.slice(0, MAX_SUGGESTIONS)
  }

  const fillPools: string[] = []
  for (const groupKey of FILL_GROUP_ORDER) {
    fillPools.push(...getGroupQuestions(groupKey, ctx))
  }

  const filled = pickUniqueQuestions(fillPools, usedSet, limit)
  const merged = [...result, ...filled]

  return merged.slice(0, MAX_SUGGESTIONS)
}

export function getSuggestedQuestions(ctx: SuggestionContext): string[] {
  const group = resolveQuestionGroup(ctx)
  const primary = getGroupQuestions(group, ctx)
  const usedSet = buildUsedSet(ctx)

  const result = fillQuestions(primary, ctx, usedSet, MAX_SUGGESTIONS)

  return result.length >= MIN_SUGGESTIONS
    ? result.slice(0, MAX_SUGGESTIONS)
    : result
}

export function getMoreQuestions(ctx: SuggestionContext, current: string[]): string[] {
  const group = resolveQuestionGroup(ctx)
  const usedSet = buildUsedSet(ctx, current)

  const groupQuestions = getGroupQuestions(group, ctx)
  const allCandidates: string[] = [...groupQuestions]

  for (const groupKey of FILL_GROUP_ORDER) {
    if (groupKey === group) {
      continue
    }
    allCandidates.push(...getGroupQuestions(groupKey, ctx))
  }

  const result = pickUniqueQuestions(allCandidates, usedSet, MAX_SUGGESTIONS)

  return result.length >= MIN_SUGGESTIONS
    ? result.slice(0, MAX_SUGGESTIONS)
    : result
}
