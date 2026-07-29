/**
 * Arabic text normalization and rule-based question matching for خبير السبحة
 */

import { expertRules } from '../data/expertRules'
import type { ExpertRule } from '../types'

export type ConfidenceLabel = 'تطابق قوي' | 'تطابق جيد' | 'تطابق تقريبي'

export interface MatchResult {
  rule: ExpertRule | null
  score: number
  confidence: ConfidenceLabel | null
  closestQuestions: { id: number; questionAr: string; score: number }[]
}

const DIACRITICS_RE = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g

export function normalizeArabic(text: string): string {
  return text
    .trim()
    .replace(DIACRITICS_RE, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[؟!؟?!.،,;؛:"""'']/g, ' ')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function scoreRule(
  normalizedQuery: string,
  rule: ExpertRule,
  category?: string | null,
  productMaterial?: string | null
): number {
  let score = 0
  const normalizedQuestion = normalizeArabic(rule.questionAr)

  if (normalizedQuery === normalizedQuestion) {
    return 100
  }

  if (normalizedQuestion.includes(normalizedQuery) || normalizedQuery.includes(normalizedQuestion)) {
    score += 40
  }

  for (const phrase of rule.importantPhrases) {
    const np = normalizeArabic(phrase)
    if (np && normalizedQuery.includes(np)) {
      score += 25
    }
  }

  for (const kw of rule.keywords) {
    const nk = normalizeArabic(kw)
    if (nk && normalizedQuery.includes(nk)) {
      score += 12
    }
  }

  for (const syn of rule.synonyms) {
    const ns = normalizeArabic(syn)
    if (ns && normalizedQuery.includes(ns)) {
      score += 8
    }
  }

  // Secondary keywords: shorter tokens from answer/keywords overlap
  const queryTokens = normalizedQuery.split(' ').filter((t) => t.length >= 3)
  const questionTokens = new Set(normalizedQuestion.split(' ').filter((t) => t.length >= 3))
  for (const token of queryTokens) {
    if (questionTokens.has(token)) {
      score += 6
    }
  }

  if (category && category !== 'الكل' && rule.category === category) {
    score += 12
  }

  if (productMaterial) {
    const nm = normalizeArabic(productMaterial)
    if (
      normalizedQuery.includes(nm) ||
      rule.keywords.some((k) => normalizeArabic(k).includes(nm)) ||
      normalizeArabic(rule.questionAr).includes(nm)
    ) {
      score += 15
    }
  }

  return score
}

function confidenceFromScore(score: number): ConfidenceLabel | null {
  if (score >= 70) return 'تطابق قوي'
  if (score >= 40) return 'تطابق جيد'
  if (score >= 25) return 'تطابق تقريبي'
  return null
}

const MIN_CONFIDENCE_SCORE = 25

export function matchQuestion(
  query: string,
  options?: {
    category?: string | null
    productMaterial?: string | null
  }
): MatchResult {
  const normalizedQuery = normalizeArabic(query)

  if (!normalizedQuery || normalizedQuery.length < 2) {
    return {
      rule: null,
      score: 0,
      confidence: null,
      closestQuestions: expertRules.slice(0, 3).map((r) => ({
        id: r.id,
        questionAr: r.questionAr,
        score: 0,
      })),
    }
  }

  const scored = expertRules.map((rule) => ({
    rule,
    score: scoreRule(normalizedQuery, rule, options?.category, options?.productMaterial),
  }))

  scored.sort((a, b) => b.score - a.score)

  const best = scored[0]
  const confidence = confidenceFromScore(best.score)

  const closestQuestions = scored.slice(0, 3).map((s) => ({
    id: s.rule.id,
    questionAr: s.rule.questionAr,
    score: s.score,
  }))

  if (!confidence || best.score < MIN_CONFIDENCE_SCORE) {
    return {
      rule: null,
      score: best.score,
      confidence: null,
      closestQuestions,
    }
  }

  return {
    rule: best.rule,
    score: best.score,
    confidence,
    closestQuestions,
  }
}
