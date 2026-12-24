import { hasAnalyticsConsent } from '@/lib/analytics'

export const JKESS_GMC_MERCHANT_ID = 5932288255
export const GCR_PLATFORM_SCRIPT_SRC = 'https://apis.google.com/js/platform.js?onload=renderOptIn'
export const GCR_ESTIMATED_DELIVERY_DAYS = 35

export interface GcrOptInPayload {
  merchant_id: number
  order_id: string
  email: string
  delivery_country: string
  estimated_delivery_date: string
  products: Array<{ gtin: string }>
}

const ISO_COUNTRY_RE = /^[A-Z]{2}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

declare global {
  interface Window {
    renderOptIn?: () => void
    gapi?: {
      load?: (moduleName: string, callback: () => void) => void
      surveyoptin?: {
        render: (config: GcrOptInPayload) => void
      }
    }
  }
}

export function formatEstimatedDeliveryDate(baseDate: Date = new Date(), daysAhead = GCR_ESTIMATED_DELIVERY_DAYS): string {
  const target = new Date(baseDate.getTime() + daysAhead * 24 * 60 * 60 * 1000)
  return target.toISOString().slice(0, 10)
}

export function buildGcrOptInPayload(
  input: {
    orderId: string
    email: string
    deliveryCountry: string
  },
  baseDate: Date = new Date()
): GcrOptInPayload | null {
  const orderId = input.orderId.trim()
  const email = input.email.trim()
  const deliveryCountry = input.deliveryCountry.trim().toUpperCase()

  if (!orderId || !EMAIL_RE.test(email) || !ISO_COUNTRY_RE.test(deliveryCountry)) {
    return null
  }

  return {
    merchant_id: JKESS_GMC_MERCHANT_ID,
    order_id: orderId,
    email,
    delivery_country: deliveryCountry,
    estimated_delivery_date: formatEstimatedDeliveryDate(baseDate),
    products: [],
  }
}

export function triggerGoogleCustomerReviewsOptIn(input: {
  orderId: string
  email: string
  deliveryCountry: string
}): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  if (!hasAnalyticsConsent()) return false

  const payload = buildGcrOptInPayload(input)
  if (!payload) return false

  window.renderOptIn = () => {
    window.gapi?.load?.('surveyoptin', () => {
      window.gapi?.surveyoptin?.render(payload)
    })
  }

  if (window.gapi?.load) {
    window.renderOptIn()
    return true
  }

  const existing = document.querySelector('script[data-jkess-gcr-platform]')
  if (existing) return true

  const script = document.createElement('script')
  script.src = GCR_PLATFORM_SCRIPT_SRC
  script.async = true
  script.defer = true
  script.dataset.jkessGcrPlatform = 'true'
  document.head.appendChild(script)
  return true
}
