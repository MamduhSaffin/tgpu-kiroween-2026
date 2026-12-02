/**
 * TGPU GCC Match – Rule-Based Matching Engine
 *
 * This is a transparent, weighted rule engine. It is NOT a trained machine-learning
 * model. Scores are deterministic and fully explainable. Each factor is documented.
 *
 * Scoring breakdown (total 100 pts):
 *   Sector compatibility  – 30 pts
 *   Product fit           – 20 pts
 *   Market overlap        – 15 pts
 *   Partnership alignment – 10 pts
 *   Export readiness      – 15 pts
 *   Certification fit     – 10 pts
 */

import type { Company, Sector, Country } from '../data/companies'

export interface ScoreFactor {
  label: string
  score: number
  maxScore: number
  explanation: string
}

export interface MatchResult {
  company: Company
  totalScore: number
  grade: 'Excellent' | 'Strong' | 'Good' | 'Fair'
  factors: ScoreFactor[]
  summary: string
  mismatches: string[]
  marketRelevance: string
  commercialOpportunity: string
  recommendedNextAction: string
  /** Specific note when the candidate's country is in the source's target markets. */
  marketEntryInsight: string | null
  /** Warning when score ≥ 40 but fewer than 2 factors score above 50 % of their max. */
  riskFlag: string | null
  /** Recommended partnership type when score ≥ 60 and both parties share a type. */
  partnershipRecommendation: string | null
}

function listed<T extends string>(values: T[] | undefined): T[] {
  return Array.isArray(values)
    ? values.filter(value => typeof value === 'string' && value.trim().length > 0)
    : []
}

function labelKey(value: string): string {
  return value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ')
}

function sharedLabels(first: string[], second: string[]): string[] {
  const keys = new Set(listed(first).map(labelKey))
  return [...new Map(listed(second).map(value => [labelKey(value), value.trim()])).entries()]
    .filter(([key]) => keys.has(key))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, label]) => label)
}

const ROLES = new Set(['exporter', 'distributor', 'buyer', 'both'])

function marketPair(a: Company, b: Company) {
  if (a.role === 'exporter' || (a.role === 'both' && b.role !== 'exporter' && (b.role !== 'both' || a.id < b.id))) return { supplier: a, recipient: b }
  return { supplier: b, recipient: a }
}

// ── Sector compatibility matrix ──────────────────────────────────────────────
const SECTOR_AFFINITY: Partial<Record<Sector, Sector[]>> = {
  'Food & Beverage': ['Palm Oil & Oleochemicals', 'Halal Cosmetics'],
  'Palm Oil & Oleochemicals': ['Food & Beverage', 'Halal Cosmetics', 'Chemicals', 'Rubber & Plastics'],
  'Halal Cosmetics': ['Food & Beverage', 'Palm Oil & Oleochemicals'],
  'Medical Devices': ['Rubber & Plastics', 'Chemicals'],
  'Electronics & Electrical': ['Machinery & Equipment'],
  'Rubber & Plastics': ['Medical Devices', 'Machinery & Equipment', 'Palm Oil & Oleochemicals'],
  'Machinery & Equipment': ['Electronics & Electrical', 'Rubber & Plastics'],
  'Timber & Furniture': [],
  'Textiles & Apparel': ['Halal Cosmetics'],
  'Chemicals': ['Palm Oil & Oleochemicals', 'Rubber & Plastics', 'Medical Devices'],
}

function scoreSector(a: Company, b: Company): ScoreFactor {
  const MAX = 30
  if (a.sector && a.sector === b.sector && Object.prototype.hasOwnProperty.call(SECTOR_AFFINITY, a.sector)) {
    return {
      label: 'Sector Match',
      score: MAX,
      maxScore: MAX,
      explanation: `Both operate in ${a.sector} – direct sector alignment.`,
    }
  }
  const affinityA = Object.prototype.hasOwnProperty.call(SECTOR_AFFINITY, a.sector) ? SECTOR_AFFINITY[a.sector] ?? [] : []
  const affinityB = Object.prototype.hasOwnProperty.call(SECTOR_AFFINITY, b.sector) ? SECTOR_AFFINITY[b.sector] ?? [] : []
  if (affinityA.includes(b.sector) || affinityB.includes(a.sector)) {
    return {
      label: 'Sector Match',
      score: 20,
      maxScore: MAX,
      explanation: `${a.sector} and ${b.sector} are complementary sectors with meaningful supply-chain overlap.`,
    }
  }
  return {
    label: 'Sector Match',
    score: 0,
    maxScore: MAX,
    explanation: `${a.sector} and ${b.sector} do not have strong sector alignment.`,
  }
}

// ── Product fit ──────────────────────────────────────────────────────────────
function scoreProducts(a: Company, b: Company): ScoreFactor {
  const MAX = 20
  const normalize = (s: string) => labelKey(s).replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const wordsA = new Set(listed(a.products).flatMap(p => normalize(p).split(' ')))
  const wordsB = new Set(listed(b.products).flatMap(p => normalize(p).split(' ')))
  const stopwords = new Set(['and', 'for', 'of', 'the', 'in', 'a', 'an', '&'])
  wordsA.forEach(w => { if (!w || stopwords.has(w)) wordsA.delete(w) })
  wordsB.forEach(w => { if (!w || stopwords.has(w)) wordsB.delete(w) })

  const intersection = [...wordsA].filter(w => wordsB.has(w))
  if (!wordsA.size || !wordsB.size) {
    return { label: 'Product Fit', score: 0, maxScore: MAX, explanation: 'One or both profiles lack usable product details.' }
  }
  const union = new Set([...wordsA, ...wordsB])
  const jaccard = union.size > 0 ? intersection.length / union.size : 0
  const raw = Math.round(jaccard * MAX * 3)
  const score = Math.min(raw, MAX)

  if (score >= 16) {
    return { label: 'Product Fit', score, maxScore: MAX, explanation: `Strong product overlap detected (shared terms: ${intersection.slice(0, 3).join(', ')}).` }
  } else if (score >= 8) {
    return { label: 'Product Fit', score, maxScore: MAX, explanation: `Moderate product compatibility (some shared terms: ${intersection.slice(0, 2).join(', ')}).` }
  } else if (score > 0) {
    return { label: 'Product Fit', score, maxScore: MAX, explanation: `Limited product overlap — supplementary fit possible.` }
  }
  return { label: 'Product Fit', score: 0, maxScore: MAX, explanation: `Product lines do not appear to overlap directly.` }
}

// ── Market overlap ───────────────────────────────────────────────────────────
function scoreMarkets(a: Company, b: Company): ScoreFactor {
  const MAX = 15
  const { supplier, recipient } = marketPair(a, b)
  const supplierTargets = new Set<Country>(listed(supplier.targetMarkets))
  const directHit = supplierTargets.has(recipient.country)
  const sharedTargets = [...new Set(listed(recipient.targetMarkets))].filter(m => supplierTargets.has(m))
  const score = Math.min((directHit ? 12 : 0) + sharedTargets.length * 3, MAX)
  const marketNames = [...new Set([...(directHit ? [recipient.country] : []), ...sharedTargets])]

  if (score >= 12) {
    return { label: 'Market Overlap', score, maxScore: MAX, explanation: `Strong geographic alignment — shared markets: ${marketNames.join(', ')}.` }
  } else if (score >= 6) {
    return { label: 'Market Overlap', score, maxScore: MAX, explanation: `Partial market overlap in ${marketNames.join(', ')}.` }
  } else if (score > 0) {
    return { label: 'Market Overlap', score, maxScore: MAX, explanation: `Minimal market overlap — some geographic adjacency exists.` }
  }
  return { label: 'Market Overlap', score: 0, maxScore: MAX, explanation: `No shared target markets identified.` }
}

// ── Partnership alignment ────────────────────────────────────────────────────
function scorePartnership(a: Company, b: Company): ScoreFactor {
  const MAX = 10
  const common = sharedLabels(a.partnershipTypes, b.partnershipTypes)
  const score = Math.min(common.length * 5, MAX)
  if (score >= 10) {
    return { label: 'Partnership Fit', score, maxScore: MAX, explanation: `Excellent alignment — both seek: ${common.join(', ')}.` }
  } else if (score >= 5) {
    return { label: 'Partnership Fit', score, maxScore: MAX, explanation: `Good partnership fit — common type: ${common.join(', ')}.` }
  }
  return { label: 'Partnership Fit', score: 0, maxScore: MAX, explanation: `Different preferred partnership models. Negotiation may be needed.` }
}

// ── Export readiness ─────────────────────────────────────────────────────────
function scoreReadiness(a: Company): ScoreFactor {
  const MAX = 15
  const readiness = a.exportReadiness
  if (readiness === 'Established exporter') {
    return { label: 'Export Readiness', score: 15, maxScore: MAX, explanation: `${a.name} reports established export operations; verify supporting evidence.` }
  }
  if (readiness === 'Exporting') {
    return { label: 'Export Readiness', score: 10, maxScore: MAX, explanation: `${a.name} reports current export operations — confirm sample availability and lead times.` }
  }
  if (readiness === 'Planning') {
    return { label: 'Export Readiness', score: 5, maxScore: MAX, explanation: `${a.name} is planning exports. Confirm certifications, capacity, and timeline before proceeding.` }
  }
  return { label: 'Export Readiness', score: 0, maxScore: MAX, explanation: `No export readiness information documented for ${a.name}. Request a capability briefing.` }
}

// ── Certification fit ────────────────────────────────────────────────────────
function scoreCertification(a: Company, b: Company): ScoreFactor {
  const MAX = 10
  const common = sharedLabels(a.certifications, b.certifications)
  return {
    label: 'Certification Alignment',
    score: common.length ? Math.min(MAX, 5 + common.length * 2) : 0,
    maxScore: MAX,
    explanation: common.length
      ? `Both profiles list ${common.join(', ')}. Verify issuer, validity, product scope, and destination-market acceptance.`
      : 'No shared credentials are documented. Ask for applicable certificates and verify destination-market requirements.',
  }
}

// ── Grade helper ─────────────────────────────────────────────────────────────
function grade(score: number): MatchResult['grade'] {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Strong'
  if (score >= 40) return 'Good'
  return 'Fair'
}

// ── Summary generator ────────────────────────────────────────────────────────
function buildSummary(b: Company, total: number, factors: ScoreFactor[]): string {
  const strongest = [...factors].sort((x, y) => y.score / y.maxScore - x.score / x.maxScore)
    .find(factor => factor.score > 0)
  return strongest
    ? `${b.name} is a ${grade(total).toLowerCase()} match. ${strongest.explanation}`
    : `${b.name} has no documented alignment across the six scoring factors.`
}

function buildMismatches(a: Company, b: Company, factors: ScoreFactor[]): string[] {
  const [sector, products, markets, partnership, readiness, certifications] = factors
  const risks: string[] = []
  if (sector.score < sector.maxScore) risks.push('Check whether the companies serve the same customer segment.')
  if (products.score < 10) risks.push('Confirm product specifications and whether the partner has demand for them.')
  const { supplier, recipient } = marketPair(a, b)
  if (!listed(supplier.targetMarkets).includes(recipient.country)) {
    risks.push(`${supplier.name} has not listed ${recipient.country} as a target market.`)
  }
  if (!markets.score) risks.push('Validate local demand and the proposed route to market.')
  if (!partnership.score) risks.push('Confirm a workable partnership model before discussing terms.')
  if (readiness.score < 11) risks.push('Confirm sample availability, lead times, and minimum order volumes.')
  if (!certifications.score) risks.push('Request current certificates and check the required approvals.')
  return risks.length ? risks : ['Confirm commercial terms, available capacity, and applicable approvals directly.']
}

function buildOpportunity(a: Company, b: Company): string {
  const common = sharedLabels(a.partnershipTypes, b.partnershipTypes)
  const { supplier, recipient } = marketPair(a, b)
  return common.length
    ? `Explore ${common.map(label => label.toLowerCase()).join(' or ')} with ${recipient.name} in ${recipient.country}.`
    : `Ask ${recipient.name} what it sources in ${recipient.country} and whether ${supplier.name} can meet that demand.`
}

function buildNextAction(total: number): string {
  if (total >= 80) return 'Arrange a structured discovery call; verify product fit, volumes, commercial terms, and applicable market requirements.'
  if (total >= 60) return 'Qualify the opportunity with a short capability and market-request briefing before committing resources.'
  if (total >= 40) return 'Use exploratory outreach to clarify the sector, partnership model, and certification gaps.'
  return 'Treat this as a low-priority lead until direct market demand and a workable partnership model are confirmed.'
}

// ── Market entry insight ─────────────────────────────────────────────────────
function buildMarketEntryInsight(source: Company, candidate: Company): string | null {
  if (!listed(source.targetMarkets).includes(candidate.country)) return null
  const countryDescriptions: Partial<Record<string, string>> = {
    'UAE': 'the UAE — the GCC\'s largest trade hub with strong hypermarket and e-commerce infrastructure',
    'Saudi Arabia': 'Saudi Arabia — the GCC\'s largest consumer market, with Vision 2030 driving rapid import growth',
    'Qatar': 'Qatar — a high-income market with strong demand for premium and halal-certified imports',
    'Kuwait': 'Kuwait — a mature import economy with well-established distribution networks',
    'Bahrain': 'Bahrain — a compact but accessible market that serves as a gateway to Eastern Saudi Arabia',
    'Oman': 'Oman — a growing market with preference for Asian and halal-certified products',
  }
  const countryDesc = countryDescriptions[candidate.country] ?? candidate.country
  return `${source.name} has ${countryDesc} listed as a priority target market. ${candidate.name} operates there directly and can provide immediate market access.`
}

// ── Risk indicator ───────────────────────────────────────────────────────────
function buildRiskFlag(total: number, factors: ScoreFactor[]): string | null {
  if (total < 40) return null
  const highFactors = factors.filter(f => f.score / f.maxScore > 0.5)
  if (highFactors.length >= 2) return null
  const driverFactor = [...factors].sort((a, b) => b.score / b.maxScore - a.score / a.maxScore)[0]
  return `Single-factor match: score is driven primarily by ${driverFactor.label.toLowerCase()}. The other factors show limited alignment — validate complementarity before committing resources to this partnership.`
}

// ── Partnership recommendation ────────────────────────────────────────────────
const PARTNERSHIP_PRIORITY = [
  'Distribution Agreement',
  'Direct Import',
  'OEM Supply',
  'Agency Representation',
  'Joint Venture',
  'Strategic Investment',
  'Franchise',
] as const

function buildPartnershipRecommendation(source: Company, candidate: Company, total: number): string | null {
  if (total < 60) return null
  const sourceSet = new Set(listed(source.partnershipTypes))
  const shared = PARTNERSHIP_PRIORITY.filter(p => sourceSet.has(p) && listed(candidate.partnershipTypes).includes(p))
  if (shared.length === 0) return null
  const recommended = shared[0]
  return `Recommended first step: ${recommended} — both ${source.name} and ${candidate.name} have expressed interest in this model, making it the lowest-friction way to begin the relationship.`
}

// ── Main export ──────────────────────────────────────────────────────────────
export function computeMatches(source: Company, candidates: Company[]): MatchResult[] {
  if (!source?.id || !source.name || !ROLES.has(source.role)) return []
  const seen = new Set([source.id])
  const pool = candidates.filter(candidate => {
    if (!candidate?.id || !candidate.name || !ROLES.has(candidate.role) || seen.has(candidate.id)) return false
    const hasSupplier = source.role === 'exporter' || candidate.role === 'exporter'
    const hasRecipient = ['buyer', 'distributor'].includes(source.role) || ['buyer', 'distributor'].includes(candidate.role)
    if (source.role !== 'both' && candidate.role !== 'both' && !(hasSupplier && hasRecipient)) return false
    seen.add(candidate.id)
    return true
  })

  return pool
    .map(candidate => {
      const f1 = scoreSector(source, candidate)
      const f2 = scoreProducts(source, candidate)
      const f3 = scoreMarkets(source, candidate)
      const f4 = scorePartnership(source, candidate)
      const f5 = scoreReadiness(marketPair(source, candidate).supplier)
      const f6 = scoreCertification(source, candidate)
      const factors = [f1, f2, f3, f4, f5, f6]
      const total = factors.reduce((s, f) => s + f.score, 0)
      return {
        company: candidate,
        totalScore: total,
        grade: grade(total),
        factors,
        summary: buildSummary(candidate, total, factors),
        mismatches: buildMismatches(source, candidate, factors),
        marketRelevance: f3.explanation,
        commercialOpportunity: buildOpportunity(source, candidate),
        recommendedNextAction: buildNextAction(total),
        marketEntryInsight: buildMarketEntryInsight(source, candidate),
        riskFlag: buildRiskFlag(total, factors),
        partnershipRecommendation: buildPartnershipRecommendation(source, candidate, total),
      } satisfies MatchResult
    })
    .sort((a, b) => b.totalScore - a.totalScore || a.company.name.localeCompare(b.company.name) || a.company.id.localeCompare(b.company.id))
}
