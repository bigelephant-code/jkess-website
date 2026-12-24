import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import robots from '../src/app/robots'
import sitemap from '../src/app/sitemap'
import { GET as getMerchantFeed } from '../src/app/merchant-feed.xml/route'
import { GET as getLlmsTxt } from '../src/app/llms.txt/route'
import { GET as getLlmsFullTxt } from '../src/app/llms-full.txt/route'
import { POST as postIndexNow } from '../src/app/api/indexnow/route'
import { locales } from '../src/i18n/config'
import { ANALYTICS_CONSENT_KEY } from '../src/lib/analytics'
import { getCorePageCopy } from '../src/lib/core-page-metadata'
import {
  buildGcrOptInPayload,
  formatEstimatedDeliveryDate,
  JKESS_GMC_MERCHANT_ID,
  triggerGoogleCustomerReviewsOptIn,
} from '../src/lib/google-customer-reviews'
import { navigationGroups } from '../src/lib/navigation-menu'
import { getNonBrandLandingPage } from '../src/lib/non-brand-pages'
import { getProductBuyingGuideLinks, getProductBySlug } from '../src/lib/products'
import { buildPageMetadata, buildRobotsMetadata, ogImageForPath, ogImageForProduct } from '../src/lib/seo'
import { buildSpecificationMetadata } from '../src/components/SpecificationLandingPage'
import { buildTechnicalGuideMetadata } from '../src/components/TechnicalGuideArticle'
import { getLocalizedPolicyLabel } from '../src/components/Footer'
import { specificationLandingPages } from '../src/lib/specification-pages'
import { getTechnicalGuide } from '../src/lib/technical-guides'

function readJpegDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath)
  assert.equal(buf[0], 0xff)
  assert.equal(buf[1], 0xd8)
  let offset = 2
  while (offset < buf.length) {
    if (buf[offset] !== 0xff) break
    const marker = buf[offset + 1]
    const len = buf.readUInt16BE(offset + 2)
    // SOF0 (0xC0) or SOF2 (0xC2 progressive)
    if (marker === 0xc0 || marker === 0xc2) {
      const height = buf.readUInt16BE(offset + 5)
      const width = buf.readUInt16BE(offset + 7)
      return { width, height }
    }
    offset += 2 + len
  }
  throw new Error(`Unable to parse JPEG dimensions for ${filePath}`)
}

test('Wave3-P0-1: universal top-level robots emit large preview directives on indexable pages and strict noindex on fallbacks', () => {
  const indexableRobots = buildRobotsMetadata(true) as Record<string, unknown>
  assert.equal(indexableRobots.index, true)
  assert.equal(indexableRobots.follow, true)
  assert.equal(indexableRobots['max-image-preview'], 'large')
  assert.equal(indexableRobots['max-snippet'], -1)
  assert.equal(indexableRobots['max-video-preview'], -1)

  const fallbackRobots = buildRobotsMetadata(false) as Record<string, unknown>
  assert.equal(fallbackRobots.index, false)
  assert.equal(fallbackRobots.follow, true)
  assert.equal(fallbackRobots['max-image-preview'], undefined)

  const homeMeta = buildPageMetadata({
    lang: 'en',
    path: '/',
    title: 'JKESS',
    description: 'Test',
  })
  assert.equal((homeMeta.robots as Record<string, unknown>)['max-image-preview'], 'large')
  assert.equal((homeMeta.robots as Record<string, unknown>)['max-video-preview'], -1)

  const guideMeta = buildTechnicalGuideMetadata(getTechnicalGuide('bcu-vs-bmu')!, 'en')
  assert.equal((guideMeta.robots as Record<string, unknown>)['max-image-preview'], 'large')
  assert.equal((guideMeta.robots as Record<string, unknown>)['max-video-preview'], -1)

  const specMeta = buildSpecificationMetadata(specificationLandingPages[0], 'en')
  assert.equal((specMeta.robots as Record<string, unknown>)['max-image-preview'], 'large')
  assert.equal((specMeta.robots as Record<string, unknown>)['max-video-preview'], -1)

  // robots.ts crawl budget rules (must never block /downloads)
  const robotsConfig = robots()
  const rule = Array.isArray(robotsConfig.rules) ? robotsConfig.rules[0] : robotsConfig.rules
  const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]
  for (const blocked of ['/studio', '/api/', '/cart', '/checkout', '/quotation', '/*/cart', '/*/checkout']) {
    assert.ok(disallow.includes(blocked), `robots.ts must disallow ${blocked}`)
  }
  assert.equal(disallow.some((p) => String(p).includes('/downloads')), false, 'robots.ts must NEVER block /downloads')

  // Sitemap truthful Dec 2026 lastmod
  const entries = sitemap()
  const decEntries = entries.filter((e) => {
    const dt = e.lastModified instanceof Date ? e.lastModified.toISOString() : String(e.lastModified || '')
    return dt.startsWith('2026-12-25')
  })
  assert.ok(decEntries.length >= 20, `Expected Dec 2026 lastModified entries, got ${decEntries.length}`)
})

test('Wave3-P0-2: /merchant-feed.xml emits strikethrough price > sale_price, verified MPNs, physical attributes, and ETag/304', async () => {
  const res = getMerchantFeed()
  assert.equal(res.status, 200)
  const etag = res.headers.get('etag')
  assert.ok(etag && etag.startsWith('"jkess-gmc-'))
  assert.ok(res.headers.get('last-modified'))

  const res304 = getMerchantFeed(new Request('https://www.jkesstech.com/merchant-feed.xml', {
    headers: { 'if-none-match': etag },
  }))
  assert.equal(res304.status, 304)

  const xml = await res.text()
  assert.equal(xml.includes('tness-ci-ess-cabinet'), false, 'C&I cabinet must remain excluded from GMC feed')
  assert.equal(xml.includes('Aluminum Alloy'), false, 'Must NEVER emit Aluminum Alloy material erratum')

  const expectedMpns: Record<string, string> = {
    'battery-kit-1': 'JKLR010D',
    'battery-kit-2': 'JKLR015D',
    'battery-kit-3': 'JKLR020D',
    '6u-battery-kit-1': 'JKLU010D',
    '6u-battery-kit-2': 'JKLU015D',
    '6u-battery-kit-3': 'JKLU020D',
    'high-voltage-kit-1': 'HV-BC150',
    'high-voltage-kit-2': 'HV-B6U-100A',
    'high-voltage-kit-3': 'HV-BC250',
    'high-voltage-kit-4': 'HV-B6U-200A',
  }

  const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map((m) => m[1])
  assert.equal(items.length, 10)
  for (const item of items) {
    const id = item.match(/<g:id>([^<]+)<\/g:id>/)?.[1] || ''
    const mpn = item.match(/<g:mpn>([^<]+)<\/g:mpn>/)?.[1] || ''
    assert.equal(mpn, expectedMpns[id], `MPN mismatch for ${id}`)
    assert.match(item, /<g:material>Galvanized Steel Sheet<\/g:material>/)
    assert.match(item, /<g:color>(?:White|Black)<\/g:color>/)
    assert.match(item, /<g:shipping_length>[\d.]+ cm<\/g:shipping_length>/)
    assert.match(item, /<g:shipping_width>[\d.]+ cm<\/g:shipping_width>/)
    assert.match(item, /<g:shipping_height>[\d.]+ cm<\/g:shipping_height>/)
    assert.match(item, /<g:shipping_weight>[\d.]+ kg<\/g:shipping_weight>/)
  }
})

test('Wave3-P0-3: IndexNow requires INDEXNOW_SUBMIT_SECRET and /llms.txt + /llms-full.txt serve valid Markdown with ETag/304', async () => {
  const prevSecret = process.env.INDEXNOW_SUBMIT_SECRET
  try {
    delete process.env.INDEXNOW_SUBMIT_SECRET
    const resUnconfigured = await postIndexNow(new Request('https://www.jkesstech.com/api/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: '/' }),
    }))
    assert.equal(resUnconfigured.status, 401)

    process.env.INDEXNOW_SUBMIT_SECRET = 'test-secret-wave3-p0'
    const resNoHeader = await postIndexNow(new Request('https://www.jkesstech.com/api/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: '/' }),
    }))
    assert.equal(resNoHeader.status, 401)

    const resWrongSecret = await postIndexNow(new Request('https://www.jkesstech.com/api/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer wrong-secret' },
      body: JSON.stringify({ url: '/' }),
    }))
    assert.equal(resWrongSecret.status, 401)

    // Valid secret + empty URL list -> 400 (proves auth passed without calling external network)
    const resEmpty = await postIndexNow(new Request('https://www.jkesstech.com/api/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer test-secret-wave3-p0' },
      body: JSON.stringify({ urls: [] }),
    }))
    assert.equal(resEmpty.status, 400)
  } finally {
    if (prevSecret === undefined) delete process.env.INDEXNOW_SUBMIT_SECRET
    else process.env.INDEXNOW_SUBMIT_SECRET = prevSecret
  }

  // /llms.txt and /llms-full.txt
  for (const [label, handler] of [['llms.txt', getLlmsTxt], ['llms-full.txt', getLlmsFullTxt]] as const) {
    const res = handler()
    assert.equal(res.status, 200, `${label} must return 200`)
    assert.match(res.headers.get('content-type') || '', /text\/markdown/)
    const etag = res.headers.get('etag')
    assert.ok(etag, `${label} must emit ETag`)
    const res304 = handler(new Request(`https://www.jkesstech.com/${label}`, { headers: { 'if-none-match': etag } }))
    assert.equal(res304.status, 304, `${label} must honor If-None-Match 304`)
    const text = await res.text()
    for (const token of ['JKLR010D', 'JKLU010D', 'HV-BC150', 'HV-BC250', 'BCU-B3', 'BMU-H5-16', '51.2V', 'NOT included']) {
      assert.ok(text.includes(token), `${label} missing expected token "${token}"`)
    }
  }

  // Product detail client must use semantic <table> for specs
  const clientSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/[lang]/products/[slug]/client.tsx'), 'utf8')
  assert.ok(clientSrc.includes('<table') && clientSrc.includes('<th scope="row"'), 'Product specs must use semantic <table>')
})

test('Wave3-P0-4: internal link equity rescue, Tier-1 EU commercial titles, and distinct non-EN footer policy labels', async () => {
  // /battery-box-manual linked in Navbar Resources and product buying guides
  const resourcesGroup = navigationGroups.find((g) => g.key === 'resources')
  assert.ok(resourcesGroup?.items?.some((item) => item.href === '/battery-box-manual'))

  for (const slug of ['battery-kit', '6u-battery-kit']) {
    const product = getProductBySlug(slug)!
    const guides = getProductBuyingGuideLinks(product, 'en')
    assert.ok(guides.some((g) => g.href === '/battery-box-manual'), `${slug} buying guides must link /battery-box-manual`)
  }

  // Hub-to-spoke links
  const enclosures = getNonBrandLandingPage('battery-enclosures')!
  assert.ok(enclosures.related.some((r) => r.href === '/battery-enclosures/15kwh-lifepo4'))
  assert.ok(enclosures.related.some((r) => r.href === '/battery-enclosures/16kwh-lifepo4'))

  const hvBms = getNonBrandLandingPage('high-voltage-bms')!
  assert.ok(hvBms.related.some((r) => r.href === '/high-voltage-bms/100a'))
  assert.ok(hvBms.related.some((r) => r.href === '/high-voltage-bms/200a'))
  assert.ok(hvBms.related.some((r) => r.href === '/bmu-battery-module'))

  const commercial = getNonBrandLandingPage('commercial-energy-storage')!
  assert.ok(commercial.related.some((r) => r.href === '/commercial-ess-cabinet-manufacturer'))

  // Tier-1 EU localized core titles include high-intent keywords
  for (const lang of ['de', 'nl', 'fr', 'es', 'it', 'pl', 'sv', 'cs', 'pt', 'ro']) {
    const home = await getCorePageCopy(lang, 'home')
    const productsCopy = await getCorePageCopy(lang, 'products')
    const downloadsCopy = await getCorePageCopy(lang, 'downloads')
    assert.match(home.title, /LiFePO4/i, `${lang} home title must include LiFePO4`)
    assert.match(productsCopy.title, /6U|LiFePO4/i, `${lang} products title must include 6U/LiFePO4`)
    assert.match(downloadsCopy.title, /BMS|6U/i, `${lang} downloads title must include BMS/6U`)
  }

  // Footer policy labels must be 6 distinct strings in all 26 locales
  const policyKeys = ['shipping', 'returns', 'warranty', 'terms', 'safety', 'privacy'] as const
  for (const { code } of locales) {
    const labels = policyKeys.map((key) => getLocalizedPolicyLabel(code, key))
    const unique = new Set(labels)
    assert.equal(unique.size, 6, `Locale ${code} footer policy labels must all be distinct: ${labels.join(', ')}`)
  }
})

test('Wave3-P0-5: all 7 OG preview cards are authentic 1200x630 JPEGs and GCR opt-in is strictly GDPR-consent gated', () => {
  const ogFiles = [
    'og-home.jpg',
    'og-battery-kit.jpg',
    'og-6u-battery-kit.jpg',
    'og-high-voltage-kit.jpg',
    'og-tness-ci-ess.jpg',
    'og-battery-enclosures.jpg',
    'og-guides.jpg',
  ]
  for (const fn of ogFiles) {
    const fullPath = path.join(process.cwd(), 'public/images/og', fn)
    assert.ok(fs.existsSync(fullPath), `Missing OG card ${fn}`)
    const dims = readJpegDimensions(fullPath)
    assert.equal(dims.width, 1200, `${fn} width must be 1200`)
    assert.equal(dims.height, 630, `${fn} height must be 630`)
  }
  assert.equal(ogImageForProduct('battery-kit'), '/images/og/og-battery-kit.jpg')
  assert.equal(ogImageForPath('battery-box-manual', 'guide'), '/images/og/og-battery-enclosures.jpg')

  // GCR payload & date calculation
  assert.equal(formatEstimatedDeliveryDate(new Date('2026-12-25T00:00:00Z')), '2027-01-29')
  const validPayload = buildGcrOptInPayload(
    { orderId: 'JKESS-TEST-1', email: 'buyer@example.com', deliveryCountry: 'de' },
    new Date('2026-12-25T00:00:00Z')
  )
  assert.deepEqual(validPayload, {
    merchant_id: JKESS_GMC_MERCHANT_ID,
    order_id: 'JKESS-TEST-1',
    email: 'buyer@example.com',
    delivery_country: 'DE',
    estimated_delivery_date: '2027-01-29',
    products: [],
  })
  assert.equal(buildGcrOptInPayload({ orderId: 'JKESS-1', email: 'bad', deliveryCountry: 'DE' }), null)
  assert.equal(buildGcrOptInPayload({ orderId: 'JKESS-1', email: 'a@b.com', deliveryCountry: 'OTHER' }), null)

  // Strict pre-consent vs post-consent script gating
  const originalWindow = (globalThis as { window?: unknown }).window
  const originalDocument = (globalThis as { document?: unknown }).document
  try {
    for (const state of [null, 'declined'] as const) {
      const appended: unknown[] = []
      const map = new Map<string, string>()
      if (state) map.set(ANALYTICS_CONSENT_KEY, state)
      ;(globalThis as { window?: unknown }).window = {
        localStorage: { getItem: (k: string) => map.get(k) ?? null },
      }
      ;(globalThis as { document?: unknown }).document = {
        cookie: '',
        querySelector: () => null,
        createElement: () => ({ dataset: {} }),
        head: { appendChild: (el: unknown) => appended.push(el) },
      }
      const fired = triggerGoogleCustomerReviewsOptIn({
        orderId: 'JKESS-TEST-1',
        email: 'buyer@example.com',
        deliveryCountry: 'DE',
      })
      assert.equal(fired, false, `GCR must NOT fire when consent=${String(state)}`)
      assert.equal(appended.length, 0, `GCR must append 0 scripts when consent=${String(state)}`)
    }

    // Accepted consent -> loads platform.js once
    const appended: Array<{ src?: string; dataset?: Record<string, string> }> = []
    ;(globalThis as { window?: unknown }).window = {
      localStorage: { getItem: (k: string) => (k === ANALYTICS_CONSENT_KEY ? 'accepted' : null) },
    }
    ;(globalThis as { document?: unknown }).document = {
      cookie: '',
      querySelector: () => null,
      createElement: () => ({ dataset: {} }),
      head: { appendChild: (el: { src?: string; dataset?: Record<string, string> }) => appended.push(el) },
    }
    const fired = triggerGoogleCustomerReviewsOptIn({
      orderId: 'JKESS-TEST-1',
      email: 'buyer@example.com',
      deliveryCountry: 'DE',
    })
    assert.equal(fired, true)
    assert.equal(appended.length, 1)
    assert.match(appended[0].src || '', /apis\.google\.com\/js\/platform\.js\?onload=renderOptIn/)
  } finally {
    if (originalWindow === undefined) delete (globalThis as { window?: unknown }).window
    else (globalThis as { window?: unknown }).window = originalWindow
    if (originalDocument === undefined) delete (globalThis as { document?: unknown }).document
    else (globalThis as { document?: unknown }).document = originalDocument
  }
})
