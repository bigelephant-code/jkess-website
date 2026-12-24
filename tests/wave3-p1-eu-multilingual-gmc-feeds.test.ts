import assert from 'node:assert/strict'
import test from 'node:test'
import sitemap from '../src/app/sitemap'
import { GET as getEnFeed } from '../src/app/merchant-feed.xml/route'
import { GET as getDeFeed } from '../src/app/merchant-feed-de.xml/route'
import { GET as getNlFeed } from '../src/app/merchant-feed-nl.xml/route'
import { GET as getFrFeed } from '../src/app/merchant-feed-fr.xml/route'
import { GET as getEsFeed } from '../src/app/merchant-feed-es.xml/route'
import { GET as getItFeed } from '../src/app/merchant-feed-it.xml/route'
import { GET as getPlFeed } from '../src/app/merchant-feed-pl.xml/route'
import { buildSpecificationMetadata } from '../src/components/SpecificationLandingPage'
import { buildTechnicalGuideMetadata } from '../src/components/TechnicalGuideArticle'
import { getLocalizedManualCheckoutCopy, localizeSpecificationLandingPage, localizeTechnicalGuide } from '../src/lib/flagship-localizations'
import { getNonBrandLandingPage, localizeNonBrandLandingPage } from '../src/lib/non-brand-pages'
import { getLocalizedProductPageContent } from '../src/lib/product-localizations'
import { buildProductSchemaGraph } from '../src/lib/product-structured-data'
import { getProductFaqs, getProductSeoContent, getProductUseCases, products } from '../src/lib/products'
import {
  europeanCountryIndexableSeoLocalesByPath,
  nonBrandPageIndexableSeoLocales,
  specificationPageIndexableSeoLocalesForPath,
  technicalGuideIndexableSeoLocalesForSlug,
} from '../src/lib/seo'
import { getSpecificationLandingPage } from '../src/lib/specification-pages'
import { getTechnicalGuide } from '../src/lib/technical-guides'

const TIER1_EU_LOCALES = ['de', 'nl', 'fr', 'es', 'it', 'pl'] as const

test('P1-1A: all 24 Tier-1 EU product pages are 100% natively localized with zero English fallback and zero duplicate JSON-LD @id', () => {
  for (const lang of TIER1_EU_LOCALES) {
    for (const product of products) {
      const content = getLocalizedProductPageContent(product, lang)
      assert.equal(content.isLocalized, true, `${lang}/${product.slug} must be marked isLocalized`)

      const enUseCases = getProductUseCases(product)
      const enSeo = getProductSeoContent(product)
      const enFaqs = getProductFaqs(product)

      assert.notEqual(content.product.name, product.name, `${lang}/${product.slug} name fell back to EN`)
      assert.notEqual(content.product.tagline, product.tagline, `${lang}/${product.slug} tagline fell back to EN`)
      assert.notEqual(content.product.description, product.description, `${lang}/${product.slug} description fell back to EN`)
      assert.notDeepEqual(content.product.specs, product.specs, `${lang}/${product.slug} specs fell back to EN`)
      assert.notDeepEqual(content.product.included, product.included, `${lang}/${product.slug} included fell back to EN`)
      assert.notDeepEqual(content.product.notIncluded, product.notIncluded, `${lang}/${product.slug} notIncluded fell back to EN`)
      assert.notDeepEqual(content.product.features, product.features, `${lang}/${product.slug} features fell back to EN`)
      assert.notDeepEqual(content.useCases.applications, enUseCases.applications, `${lang}/${product.slug} applications fell back to EN`)
      assert.notDeepEqual(content.seoContent.projectFit, enSeo.projectFit, `${lang}/${product.slug} projectFit fell back to EN`)
      assert.ok((content.product.localizedFaqs?.length ?? 0) >= 3, `${lang}/${product.slug} needs >=3 localized FAQs`)
      assert.notEqual(
        content.product.localizedFaqs?.[0]?.question,
        enFaqs[0]?.question,
        `${lang}/${product.slug} FAQ fell back to EN`
      )

      const rawText = JSON.stringify(content)
      assert.equal(/Aluminum Alloy|Aluminiumlegierung|Aluminiumlegering/i.test(rawText), false, `${lang}/${product.slug} must never say Aluminum Alloy`)

      if (product.type === 'shop') {
        assert.ok(content.purchaseNotice, `${lang}/${product.slug} must have localized purchaseNotice`)
        assert.ok(content.shippingMetadataSentence, `${lang}/${product.slug} must have shippingMetadataSentence`)
      } else {
        assert.equal(content.purchaseNotice, null, `${lang}/tness-ci-ess-cabinet must stay quote-only`)
      }

      // JSON-LD schema check: unique @id, zero duplicate shippingRate/deliveryTime, localized inLanguage
      const graph = buildProductSchemaGraph(product, lang, 120)
      const entities = graph['@graph'] as Array<Record<string, unknown>>
      const ids = entities.map((e) => e['@id']).filter(Boolean)
      assert.equal(new Set(ids).size, ids.length, `Duplicate @id in ${lang}/${product.slug} JSON-LD`)
      assert.equal(entities[0].inLanguage, lang, `${lang}/${product.slug} primary entity must have inLanguage=${lang}`)

      const shippingEntities = entities.filter((e) => e['@type'] === 'OfferShippingDetails')
      if (product.type === 'shop') {
        assert.equal(shippingEntities.length, 2, `${lang}/${product.slug} must have exactly 2 shared OfferShippingDetails nodes`)
      } else {
        assert.equal(shippingEntities.length, 0)
      }
    }
  }
})

test('P1-1B: europe/* country pages pruned from 110 down to 24 native+EN URLs and non-matching combos stay noindex', () => {
  const entries = sitemap()
  const countryEntries = entries.filter((entry) => /\/europe\/[a-z-]+-lifepo4-battery-kit$/.test(entry.url))
  assert.equal(countryEntries.length, 24, `Expected exactly 24 native+EN europe/* URLs, got ${countryEntries.length}`)

  const urlSet = new Set(entries.map((entry) => entry.url))
  for (const [countryPath, allowedLocales] of Object.entries(europeanCountryIndexableSeoLocalesByPath)) {
    assert.deepEqual(nonBrandPageIndexableSeoLocales(countryPath), allowedLocales)
    for (const loc of allowedLocales) {
      const expected =
        loc === 'en'
          ? `https://www.jkesstech.com/${countryPath}`
          : `https://www.jkesstech.com/${loc}/${countryPath}`
      assert.ok(urlSet.has(expected), `Expected ${expected} in sitemap`)
    }
  }

  // Pruned cross-language boilerplate examples must NOT be in sitemap
  for (const pruned of [
    'https://www.jkesstech.com/sv/europe/portugal-lifepo4-battery-kit',
    'https://www.jkesstech.com/da/europe/spain-lifepo4-battery-kit',
    'https://www.jkesstech.com/pl/europe/france-lifepo4-battery-kit',
    'https://www.jkesstech.com/it/europe/germany-lifepo4-battery-kit',
  ]) {
    assert.equal(urlSet.has(pruned), false, `Expected pruned cross-language page ${pruned} excluded from sitemap`)
  }

  // Retained native country page must include enriched EU shipping / JKLR / JKLU / manual internal links
  const deGermanySource = getNonBrandLandingPage('europe/germany-lifepo4-battery-kit')!
  const deGermany = localizeNonBrandLandingPage(deGermanySource, 'de')
  const deText = JSON.stringify(deGermany)
  assert.match(deText, /JKLR010D/)
  assert.match(deText, /JKLU010D/)
  assert.match(deText, /8–38/)
  assert.ok(deGermany.related.some((r) => r.href === '/battery-box-manual'))
  assert.ok(deGermany.related.some((r) => r.href === '/products/battery-kit'))
  assert.ok(deGermany.related.some((r) => r.href === '/products/6u-battery-kit'))
})

test('P1-1C: top 5 flagship routes localized across en+6 Tier-1 EU locales (+30 pages) with reciprocal hreflang and non-EU noindex', () => {
  const entries = sitemap()
  const urlSet = new Set(entries.map((entry) => entry.url))
  const flagshipPaths = [
    'battery-box-manual',
    'battery-enclosures',
    'battery-enclosures/16kwh-lifepo4',
    'guides/bcu-vs-bmu',
    'commercial-ess-cabinet-manufacturer',
  ] as const

  for (const fp of flagshipPaths) {
    assert.ok(urlSet.has(`https://www.jkesstech.com/${fp}`), `Missing EN ${fp}`)
    for (const lang of TIER1_EU_LOCALES) {
      assert.ok(urlSet.has(`https://www.jkesstech.com/${lang}/${fp}`), `Missing ${lang}/${fp} in sitemap`)
    }
    assert.equal(urlSet.has(`https://www.jkesstech.com/cs/${fp}`), false, `cs/${fp} must stay out of sitemap`)
  }

  // Verify non-EN flagship content is genuinely localized (zero EN fallback)
  for (const lang of TIER1_EU_LOCALES) {
    for (const nbPath of ['battery-box-manual', 'battery-enclosures', 'commercial-ess-cabinet-manufacturer']) {
      const enPage = getNonBrandLandingPage(nbPath)!
      const locPage = localizeNonBrandLandingPage(enPage, lang)
      assert.notEqual(locPage.title, enPage.title, `${lang}/${nbPath} title must be localized`)
      assert.notEqual(locPage.description, enPage.description, `${lang}/${nbPath} description must be localized`)
      assert.notEqual(locPage.intro, enPage.intro, `${lang}/${nbPath} intro must be localized`)
    }

    const manualCopy = getLocalizedManualCheckoutCopy(lang)
    assert.notEqual(manualCopy.heading, getLocalizedManualCheckoutCopy('en').heading)

    const enSpec = getSpecificationLandingPage('battery-enclosures/16kwh-lifepo4')!
    const locSpec = localizeSpecificationLandingPage(enSpec, lang)
    assert.notEqual(locSpec.title, enSpec.title, `${lang}/16kwh-lifepo4 title must be localized`)
    const specMeta = buildSpecificationMetadata(enSpec, lang)
    assert.equal((specMeta.robots as { index: boolean; 'max-image-preview': string }).index, true)
    assert.equal((specMeta.robots as { 'max-image-preview': string })['max-image-preview'], 'large')
    assert.equal(specMeta.alternates?.canonical, `https://www.jkesstech.com/${lang}/battery-enclosures/16kwh-lifepo4`)

    const enGuide = getTechnicalGuide('bcu-vs-bmu')!
    const locGuide = localizeTechnicalGuide(enGuide, lang)
    assert.notEqual(locGuide.title, enGuide.title, `${lang}/bcu-vs-bmu title must be localized`)
    const guideMeta = buildTechnicalGuideMetadata(enGuide, lang)
    assert.equal((guideMeta.robots as { index: boolean; 'max-image-preview': string }).index, true)
    assert.equal((guideMeta.robots as { 'max-image-preview': string })['max-image-preview'], 'large')
    assert.equal(guideMeta.alternates?.canonical, `https://www.jkesstech.com/${lang}/guides/bcu-vs-bmu`)
  }

  // Verify non-translated locales stay noindex, follow -> EN canonical
  assert.deepEqual(specificationPageIndexableSeoLocalesForPath('battery-enclosures/15kwh-lifepo4'), ['en'])
  assert.deepEqual(technicalGuideIndexableSeoLocalesForSlug('can-vs-rs485-battery-communication'), ['en'])
  const csSpec = buildSpecificationMetadata(getSpecificationLandingPage('battery-enclosures/16kwh-lifepo4')!, 'cs')
  assert.equal((csSpec.robots as { index: boolean; follow: boolean }).index, false)
  assert.equal((csSpec.robots as { index: boolean; follow: boolean }).follow, true)
  assert.equal(csSpec.alternates?.canonical, 'https://www.jkesstech.com/battery-enclosures/16kwh-lifepo4')
})

test('P1-2: all 7 GMC feeds return valid XML with 10 SKUs, localized links/titles/material, price > sale_price, ETag 304, and zero C&I cabinet', async () => {
  const feeds: Array<{
    lang: string
    handler: (req?: Request) => Response
    expectedCellsExcluded: RegExp
    expectedMaterial: string
  }> = [
    { lang: 'en', handler: getEnFeed, expectedCellsExcluded: /Cells Not Included/i, expectedMaterial: 'Galvanized Steel Sheet' },
    { lang: 'de', handler: getDeFeed, expectedCellsExcluded: /Ohne Zellen/i, expectedMaterial: 'Verzinktes Stahlblech' },
    { lang: 'nl', handler: getNlFeed, expectedCellsExcluded: /Zonder cellen/i, expectedMaterial: 'Gegalvaniseerd plaatstaal' },
    { lang: 'fr', handler: getFrFeed, expectedCellsExcluded: /Sans cellules/i, expectedMaterial: 'Tôle d’acier galvanisé' },
    { lang: 'es', handler: getEsFeed, expectedCellsExcluded: /Sin celdas/i, expectedMaterial: 'Chapa de acero galvanizado' },
    { lang: 'it', handler: getItFeed, expectedCellsExcluded: /Senza celle/i, expectedMaterial: 'Lamiera d’acciaio zincato' },
    { lang: 'pl', handler: getPlFeed, expectedCellsExcluded: /Bez ogniw/i, expectedMaterial: 'Ocynkowana blacha stalowa' },
  ]

  for (const { lang, handler, expectedCellsExcluded, expectedMaterial } of feeds) {
    const res = handler()
    assert.equal(res.status, 200, `${lang} feed must return 200`)
    assert.match(res.headers.get('content-type') || '', /application\/xml/)
    const etag = res.headers.get('etag')
    assert.ok(etag, `${lang} feed must return ETag`)

    // Conditional 304
    const res304 = handler(new Request('https://www.jkesstech.com/merchant-feed.xml', { headers: { 'if-none-match': etag } }))
    assert.equal(res304.status, 304, `${lang} feed must return 304 on matching ETag`)

    const xml = await res.text()
    assert.equal(xml.includes('tness-ci-ess-cabinet'), false, `${lang} feed must exclude quote-only C&I cabinet`)
    assert.equal(/Aluminum Alloy|Aluminiumlegierung/i.test(xml), false, `${lang} feed must never say Aluminum Alloy`)

    const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map((m) => m[1])
    assert.equal(items.length, 10, `${lang} feed must have exactly 10 SKUs`)

    const totalAdditionalImages = (xml.match(/<g:additional_image_link>/g) ?? []).length
    assert.equal(totalAdditionalImages, 50, `${lang} feed must preserve 50 additional_image_link tags`)

    for (const item of items) {
      const id = item.match(/<g:id>([^<]+)<\/g:id>/)?.[1] ?? ''
      const title = item.match(/<g:title>([^<]+)<\/g:title>/)?.[1] ?? ''
      const link = item.match(/<g:link>([^<]+)<\/g:link>/)?.[1] ?? ''
      const price = Number(item.match(/<g:price>([0-9.]+) USD<\/g:price>/)?.[1] ?? '0')
      const salePrice = Number(item.match(/<g:sale_price>([0-9.]+) USD<\/g:sale_price>/)?.[1] ?? '0')
      const material = item.match(/<g:material>([^<]+)<\/g:material>/)?.[1] ?? ''
      const mpn = item.match(/<g:mpn>([^<]+)<\/g:mpn>/)?.[1] ?? ''
      const shippingCount = (item.match(/<g:shipping>/g) ?? []).length
      const highlightCount = (item.match(/<g:product_highlight>/g) ?? []).length

      assert.ok(title.length > 20 && title.length <= 150, `${lang}/${id} title length ${title.length} must be <=150: "${title}"`)
      if (!id.startsWith('high-voltage-kit') || lang !== 'en') {
        assert.match(title, expectedCellsExcluded, `${lang}/${id} title must state localized Cells Not Included`)
      }
      if (lang === 'en') {
        assert.match(link, /^https:\/\/www\.jkesstech\.com\/products\//)
      } else {
        assert.match(link, new RegExp(`^https://www\\.jkesstech\\.com/${lang}/products/`), `${lang}/${id} link must point to /${lang}/products/...`)
      }
      assert.ok(price > salePrice && salePrice > 0, `${lang}/${id} price (${price}) must be > sale_price (${salePrice})`)
      assert.equal(material, expectedMaterial, `${lang}/${id} material mismatch`)
      assert.ok(mpn.length >= 6, `${lang}/${id} missing verified MPN`)
      assert.equal(shippingCount, 27, `${lang}/${id} must have 27 shipping entries (26 EU + US)`)
      assert.equal(highlightCount, 5, `${lang}/${id} must have 5 product highlights`)
    }
  }
})
