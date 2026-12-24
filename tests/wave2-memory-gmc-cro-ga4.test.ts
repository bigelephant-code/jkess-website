import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import nextConfig from '../next.config'
import { GET as getMerchantFeed } from '../src/app/merchant-feed.xml/route'
import {
  ANALYTICS_CONSENT_KEY,
  ga4Items,
  hasAnalyticsConsent,
  sanitizeAnalyticsParams,
  trackEvent,
} from '../src/lib/analytics'
import { getNonBrandLandingPage, localizeNonBrandLandingPage } from '../src/lib/non-brand-pages'

const EXPECTED_GMC_EU_COUNTRIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'ES', 'SE',
]

function decodeXml(value: string) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
}

function createMockBrowser(consent: 'accepted' | 'declined' | null) {
  const localMap = new Map<string, string>()
  const sessionMap = new Map<string, string>()
  if (consent) localMap.set(ANALYTICS_CONSENT_KEY, consent)

  const gtagCalls: Array<unknown[]> = []
  const dataLayer: unknown[] = []

  const mockWindow = {
    dataLayer,
    gtag: (...args: unknown[]) => {
      gtagCalls.push(args)
    },
    location: {
      pathname: '/products/battery-kit',
      href: 'https://www.jkesstech.com/products/battery-kit?email=buyer@example.com',
    },
    localStorage: {
      getItem: (key: string) => localMap.get(key) ?? null,
      setItem: (key: string, value: string) => { localMap.set(key, value) },
      removeItem: (key: string) => { localMap.delete(key) },
    },
    sessionStorage: {
      getItem: (key: string) => sessionMap.get(key) ?? null,
      setItem: (key: string, value: string) => { sessionMap.set(key, value) },
      removeItem: (key: string) => { sessionMap.delete(key) },
    },
  }

  return { mockWindow, gtagCalls, dataLayer, localMap, sessionMap }
}

function withMockWindow(
  consent: 'accepted' | 'declined' | null,
  fn: (ctx: ReturnType<typeof createMockBrowser>) => void
) {
  const ctx = createMockBrowser(consent)
  const originalWindow = (globalThis as { window?: unknown }).window
  const originalDocument = (globalThis as { document?: unknown }).document
  ;(globalThis as { window?: unknown }).window = ctx.mockWindow
  ;(globalThis as { document?: unknown }).document = { cookie: '' }
  try {
    fn(ctx)
  } finally {
    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window
    } else {
      ;(globalThis as { window?: unknown }).window = originalWindow
    }
    if (originalDocument === undefined) {
      delete (globalThis as { document?: unknown }).document
    } else {
      ;(globalThis as { document?: unknown }).document = originalDocument
    }
  }
}

test('Wave2-P0: next.config.ts caps in-memory cacheMaxMemorySize and keeps sensible image minimumCacheTTL', () => {
  assert.equal(typeof nextConfig.cacheMaxMemorySize, 'number')
  assert.ok(
    nextConfig.cacheMaxMemorySize! > 0 && nextConfig.cacheMaxMemorySize! <= 20 * 1024 * 1024,
    `Expected cacheMaxMemorySize in (0, 20MiB], got ${nextConfig.cacheMaxMemorySize}`
  )
  assert.ok(
    (nextConfig.images?.minimumCacheTTL ?? 0) >= 86400,
    'images.minimumCacheTTL must be at least 1 day to avoid repeated sharp re-encoding'
  )
})

test('Wave2-P1-GMC: /merchant-feed.xml emits well-formed XML with 10 enriched SKUs, verified images, highlights, truthful pricing, and 27 shipping entries', async () => {
  const res = getMerchantFeed()
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type') || '', /application\/xml/)
  const xml = await res.text()

  // Basic XML structural sanity: declaration, root rss, channel, no unescaped bare ampersands
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'))
  assert.ok(xml.includes('<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">'))
  assert.ok(xml.includes('</channel>\n</rss>'))
  assert.equal(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(xml), false, 'Found unescaped & in XML')

  const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map((m) => m[1])
  assert.equal(items.length, 10)

  const expectedPrices: Record<string, string> = {
    'battery-kit-1': '400.00 USD',
    'battery-kit-2': '300.00 USD',
    'battery-kit-3': '599.00 USD',
    '6u-battery-kit-1': '499.00 USD',
    '6u-battery-kit-2': '280.00 USD',
    '6u-battery-kit-3': '599.00 USD',
    'high-voltage-kit-1': '1020.00 USD',
    'high-voltage-kit-2': '390.00 USD',
    'high-voltage-kit-3': '1180.00 USD',
    'high-voltage-kit-4': '420.00 USD',
  }

  for (const item of items) {
    const id = decodeXml(item.match(/<g:id>([^<]+)<\/g:id>/)?.[1] || '')
    const groupId = decodeXml(item.match(/<g:item_group_id>([^<]+)<\/g:item_group_id>/)?.[1] || '')
    const title = decodeXml(item.match(/<g:title>([^<]+)<\/g:title>/)?.[1] || '')
    const price = decodeXml(item.match(/<g:price>([^<]+)<\/g:price>/)?.[1] || '')
    const salePrice = decodeXml(item.match(/<g:sale_price>([^<]+)<\/g:sale_price>/)?.[1] || '')
    const imageLink = decodeXml(item.match(/<g:image_link>([^<]+)<\/g:image_link>/)?.[1] || '')

    assert.ok(id in expectedPrices, `Unexpected SKU ${id}`)
    assert.equal(salePrice, expectedPrices[id], `Sale price mismatch for ${id}`)
    const regularNum = Number.parseFloat(price)
    const saleNum = Number.parseFloat(salePrice)
    assert.ok(regularNum > saleNum, `Expected strikethrough regular price (${price}) > sale price (${salePrice}) for ${id}`)
    if (groupId === 'battery-kit') {
      assert.notEqual(salePrice, '499.00 USD', 'Caster Kit must NEVER have $499 price')
      assert.match(title, /JKESS 51\.2V LiFePO4 Battery Enclosure Kit \(With Caster, 15kWh\/16kWh 280Ah-320Ah\)/)
      assert.match(title, /\(Cells Not Included\)/)
    } else if (groupId === '6u-battery-kit') {
      assert.match(title, /JKESS 6U 51\.2V LiFePO4 Rack Battery Enclosure Kit \(15kWh\/16kWh 280Ah-320Ah\)/)
      assert.match(title, /\(Cells Not Included\)/)
    } else if (groupId === 'high-voltage-kit') {
      assert.match(title, /JKESS High-Voltage BMS Control Box/)
    }

    assert.ok(title.length <= 150, `Title for ${id} exceeds 150 chars (${title.length}): ${title}`)
    assert.match(item, /<g:brand>JKESS<\/g:brand>/)
    assert.match(item, /<g:identifier_exists>no<\/g:identifier_exists>/)
    assert.match(item, /<g:condition>new<\/g:condition>/)

    // Primary and additional images must exist on disk under public/
    const additionalImages = Array.from(item.matchAll(/<g:additional_image_link>([^<]+)<\/g:additional_image_link>/g))
      .map((m) => decodeXml(m[1]))
    assert.ok(additionalImages.length >= 1 && additionalImages.length <= 6, `Expected 1-6 additional images for ${id}`)
    for (const imgUrl of [imageLink, ...additionalImages]) {
      const pathname = new URL(imgUrl).pathname
      const filePath = path.join(process.cwd(), 'public', pathname.replace(/^\/+/, ''))
      assert.ok(fs.existsSync(filePath), `Referenced feed image missing on disk: ${filePath}`)
    }

    // Product highlights: 3-5 truthful concise bullets
    const highlights = Array.from(item.matchAll(/<g:product_highlight>([^<]+)<\/g:product_highlight>/g))
      .map((m) => decodeXml(m[1]))
    assert.ok(highlights.length >= 3 && highlights.length <= 5, `Expected 3-5 highlights for ${id}, got ${highlights.length}`)
    for (const bullet of highlights) {
      assert.ok(bullet.length > 10 && bullet.length <= 150, `Highlight length out of bounds for ${id}: ${bullet}`)
    }

    // Shipping: 26 GMC EU countries (0.00 USD) + US (150.00 USD) = 27 entries
    const shippingBlocks = Array.from(item.matchAll(/<g:shipping>([\s\S]*?)<\/g:shipping>/g)).map((m) => m[1])
    assert.equal(shippingBlocks.length, 27, `Expected 27 shipping entries for ${id}, got ${shippingBlocks.length}`)

    const countryPrices = new Map<string, string>()
    for (const block of shippingBlocks) {
      const country = block.match(/<g:country>([^<]+)<\/g:country>/)?.[1] || ''
      const shipPrice = block.match(/<g:price>([^<]+)<\/g:price>/)?.[1] || ''
      assert.match(block, /<g:min_handling_time>1<\/g:min_handling_time>/)
      assert.match(block, /<g:max_handling_time>3<\/g:max_handling_time>/)
      assert.match(block, /<g:min_transit_time>7<\/g:min_transit_time>/)
      assert.match(block, /<g:max_transit_time>35<\/g:max_transit_time>/)
      countryPrices.set(country, shipPrice)
    }

    assert.equal(countryPrices.has('SI'), false, 'SI must not be in GMC feed shipping entries')
    for (const euCode of EXPECTED_GMC_EU_COUNTRIES) {
      assert.equal(countryPrices.get(euCode), '0.00 USD', `Expected free EU shipping for ${euCode}`)
    }
    assert.equal(countryPrices.get('US'), '150.00 USD', 'Expected $150.00 USD US shipping')
  }
})

test('Wave2-P1-CRO: /battery-enclosures and /battery-box-manual sharpen EN metadata without breaking localization', () => {
  const enclosures = getNonBrandLandingPage('battery-enclosures')
  const manual = getNonBrandLandingPage('battery-box-manual')
  assert.ok(enclosures && manual)

  assert.ok(enclosures.seoTitle && enclosures.seoTitle.includes('JKESS Battery Box'))
  assert.ok(enclosures.description.includes('51.2V') && enclosures.description.includes('Cells not included'))
  assert.ok(enclosures.description.length <= 165)

  assert.ok(manual.seoTitle && manual.seoTitle.includes('JKESS Battery Box Manual'))
  assert.ok(manual.description.includes('51.2V') && manual.description.includes('free EU shipping'))
  assert.ok(manual.description.length <= 165)

  // Flagship EU locales get native seoTitle (never leaking EN); non-flagship locales drop EN seoTitle
  const deEnclosures = localizeNonBrandLandingPage(enclosures, 'de')
  const deManual = localizeNonBrandLandingPage(manual, 'de')
  assert.ok(deEnclosures.seoTitle && deEnclosures.seoTitle !== enclosures.seoTitle)
  assert.ok(deManual.seoTitle && deManual.seoTitle !== manual.seoTitle)
  assert.equal(localizeNonBrandLandingPage(enclosures, 'cs').seoTitle, undefined)
  assert.equal(localizeNonBrandLandingPage(manual, 'cs').seoTitle, undefined)
})

test('Wave2-P1-GA4: strict pre-consent no-op (zero gtag/dataLayer calls when consent is unset or declined)', () => {
  for (const state of [null, 'declined'] as const) {
    withMockWindow(state, ({ gtagCalls, dataLayer }) => {
      assert.equal(hasAnalyticsConsent(), false)
      assert.equal(trackEvent('view_item', { currency: 'USD', value: 400 }), false)
      assert.equal(trackEvent('add_to_cart', { item_id: 'battery-kit', item_name: 'Battery Kit (With Caster)', value: 400, quantity: 1 }), false)
      assert.equal(trackEvent('begin_checkout', { currency: 'USD', value: 400, items: [] }), false)
      assert.equal(trackEvent('purchase', { transaction_id: 'PP-NO-CONSENT', currency: 'USD', value: 400, shipping: 0, items: [] }), false)
      assert.equal(trackEvent('generate_lead', { form_type: 'quote_request' }), false)
      assert.equal(gtagCalls.length, 0, `Expected 0 gtag calls when consent=${String(state)}`)
      assert.equal(dataLayer.length, 0, `Expected 0 dataLayer pushes when consent=${String(state)}`)
    })
  }
})

test('Wave2-P1-GA4: post-consent events emit zero-PII payloads and deduplicate purchase transactions', () => {
  withMockWindow('accepted', ({ gtagCalls, dataLayer }) => {
    assert.equal(hasAnalyticsConsent(), true)

    // PII sanitization test
    const sanitized = sanitizeAnalyticsParams({
      form_type: 'quote_request',
      page_path: '/shipping-quote?email=buyer@example.com#section',
      email: 'buyer@example.com',
      name: 'Alice Buyer',
      phone: '+49 170 1234567',
      address: '123 Solar Strasse, Berlin',
      company: 'Solar GmbH',
      notes: 'Contact me at buyer@example.com',
      custom_field_with_email: 'reach buyer@example.com',
      custom_field_with_phone: '+1 555-234-5678',
      destination_country: 'Germany',
    })
    assert.deepEqual(sanitized, {
      form_type: 'quote_request',
      page_path: '/shipping-quote',
      destination_country: 'Germany',
    })

    // Standard e-commerce events
    assert.equal(trackEvent('view_item', {
      currency: 'USD',
      value: 400,
      items: [{ item_id: 'battery-kit', item_name: 'Battery Kit (With Caster)', price: 400, quantity: 1 }],
    }), true)

    assert.equal(trackEvent('add_to_cart', {
      item_id: 'battery-kit',
      item_name: 'Battery Kit (With Caster)',
      item_variant: 'Enclosure + LCD + BMS',
      quantity: 1,
      value: 400,
      currency: 'USD',
    }), true)

    const cartItems = ga4Items([{
      slug: 'battery-kit',
      name: 'Battery Kit (With Caster)',
      variant: 'Enclosure + LCD + BMS',
      quantity: 1,
      price: '$400.00',
    }])

    assert.equal(trackEvent('begin_checkout', {
      currency: 'USD',
      value: 400,
      items: cartItems,
    }), true)

    // Purchase fired twice for same transaction_id must only emit once
    assert.equal(trackEvent('purchase', {
      transaction_id: 'PAYPAL-TX-20261220',
      currency: 'EUR',
      value: 368.5,
      shipping: 0,
      email: 'should-never-leak@example.com',
      items: cartItems,
    }), true)

    assert.equal(trackEvent('purchase', {
      transaction_id: 'PAYPAL-TX-20261220',
      currency: 'EUR',
      value: 368.5,
      shipping: 0,
      items: cartItems,
    }), false)

    // Lead generation with zero PII
    assert.equal(trackEvent('generate_lead', {
      form_type: 'quote_request',
      page_path: '/shipping-quote?product=battery-kit',
      email: 'lead@example.com',
      phone: '+44 7700 900123',
    }), true)

    const eventNames = gtagCalls.map((call) => call[1])
    assert.deepEqual(eventNames, ['view_item', 'add_to_cart', 'begin_checkout', 'purchase', 'generate_lead'])
    assert.equal(dataLayer.length, 5)

    // Verify zero PII anywhere in serialized payloads
    const serialized = JSON.stringify(gtagCalls)
    assert.equal(serialized.includes('should-never-leak@example.com'), false)
    assert.equal(serialized.includes('lead@example.com'), false)
    assert.equal(serialized.includes('900123'), false)
    assert.equal(serialized.includes('?product='), false)
  })
})
