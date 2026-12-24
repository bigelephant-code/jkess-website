import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { getPathMatch } from 'next/dist/shared/lib/router/utils/path-match'
import nextConfig from '../next.config'
import sitemap from '../src/app/sitemap'
import { GET as getMerchantFeed } from '../src/app/merchant-feed.xml/route'
import { createGtagFunction } from '../src/lib/analytics'
import { resolveNonBrandBreadcrumbItems } from '../src/lib/breadcrumbs'
import { getCorePageCopy, type CoreLocalizedPageKey } from '../src/lib/core-page-metadata'
import { localizeNonBrandLandingPage, nonBrandLandingPages } from '../src/lib/non-brand-pages'
import { localizeSpecificationLandingPage, localizeTechnicalGuide } from '../src/lib/flagship-localizations'
import { buildPolicyMetadata } from '../src/lib/policy-metadata'
import { getLocalizedProductPageContent } from '../src/lib/product-localizations'
import { buildProductSchemaGraph } from '../src/lib/product-structured-data'
import { products } from '../src/lib/products'
import { specificationLandingPages } from '../src/lib/specification-pages'
import { jkessOrganization } from '../src/lib/structured-data'
import { getTechnicalGuide, technicalGuides } from '../src/lib/technical-guides'
import { buildTechnicalGuideMetadata } from '../src/components/TechnicalGuideArticle'
import { buildSpecificationMetadata } from '../src/components/SpecificationLandingPage'
import {
  buildPageMetadata,
  nonBrandPageIndexableSeoLocales,
  productIndexableSeoLocales,
} from '../src/lib/seo'
import { locales } from '../src/i18n/config'

const localeCodes = new Set<string>(locales.map((l) => l.code))

function parseUrlLocaleAndPath(url: string): { lang: string; routePath: string } {
  const pathname = new URL(url).pathname
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length > 0 && localeCodes.has(segments[0])) {
    const rest = `/${segments.slice(1).join('/')}`
    return { lang: segments[0], routePath: rest === '/' ? '/' : rest }
  }
  return { lang: 'en', routePath: pathname || '/' }
}

async function resolveExpectedTitle(lang: string, routePath: string): Promise<string> {
  const coreMap: Record<string, CoreLocalizedPageKey> = {
    '/': 'home',
    '/about': 'about',
    '/products': 'products',
    '/downloads': 'downloads',
    '/contact': 'contact',
  }
  if (routePath in coreMap) {
    return (await getCorePageCopy(lang, coreMap[routePath])).title
  }
  if (routePath === '/authorized-distributors') {
    return lang === 'de'
      ? 'Autorisierte JKESS Händler | Offizielles Verzeichnis'
      : 'Authorized JKESS Distributors | Official Dealer Directory'
  }
  if (routePath.startsWith('/products/')) {
    const slug = routePath.slice('/products/'.length)
    const product = products.find((p) => p.slug === slug)
    assert.ok(product, `Unknown product slug ${slug}`)
    const localized = getLocalizedProductPageContent(product, lang).product
    const fullTitle = `${localized.name} | ${localized.categoryLabel} | JKESS`
    return fullTitle.length > 60 ? `${localized.name} | JKESS` : fullTitle
  }
  if (routePath.startsWith('/guides/')) {
    const slug = routePath.slice('/guides/'.length)
    const guide = technicalGuides.find((g) => g.slug === slug)
    if (guide) return `${localizeTechnicalGuide(guide, lang).seoTitle} | JKESS`
  }
  const trimmed = routePath.replace(/^\//, '')
  const spec = specificationLandingPages.find((p) => p.path === trimmed)
  if (spec) {
    const localizedSpec = localizeSpecificationLandingPage(spec, lang)
    return `${localizedSpec.seoTitle ?? localizedSpec.title} | JKESS`
  }

  const nb = nonBrandLandingPages.find((p) => p.path === trimmed)
  if (nb) {
    const localized = localizeNonBrandLandingPage(nb, lang)
    return `${localized.seoTitle ?? localized.title} | JKESS`
  }

  return `${routePath} (${lang})`
}

test('P0-1: createGtagFunction pushes real [object Arguments] objects into window.dataLayer', () => {
  const dataLayer: unknown[] = []
  const originalWindow = (globalThis as { window?: unknown }).window
  ;(globalThis as { window?: unknown }).window = { dataLayer }

  try {
    const gtag = createGtagFunction()
    gtag('consent', 'default', { analytics_storage: 'denied' })
    gtag('js', new Date('2026-12-13T00:00:00Z'))
    gtag('config', 'G-EKD19QGSMC', { anonymize_ip: true })

    assert.equal(dataLayer.length, 3)
    for (const entry of dataLayer) {
      assert.equal(
        Object.prototype.toString.call(entry),
        '[object Arguments]',
        'Every gtag push must be [object Arguments], never [object Array]'
      )
      assert.equal(Array.isArray(entry), false)
    }
    const first = dataLayer[0] as IArguments
    assert.equal(first[0], 'consent')
    assert.equal(first[1], 'default')
  } finally {
    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window
    } else {
      ;(globalThis as { window?: unknown }).window = originalWindow
    }
  }
})

test('P0-2: public layouts and product routes do not force dynamic no-store while checkout/cart/quotation stay dynamic', () => {
  const langLayout = fs.readFileSync(path.join(process.cwd(), 'src/app/[lang]/layout.tsx'), 'utf8')
  assert.equal(fs.existsSync(path.join(process.cwd(), 'src/app/layout.tsx')), false)
  assert.equal(langLayout.includes('await headers('), false)
  assert.equal(langLayout.includes('cookies('), false)

  for (const productRoute of [
    'src/app/[lang]/products/[slug]/page.tsx',
    'src/app/[lang]/products/battery-kit/page.tsx',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), productRoute), 'utf8')
    assert.equal(src.includes("dynamic = 'force-dynamic'"), false, `${productRoute} must not be force-dynamic`)
    assert.match(src, /export const revalidate = \d+/, `${productRoute} must export revalidate`)
  }

  for (const dynamicRoute of [
    'src/app/[lang]/checkout/page.tsx',
    'src/app/[lang]/cart/page.tsx',
    'src/app/quotation/route.ts',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), dynamicRoute), 'utf8')
    assert.match(src, /export const dynamic = ['"]force-dynamic['"]/, `${dynamicRoute} must stay force-dynamic`)
  }
})

test('P0-3: zero /images/6u-battery-kit references remain and next.config rewrites legacy path to /images/6u-kit', async () => {
  assert.ok(fs.existsSync(path.join(process.cwd(), 'public/images/6u-kit/1.webp')))
  assert.equal(fs.existsSync(path.join(process.cwd(), 'src/app/images/6u-battery-kit/1.webp/route.ts')), false)

  const srcRoot = path.join(process.cwd(), 'src')
  const entries = fs.readdirSync(srcRoot, { recursive: true, withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile()) continue
    const full = path.join(entry.parentPath, entry.name)
    const content = fs.readFileSync(full, 'utf8')
    assert.equal(
      content.includes('/images/6u-battery-kit/'),
      false,
      `Found stale /images/6u-battery-kit/ reference in ${full}`
    )
  }

  assert.equal(typeof nextConfig.rewrites, 'function')
  const rewrites = await nextConfig.rewrites!()
  const rules = Array.isArray(rewrites) ? rewrites : (rewrites.beforeFiles ?? [])
  const match = rules.find(
    (rule) =>
      rule.source === '/images/6u-battery-kit/:path*' &&
      rule.destination === '/images/6u-kit/:path*'
  )
  assert.ok(match, 'next.config.ts must rewrite /images/6u-battery-kit/:path* to /images/6u-kit/:path*')
})

test('P1-1: sitemap has zero duplicate titles per locale, zero English-fallback non-EN entries, and 100% reciprocal hreflang', async () => {
  const entries = sitemap()
  const urlSet = new Set(entries.map((entry) => entry.url))
  const entryByUrl = new Map(entries.map((entry) => [entry.url, entry]))

  // Must preserve key English and genuinely localized traffic URLs
  for (const requiredUrl of [
    'https://www.jkesstech.com/',
    'https://www.jkesstech.com/de',
    'https://www.jkesstech.com/de/products',
    'https://www.jkesstech.com/de/products/6u-battery-kit',
    'https://www.jkesstech.com/de/products/battery-kit',
    'https://www.jkesstech.com/nl/products/battery-kit',
    'https://www.jkesstech.com/de/authorized-distributors',
    'https://www.jkesstech.com/guides/bcu-vs-bmu',
    'https://www.jkesstech.com/commercial-ess-cabinet-manufacturer',
  ]) {
    assert.ok(urlSet.has(requiredUrl), `Expected sitemap to include ${requiredUrl}`)
  }

  // Must exclude English-fallback and template-collapsed non-EN URLs
  for (const excludedUrl of [
    'https://www.jkesstech.com/hr/shipping-policy',
    'https://www.jkesstech.com/de/shipping-policy',
    'https://www.jkesstech.com/cs/guides/bcu-vs-bmu',
    'https://www.jkesstech.com/cs/products/high-voltage-kit',
    'https://www.jkesstech.com/de/applications/factory-energy-storage-system',
    'https://www.jkesstech.com/de/battery-enclosures/15kwh-lifepo4',
    'https://www.jkesstech.com/sv/europe/portugal-lifepo4-battery-kit',
  ]) {
    assert.equal(urlSet.has(excludedUrl), false, `Expected sitemap to exclude ${excludedUrl}`)
  }

  const titlesByLocale = new Map<string, Map<string, string>>()

  for (const entry of entries) {
    const { lang, routePath } = parseUrlLocaleAndPath(entry.url)
    const title = await resolveExpectedTitle(lang, routePath)

    if (!titlesByLocale.has(lang)) titlesByLocale.set(lang, new Map())
    const seen = titlesByLocale.get(lang)!
    assert.equal(
      seen.has(title),
      false,
      `Duplicate title "${title}" in locale "${lang}" for ${entry.url} and ${seen.get(title)}`
    )
    seen.set(title, entry.url)

    if (lang !== 'en') {
      const enTitle = await resolveExpectedTitle('en', routePath)
      assert.notEqual(
        title,
        enTitle,
        `Non-EN sitemap URL ${entry.url} must not fall back to identical English title "${enTitle}"`
      )
    }

    // 100% reciprocal hreflang verification
    const languages = entry.alternates?.languages as Record<string, string> | undefined
    assert.ok(languages, `Expected alternates.languages on ${entry.url}`)
    assert.equal(languages[lang], entry.url, `Self hreflang mismatch on ${entry.url}`)
    assert.ok(languages['x-default'], `Missing x-default hreflang on ${entry.url}`)

    for (const [altLang, altUrl] of Object.entries(languages)) {
      if (altLang === 'x-default') {
        assert.ok(urlSet.has(altUrl), `x-default target ${altUrl} not in sitemap`)
        continue
      }
      assert.ok(urlSet.has(altUrl), `hreflang ${altLang} target ${altUrl} not in sitemap`)
      const peer = entryByUrl.get(altUrl)
      assert.deepEqual(
        peer?.alternates?.languages,
        languages,
        `Non-reciprocal hreflang cluster between ${entry.url} and ${altUrl}`
      )
    }
  }

  // Non-indexable fallback routes emit noindex, follow + EN canonical
  const dePolicy = buildPolicyMetadata('de', 'shipping-policy')
  assert.equal((dePolicy.robots as { index: boolean; follow: boolean }).index, false)
  assert.equal((dePolicy.robots as { index: boolean; follow: boolean }).follow, true)
  assert.equal(dePolicy.alternates?.canonical, 'https://www.jkesstech.com/shipping-policy')

  const csGuide = buildTechnicalGuideMetadata(getTechnicalGuide('bcu-vs-bmu')!, 'cs')
  assert.equal((csGuide.robots as { index: boolean; follow: boolean }).index, false)
  assert.equal(csGuide.alternates?.canonical, 'https://www.jkesstech.com/guides/bcu-vs-bmu')

  const plGuide = buildTechnicalGuideMetadata(getTechnicalGuide('bcu-vs-bmu')!, 'pl')
  assert.equal((plGuide.robots as { index: boolean; follow: boolean }).index, true)
  assert.equal(plGuide.alternates?.canonical, 'https://www.jkesstech.com/pl/guides/bcu-vs-bmu')

  const deSpec = buildSpecificationMetadata(specificationLandingPages[0], 'de')
  assert.equal((deSpec.robots as { index: boolean; follow: boolean }).index, false)
  assert.equal(deSpec.alternates?.canonical, `https://www.jkesstech.com/${specificationLandingPages[0].path}`)

  const csHvProduct = buildPageMetadata({
    lang: 'cs',
    path: '/products/high-voltage-kit',
    title: 'High Voltage Kit | JKESS',
    description: 'Test',
    indexableLocales: productIndexableSeoLocales('high-voltage-kit'),
  })
  assert.equal((csHvProduct.robots as { index: boolean; follow: boolean }).index, false)
  assert.equal(csHvProduct.alternates?.canonical, 'https://www.jkesstech.com/products/high-voltage-kit')

  assert.deepEqual(nonBrandPageIndexableSeoLocales('applications/factory-energy-storage-system'), ['en'])
  assert.ok(nonBrandPageIndexableSeoLocales('europe/germany-lifepo4-battery-kit').includes('de'))
})

test('P1-2: shop products emit ProductGroup + hasVariant matching /merchant-feed.xml 1-to-1 and zero invalid Schema types', async () => {
  const expectedPricesBySlug: Record<string, string[]> = {
    'battery-kit': ['400.00', '300.00', '599.00'],
    '6u-battery-kit': ['499.00', '280.00', '599.00'],
    'high-voltage-kit': ['1020.00', '390.00', '1180.00', '420.00'],
  }

  const schemaSkus = new Map<string, string>()

  for (const product of products) {
    const graph = buildProductSchemaGraph(product, 'en', 500)
    const raw = JSON.stringify(graph)
    assert.equal(raw.includes('AggregateOffer'), false, `${product.slug} must not emit AggregateOffer`)
    assert.equal(raw.includes('aggregateRating'), false, `${product.slug} must not fabricate aggregateRating`)
    assert.equal(raw.includes('MerchantShippingPolicy'), false)

    const primary = graph['@graph'][0] as Record<string, unknown>
    if (product.type === 'shop') {
      assert.equal(primary['@type'], 'ProductGroup')
      assert.equal(primary.productGroupID, product.slug)
      const variants = primary.hasVariant as Array<Record<string, unknown>>
      assert.equal(variants.length, expectedPricesBySlug[product.slug].length)
      assert.deepEqual(
        variants.map((v) => (v.offers as Record<string, unknown>).price),
        expectedPricesBySlug[product.slug]
      )
      for (const variant of variants) {
        assert.equal(variant['@type'], 'Product')
        assert.equal(variant.inProductGroupWithID, product.slug)
        const offer = variant.offers as Record<string, unknown>
        assert.equal(offer['@type'], 'Offer')
        assert.equal(offer.priceCurrency, 'USD')
        assert.equal(offer.availability, 'https://schema.org/InStock')
        assert.ok(Array.isArray(offer.shippingDetails))
        schemaSkus.set(String(variant.sku), product.slug)
      }
    } else {
      assert.equal(primary['@type'], 'Service')
      assert.equal(primary.offers, undefined)
    }
  }

  assert.equal(schemaSkus.size, 10)
  assert.equal(jkessOrganization['@type'], 'Organization')

  // Verify /merchant-feed.xml 1-to-1 SKU + item_group_id + handling/transit times
  const feedResponse = getMerchantFeed()
  const xml = await feedResponse.text()
  const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map((m) => m[1])
  assert.equal(items.length, 10)

  for (const item of items) {
    const id = item.match(/<g:id>([^<]+)<\/g:id>/)?.[1]
    const groupId = item.match(/<g:item_group_id>([^<]+)<\/g:item_group_id>/)?.[1]
    assert.ok(id && groupId)
    assert.equal(schemaSkus.get(id), groupId, `Feed item ${id} must match ProductGroup ${groupId}`)
    assert.match(item, /<g:identifier_exists>no<\/g:identifier_exists>/)
    assert.match(item, /<g:min_handling_time>1<\/g:min_handling_time>/)
    assert.match(item, /<g:max_handling_time>3<\/g:max_handling_time>/)
    assert.match(item, /<g:min_transit_time>7<\/g:min_transit_time>/)
    assert.match(item, /<g:max_transit_time>35<\/g:max_transit_time>/)
  }
})

test('P1-3: ghost hub routes return 301 redirects and breadcrumbs never emit dead /applications, /guides, or /solutions URLs', async () => {
  assert.equal(typeof nextConfig.redirects, 'function')
  const redirects = await nextConfig.redirects!()

  const ghostPaths = [
    '/applications',
    '/guides',
    '/solutions',
    '/quote-preparation',
    '/lt/applications',
    '/hr/guides',
    '/sv/solutions',
    '/de/quote-preparation',
  ]

  for (const ghostPath of ghostPaths) {
    const matched = redirects.find((rule) => getPathMatch(rule.source)(ghostPath))
    assert.ok(matched, `Expected 301 redirect rule matching ${ghostPath}`)
    assert.equal(matched.statusCode, 301, `Expected HTTP 301 for ${ghostPath}`)
    assert.ok(
      ['/commercial-energy-storage', '/news', '/shipping-quote'].includes(matched.destination),
      `Unexpected destination ${matched.destination} for ${ghostPath}`
    )
  }

  const deadPaths = new Set(['/applications', '/guides', '/solutions', '/quote-preparation'])
  for (const page of nonBrandLandingPages) {
    for (const lang of ['en', 'de', 'lt']) {
      const items = resolveNonBrandBreadcrumbItems(page, lang)
      for (const item of items) {
        const pathname = new URL(item.item).pathname
        const stripped = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/'
        assert.equal(
          deadPaths.has(stripped),
          false,
          `Breadcrumb on ${lang}/${page.path} must not emit dead URL ${item.item}`
        )
      }
    }
  }
})
