import { SALE_COUPON_NAME, SALE_MULTIPLIER } from '@/lib/commerce'

type AnalyticsParams = Record<string, unknown>

export const ANALYTICS_CONSENT_KEY = 'jkess-cookie-consent'
export const ANALYTICS_CONSENT_EVENT = 'jkess-cookie-consent-change'

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim()
const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_CONVERSION_LABEL?.trim()
const GOOGLE_ADS_PURCHASE_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_CONVERSION_LABEL?.trim()

const PII_KEYS = new Set([
  'email',
  'e_mail',
  'email_address',
  'phone',
  'phone_number',
  'telephone',
  'tel',
  'name',
  'full_name',
  'first_name',
  'last_name',
  'customer_name',
  'customer',
  'address',
  'street',
  'street_address',
  'postal_code',
  'zip',
  'zip_code',
  'city',
  'company',
  'notes',
  'message',
  'ip',
  'ip_address',
  'user_id',
  'whatsapp',
  'wechat',
])

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const PHONE_PATTERN = /(?:\+?\d[\d\s\-().]{7,}\d)/
const SAFE_ID_OR_PRODUCT_KEYS = new Set([
  'transaction_id',
  'order_number',
  'item_id',
  'item_name',
  'item_variant',
  'item_brand',
  'item_category',
  'item_list_id',
  'item_list_name',
  'product_name',
  'product_names',
  'file_name',
  'coupon',
  'affiliation',
  'currency',
  'send_to',
])

const trackedPurchasesByWindow = new WeakMap<object, Set<string>>()

type StoredCartItem = {
  slug: string
  name: string
  variant: string
  quantity: number
  price: string
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: {
      (command: 'event', eventName: string, params?: AnalyticsParams): void
      (command: 'js', date: Date): void
      (command: 'config', targetId: string, params?: AnalyticsParams): void
      (command: 'consent', action: 'default' | 'update', params: AnalyticsParams): void
    }
    jkessGoogleConsentInitialized?: boolean
  }
}

export function createGtagFunction(): NonNullable<Window['gtag']> {
  // Google's gtag.js ignores Array entries in window.dataLayer and strictly
  // processes [object Arguments] pushed by a regular function expression.
  return (function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments)
  }) as NonNullable<Window['gtag']>
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false

  try {
    const saved = window.localStorage?.getItem(ANALYTICS_CONSENT_KEY)
    if (saved === 'accepted') return true
    if (saved === 'declined') return false
  } catch {
    // Fall back to cookie check when localStorage is blocked.
  }

  if (typeof document === 'undefined' || typeof document.cookie !== 'string') {
    return false
  }

  const cookieValue = document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${ANALYTICS_CONSENT_KEY}=`))
    ?.split('=')
    .slice(1)
    .join('=')

  return cookieValue === 'accepted'
}

function priceNumber(price: unknown) {
  if (typeof price === 'number') return Number.isFinite(price) ? price : 0
  if (typeof price !== 'string') return 0
  const value = Number.parseFloat(price.replace(/[$,]/g, ''))
  return Number.isFinite(value) ? value : 0
}

function storedCart(): StoredCartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const parsed = JSON.parse(window.localStorage.getItem('jkess-cart') || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function stripUrlQuery(raw: string): string {
  try {
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      const parsed = new URL(raw)
      return `${parsed.origin}${parsed.pathname}`
    }
  } catch {
    // Fall through to simple delimiter stripping.
  }
  return raw.split(/[?#]/)[0] || '/'
}

function sanitizeValue(key: string, value: unknown): unknown {
  if (value === null || value === undefined) return undefined
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined
  if (typeof value === 'boolean') return value

  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return undefined
    if (key === 'page_path' || key === 'link_url') {
      const cleanPath = stripUrlQuery(trimmed)
      return EMAIL_PATTERN.test(cleanPath) ? undefined : cleanPath
    }
    if (EMAIL_PATTERN.test(trimmed)) return undefined
    if (!SAFE_ID_OR_PRODUCT_KEYS.has(key) && PHONE_PATTERN.test(trimmed)) return undefined
    return trimmed
  }

  if (Array.isArray(value)) {
    const sanitizedItems = value
      .map((entry) => {
        if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
          return sanitizeAnalyticsParams(entry as AnalyticsParams)
        }
        return sanitizeValue(key, entry)
      })
      .filter((entry) => entry !== undefined)
    return sanitizedItems
  }

  if (typeof value === 'object') {
    return sanitizeAnalyticsParams(value as AnalyticsParams)
  }

  return undefined
}

export function sanitizeAnalyticsParams(params: AnalyticsParams = {}): AnalyticsParams {
  const result: AnalyticsParams = {}
  for (const [key, rawValue] of Object.entries(params)) {
    const lowerKey = key.toLowerCase()
    if (PII_KEYS.has(lowerKey)) continue
    const cleaned = sanitizeValue(lowerKey, rawValue)
    if (cleaned !== undefined) {
      result[key] = cleaned
    }
  }
  return result
}

export function ga4Item(item: StoredCartItem, index = 0) {
  const salePrice = priceNumber(item.price)
  const regularPrice = salePrice / SALE_MULTIPLIER
  return {
    item_id: item.slug,
    item_name: item.name,
    affiliation: 'JKESS Online Store',
    coupon: SALE_COUPON_NAME,
    discount: Number((regularPrice - salePrice).toFixed(2)),
    index,
    item_brand: 'JKESS',
    item_category: item.slug === 'high-voltage-kit' ? 'High Voltage BMS' : 'Battery Enclosure Kit',
    item_variant: item.variant,
    price: salePrice,
    quantity: Math.max(1, Number(item.quantity) || 1),
  }
}

export function ga4Items(items: StoredCartItem[]) {
  return items.map((item, index) => ga4Item(item, index))
}

function currentPagePath(): string {
  if (typeof window === 'undefined' || !window.location?.pathname) return '/'
  return stripUrlQuery(window.location.pathname)
}

function normalizeEvent(eventName: string, params: AnalyticsParams = {}): AnalyticsParams {
  if (eventName === 'add_to_cart') {
    const quantity = Math.max(1, Number(params.quantity) || 1)
    const value = priceNumber(params.value)
    const unitPrice = quantity > 0 ? Number((value / quantity).toFixed(2)) : value
    const regularPrice = unitPrice / SALE_MULTIPLIER
    return {
      currency: params.currency || 'USD',
      value,
      coupon: SALE_COUPON_NAME,
      items: Array.isArray(params.items)
        ? params.items
        : [
            {
              item_id: params.item_id,
              item_name: params.item_name,
              affiliation: 'JKESS Online Store',
              coupon: SALE_COUPON_NAME,
              discount: Number((regularPrice - unitPrice).toFixed(2)),
              item_brand: 'JKESS',
              item_variant: params.item_variant,
              price: unitPrice,
              quantity,
            },
          ],
    }
  }

  if (['begin_checkout', 'purchase', 'view_cart'].includes(eventName) && !Array.isArray(params.items)) {
    const cart = storedCart()
    return {
      ...params,
      currency: params.currency || 'USD',
      coupon: SALE_COUPON_NAME,
      items: ga4Items(cart),
    }
  }

  if (eventName === 'generate_lead') {
    return {
      form_type: params.form_type || params.lead_source || 'inquiry',
      page_path: params.page_path || currentPagePath(),
      ...params,
    }
  }

  return params
}

function claimPurchaseTransaction(transactionId: string): boolean {
  if (typeof window === 'undefined') return false
  const key = `jkess:ga:purchase:${transactionId}`

  let tracked = trackedPurchasesByWindow.get(window)
  if (!tracked) {
    tracked = new Set<string>()
    trackedPurchasesByWindow.set(window, tracked)
  }
  if (tracked.has(transactionId)) return false

  try {
    if (window.sessionStorage?.getItem(key) === '1') {
      tracked.add(transactionId)
      return false
    }
    window.sessionStorage?.setItem(key, '1')
  } catch {
    // In-memory Set still deduplicates when sessionStorage is unavailable.
  }

  tracked.add(transactionId)
  return true
}

function adsDestination(label: string | undefined) {
  if (!GOOGLE_ADS_ID || !label) return null
  return `${GOOGLE_ADS_ID}/${label}`
}

function trackGoogleAdsConversion(eventName: string, params: AnalyticsParams) {
  if (!window.gtag) return

  if (eventName === 'generate_lead') {
    const sendTo = adsDestination(GOOGLE_ADS_LEAD_LABEL)
    if (!sendTo) return

    window.gtag('event', 'conversion', {
      send_to: sendTo,
      currency: params.currency || 'USD',
      ...(typeof params.value === 'number' ? { value: params.value } : {}),
    })
    return
  }

  if (eventName === 'purchase') {
    const sendTo = adsDestination(GOOGLE_ADS_PURCHASE_LABEL)
    if (!sendTo) return

    window.gtag('event', 'conversion', {
      send_to: sendTo,
      currency: params.currency || 'USD',
      value: priceNumber(params.value),
      transaction_id: params.transaction_id,
    })
  }
}

export function trackEvent(eventName: string, params?: AnalyticsParams): boolean {
  if (typeof window === 'undefined') return false
  if (!hasAnalyticsConsent()) return false

  const normalized = sanitizeAnalyticsParams(normalizeEvent(eventName, params))

  if (eventName === 'purchase') {
    const txId = typeof normalized.transaction_id === 'string' ? normalized.transaction_id : ''
    if (txId && !claimPurchaseTransaction(txId)) {
      return false
    }
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...normalized })
  window.gtag?.('event', eventName, normalized)
  trackGoogleAdsConversion(eventName, normalized)

  if (eventName === 'contact_form_submit' || eventName === 'footer_contact_submit') {
    const leadPayload = sanitizeAnalyticsParams({
      form_type: eventName === 'contact_form_submit' ? 'contact_form' : 'footer_contact',
      lead_source: eventName === 'contact_form_submit' ? 'contact_form' : 'footer_contact',
      page_path: currentPagePath(),
      ...normalized,
    })
    window.dataLayer.push({ event: 'generate_lead', ...leadPayload })
    window.gtag?.('event', 'generate_lead', leadPayload)
    trackGoogleAdsConversion('generate_lead', leadPayload)
  }

  return true
}
