import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string | number): string {
  const d = new Date(date)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d)
}

export function formatRelativeTime(date: Date | string | number): string {
  const d = new Date(date)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)
  const diffWeeks = Math.floor(diffDays / 7)
  const diffMonths = Math.floor(diffDays / 30)

  if (diffSecs < 60) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  if (diffWeeks < 4) return `${diffWeeks}w ago`
  if (diffMonths < 12) return `${diffMonths}mo ago`
  return formatDate(d)
}

export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function parseSalaryRange(salaryString: string): {
  min: number
  max: number
  currency: string
} | null {
  const cleanedStr = salaryString.replace(/[,\s]/g, '')
  const rangeMatch = cleanedStr.match(/([£$€])?([\d.]+)[kK]?[-–]([\d.]+)[kK]?/)
  if (!rangeMatch) return null

  const currency = rangeMatch[1] === '£' ? 'GBP' : rangeMatch[1] === '€' ? 'EUR' : 'USD'
  const isK = salaryString.toLowerCase().includes('k')
  const multiplier = isK ? 1000 : 1

  return {
    min: parseFloat(rangeMatch[2]) * multiplier,
    max: parseFloat(rangeMatch[3]) * multiplier,
    currency,
  }
}

export function extractKeywords(text: string): string[] {
  const stopWords = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'could', 'should', 'may', 'might', 'shall', 'can', 'need', 'must',
    'you', 'we', 'they', 'i', 'it', 'he', 'she', 'our', 'your', 'their',
    'this', 'that', 'these', 'those', 'as', 'if', 'not', 'no', 'so',
  ])

  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#.]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word))
    .filter((word, index, arr) => arr.indexOf(word) === index)
}

export function calculateMatchScore(cvKeywords: string[], jobKeywords: string[]): number {
  if (!cvKeywords.length || !jobKeywords.length) return 0

  const cvSet = new Set(cvKeywords.map((k) => k.toLowerCase()))
  const matches = jobKeywords.filter((keyword) => cvSet.has(keyword.toLowerCase()))

  return Math.round((matches.length / jobKeywords.length) * 100)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncateText(text: string, maxLength: number, ellipsis: string = '...'): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - ellipsis.length).trimEnd() + ellipsis
}

export function capitalizeFirst(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function capitalizeWords(str: string): string {
  return str
    .split(' ')
    .map((word) => capitalizeFirst(word))
    .join(' ')
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function normalizeUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`
  }
  return url
}

export function extractDomain(url: string): string {
  try {
    const parsed = new URL(normalizeUrl(url))
    return parsed.hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function detectJobBoard(url: string): 'linkedin' | 'indeed' | 'glassdoor' | 'other' {
  const domain = extractDomain(url).toLowerCase()
  if (domain.includes('linkedin')) return 'linkedin'
  if (domain.includes('indeed')) return 'indeed'
  if (domain.includes('glassdoor')) return 'glassdoor'
  return 'other'
}

export function parseJobLocation(location: string): {
  city: string | null
  country: string | null
  isRemote: boolean
} {
  const isRemote =
    /remote|distributed|anywhere|work from home|wfh/i.test(location)

  const parts = location.split(',').map((p) => p.trim())

  return {
    city: parts[0] || null,
    country: parts[parts.length - 1] || null,
    isRemote,
  }
}

export function normalizeEmploymentType(
  type: string
): 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship' | 'other' {
  const normalized = type.toLowerCase().replace(/[-_\s]/g, '')

  if (/fulltime|full/.test(normalized)) return 'full-time'
  if (/parttime|part/.test(normalized)) return 'part-time'
  if (/contract|contractor/.test(normalized)) return 'contract'
  if (/freelance|freelancer/.test(normalized)) return 'freelance'
  if (/intern|internship|trainee/.test(normalized)) return 'internship'
  return 'other'
}

export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).slice(2, 7)
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function retry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000,
  backoff: number = 2
): Promise<T> {
  return fn().catch(async (err) => {
    if (retries <= 0) throw err
    await sleep(delay)
    return retry(fn, retries - 1, delay * backoff, backoff)
  })
}

export function groupBy<T>(
  array: T[],
  keyFn: (item: T) => string
): Record<string, T[]> {
  return array.reduce(
    (groups, item) => {
      const key = keyFn(item)
      return {
        ...groups,
        [key]: [...(groups[key] || []), item],
      }
    },
    {} as Record<string, T[]>
  )
}

export function sortBy<T>(
  array: T[],
  keyFn: (item: T) => string | number,
  direction: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = keyFn(a)
    const bVal = keyFn(b)
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
    return direction === 'asc' ? comparison : -comparison
  })
}

export function unique<T>(array: T[], keyFn?: (item: T) => unknown): T[] {
  if (!keyFn) return [...new Set(array)]
  const seen = new Set()
  return array.filter((item) => {
    const key = keyFn(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

export function flattenObject(
  obj: Record<string, unknown>,
  prefix: string = '',
  separator: string = '.'
): Record<string, unknown> {
  return Object.keys(obj).reduce(
    (acc, key) => {
      const fullKey = prefix ? `${prefix}${separator}${key}` : key
      const value = obj[key]

      if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        Object.assign(acc, flattenObject(value as Record<string, unknown>, fullKey, separator))
      } else {
        acc[fullKey] = value
      }

      return acc
    },
    {} as Record<string, unknown>
  )
}

export function omit<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const result = { ...obj }
  keys.forEach((key) => delete result[key])
  return result as Omit<T, K>
}

export function pick<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  return keys.reduce(
    (acc, key) => {
      if (key in obj) acc[key] = obj[key]
      return acc
    },
    {} as Pick<T, K>
  )
}

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

export function isEmptyObject(obj: Record<string, unknown>): boolean {
  return Object.keys(obj).length === 0
}

export function safeJsonParse<T>(jsonString: string, fallback: T): T {
  try {
    return JSON.parse(jsonString) as T
  } catch {
    return fallback
  }
}

export function buildQueryString(params: Record<string, string | number | boolean | undefined | null>): string {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })

  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ''
}

export function parseQueryString(queryString: string): Record<string, string> {
  const params: Record<string, string> = {}
  const searchParams = new URLSearchParams(queryString.replace(/^\?/, ''))

  searchParams.forEach((value, key) => {
    params[key] = value
  })

  return params
}

export function getMatchScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  if (score >= 40) return 'text-orange-600'
  return 'text-red-600'
}

export function getMatchScoreBg(score: number): string {
  if (score >= 80) return 'bg-green-100 text-green-800'
  if (score >= 60) return 'bg-yellow-100 text-yellow-800'
  if (score >= 40) return 'bg-orange-100 text-orange-800'
  return 'bg-red-100 text-red-800'
}

export function getApplicationStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    pending: 'bg-gray-100 text-gray-700',
    applied: 'bg-blue-100 text-blue-700',
    screening: 'bg-purple-100 text-purple-700',
    interview: 'bg-indigo-100