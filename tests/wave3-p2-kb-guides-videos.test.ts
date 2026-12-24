import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import sitemap from '../src/app/sitemap'
import { GET as getLlmsTxt } from '../src/app/llms.txt/route'
import { GET as getLlmsFullTxt } from '../src/app/llms-full.txt/route'
import { downloadFiles, featured2026Downloads } from '../src/lib/downloads'
import { getTechnicalGuide, technicalGuides } from '../src/lib/technical-guides'
import { buildGuideSchemaGraph, buildTechnicalGuideMetadata } from '../src/components/TechnicalGuideArticle'
import { buildProductSchemaGraph } from '../src/lib/product-structured-data'
import { getProductBySlug, products } from '../src/lib/products'
import { officialVideos, getVideosForProductSlug } from '../src/lib/videos'

const PUBLIC_DIR = path.join(process.cwd(), 'public')

const NEW_GUIDE_SLUGS = [
  'jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide',
  'jkess-battery-kit-inverter-can-rs485-setup',
  '1000v-high-voltage-stackable-ess-architecture',
  'eu-us-battery-kit-shipping-customs-compliance-faq',
] as const

test('P2-1A: all 2026 official datasheets, selection guides, and 1000V manual exist on disk with clean model metadata and zero broken legacy downloads', () => {
  assert.ok(featured2026Downloads.length >= 11, `Expected >=11 featured 2026 downloads, got ${featured2026Downloads.length}`)

  // Every listed download file exists on disk
  for (const file of downloadFiles) {
    const diskPath = path.join(PUBLIC_DIR, file.url.replace(/^\//, ''))
    assert.ok(fs.existsSync(diskPath), `Missing download file on disk: ${file.url}`)
    const size = fs.statSync(diskPath).size
    assert.ok(size > 10_000, `Download file unexpectedly tiny (${size} bytes): ${file.url}`)
  }

  // Every required model code appears in featured 2026 indexable summaries
  const summaryBlob = JSON.stringify(featured2026Downloads)
  for (const model of [
    'JKLU010D',
    'JKLU015D',
    'JKLU020D',
    'JKLR010D',
    'JKLR015D',
    'JKLR020D',
    'HV-BC150',
    'HV-BC250',
    'HV-B6U',
    'BCU-B3',
    'BMU-H5-16',
  ]) {
    assert.ok(summaryBlob.includes(model), `Featured 2026 downloads summary missing model ${model}`)
  }

  // Ensure legacy filenames remain intact on disk
  for (const legacy of [
    '/downloads/Kits/6U-Lithium-Battery-Kit-Specification-3.2.pdf',
    '/downloads/Kits/Roller-Lithium-Battery-Sheet-Metal-Kit-Manual.pdf',
    '/downloads/High-Voltage/BCU-B3-Energy-Storage-Controller-Specification.docx',
    '/downloads/High-Voltage/EMS-E2-Energy-Management-Unit-Specification.pdf',
    '/downloads/High-Voltage/HV-B6U-Slave-Control-Box-Specification-V1.0-20260601.docx',
    '/downloads/High-Voltage/HV-BC250-Specification-20260520.pdf',
  ]) {
    assert.ok(fs.existsSync(path.join(PUBLIC_DIR, legacy.replace(/^\//, ''))), `Legacy download removed: ${legacy}`)
  }

  // Material invariant in HTML summaries
  assert.equal(/Aluminum Alloy/i.test(summaryBlob), false, 'Downloads summary must never claim Aluminum Alloy')
})

test('P2-1B: all 4 new engineering guides have route pages, semantic tables, TechArticle + FAQPage (+ HowTo) JSON-LD, strict hardware/cert invariants, and EN-only indexing', () => {
  assert.equal(technicalGuides.length, 8, `Expected 8 technical guides total (4 existing + 4 new), got ${technicalGuides.length}`)

  for (const slug of NEW_GUIDE_SLUGS) {
    const routeFile = path.join(process.cwd(), 'src', 'app', '[lang]', 'guides', slug, 'page.tsx')
    assert.ok(fs.existsSync(routeFile), `Missing route page for guide: ${slug}`)

    const guide = getTechnicalGuide(slug)
    assert.ok(guide, `Missing guide data for ${slug}`)
    assert.ok(guide.sections.some((s) => Boolean(s.table)), `${slug} must include at least one semantic table`)
    assert.ok(guide.faqs.length >= 4, `${slug} must include >=4 FAQs`)

    // EN metadata is indexable with universal rich preview robots & 1200x630 OG
    const enMeta = buildTechnicalGuideMetadata(guide, 'en')
    const enRobots = enMeta.robots as {
      index: boolean
      follow: boolean
      'max-image-preview': string
      'max-snippet': number
      'max-video-preview': number
    }
    assert.equal(enRobots.index, true, `${slug} EN must be indexable`)
    assert.equal(enRobots['max-image-preview'], 'large')
    assert.equal(enRobots['max-snippet'], -1)
    assert.equal(enRobots['max-video-preview'], -1)
    assert.equal(enMeta.alternates?.canonical, `https://www.jkesstech.com/guides/${slug}`)

    // Non-EN routes must be noindex, follow with canonical to EN
    for (const nonEn of ['de', 'fr', 'cs']) {
      const locMeta = buildTechnicalGuideMetadata(guide, nonEn)
      const locRobots = locMeta.robots as { index: boolean; follow: boolean }
      assert.equal(locRobots.index, false, `${nonEn}/guides/${slug} must be noindex`)
      assert.equal(locRobots.follow, true, `${nonEn}/guides/${slug} must be follow`)
      assert.equal(locMeta.alternates?.canonical, `https://www.jkesstech.com/guides/${slug}`)
    }

    // Schema graph validation
    const graph = buildGuideSchemaGraph(guide, 'en')['@graph'] as Array<Record<string, unknown>>
    assert.ok(graph.some((node) => node['@type'] === 'TechArticle'), `${slug} missing TechArticle`)
    assert.ok(graph.some((node) => node['@type'] === 'FAQPage'), `${slug} missing FAQPage`)
  }

  // Guide 1: JKLU/JKLR pricing, material, cell fitment, epoxy boards, CCS
  const fitmentText = JSON.stringify(getTechnicalGuide('jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide'))
  assert.match(fitmentText, /Galvanized Steel Sheet/)
  assert.match(fitmentText, /Cells Not Included/)
  assert.match(fitmentText, /173\.7 × 71\.7 × 207\.2 mm/)
  assert.match(fitmentText, /\$280\.00/)
  assert.match(fitmentText, /\$499\.00/)
  assert.match(fitmentText, /\$300\.00/)
  assert.match(fitmentText, /\$400\.00/)
  assert.match(fitmentText, /\$599\.00/)
  assert.match(fitmentText, /172 × 204 × 0\.5 mm/)
  assert.match(fitmentText, /360 × 590 × 1\.0 mm/)

  // Guide 2: Verified JK-PB V19 CAN pinout (Pin 4 CANH, Pin 5 CANL) + HowTo + VideoObject
  const canGuide = getTechnicalGuide('jkess-battery-kit-inverter-can-rs485-setup')!
  const canText = JSON.stringify(canGuide)
  assert.match(canText, /Pin 4.*CANH/)
  assert.match(canText, /Pin 5.*CANL/)
  assert.match(canText, /Victron/)
  assert.match(canText, /Deye/)
  assert.match(canText, /Growatt/)
  assert.match(canText, /Solis/)
  assert.match(canText, /Luxpower/)
  assert.match(canText, /GoodWe/)
  const canGraph = buildGuideSchemaGraph(canGuide, 'en')['@graph'] as Array<Record<string, unknown>>
  assert.ok(canGraph.some((n) => n['@type'] === 'HowTo'), 'CAN setup guide must emit HowTo schema')
  assert.ok(canGraph.some((n) => n['@type'] === 'VideoObject'), 'CAN setup guide must emit VideoObject schema')

  // Guide 3: 1000V HV architecture + 3 VideoObjects + HowTo + HV pricing
  const hvGuide = getTechnicalGuide('1000v-high-voltage-stackable-ess-architecture')!
  const hvText = JSON.stringify(hvGuide)
  assert.match(hvText, /HV-BC150/)
  assert.match(hvText, /HV-BC250/)
  assert.match(hvText, /HV-B6U/)
  assert.match(hvText, /BCU-B3/)
  assert.match(hvText, /BMU-H5-16/)
  assert.match(hvText, /\$1,020\.00/)
  assert.match(hvText, /\$1,180\.00/)
  assert.match(hvText, /\$390\.00/)
  assert.match(hvText, /\$420\.00/)
  assert.match(hvText, /1,000 Ω\/V|1000 Ω\/V/)
  const hvGraph = buildGuideSchemaGraph(hvGuide, 'en')['@graph'] as Array<Record<string, unknown>>
  assert.ok(hvGraph.some((n) => n['@type'] === 'HowTo'), 'HV architecture guide must emit HowTo schema')
  assert.equal(hvGraph.filter((n) => n['@type'] === 'VideoObject').length, 3, 'HV guide must emit 3 VideoObjects')

  // Guide 4: EU/US shipping + verified CE-EMC reports + zero Yinbo / IN-POWER certs
  const complianceText = JSON.stringify(getTechnicalGuide('eu-us-battery-kit-shipping-customs-compliance-faq'))
  assert.match(complianceText, /CKEYS250430022/)
  assert.match(complianceText, /HTT202504215ER/)
  assert.match(complianceText, /SZEM260200159901/)
  assert.match(complianceText, /Non-UN3480/)
  assert.match(complianceText, /\$150/)
  assert.equal(/Yinbo|IN-POWER|AE 50655839|AE 50699367/i.test(complianceText), false, 'Must NEVER cite Yinbo/IN-POWER PCS certs as JKESS certs')
})

test('P2-2: all 6 official videos & 16:9 WebP posters exist on disk and emit valid VideoObject JSON-LD on product pages', () => {
  assert.equal(officialVideos.length, 6)
  for (const video of officialVideos) {
    const mp4Path = path.join(PUBLIC_DIR, video.contentUrl.replace(/^\//, ''))
    const posterPath = path.join(PUBLIC_DIR, video.thumbnailUrl.replace(/^\//, ''))
    assert.ok(fs.existsSync(mp4Path), `Missing video file: ${video.contentUrl}`)
    assert.ok(fs.existsSync(posterPath), `Missing poster file: ${video.thumbnailUrl}`)
    assert.ok(fs.statSync(posterPath).size < 80 * 1024, `Poster ${video.thumbnailUrl} exceeds 80 KB`)
    assert.match(video.duration, /^PT(?:\d+M)?\d+S$/, `Invalid ISO-8601 duration: ${video.duration}`)
  }

  // High Voltage Kit has 4 VideoObject schemas
  const hvProduct = getProductBySlug('high-voltage-kit')!
  assert.equal(getVideosForProductSlug('high-voltage-kit').length, 4)
  const hvSchema = buildProductSchemaGraph(hvProduct, 'en', 100)['@graph'] as Array<Record<string, unknown>>
  const hvVideos = hvSchema.filter((n) => n['@type'] === 'VideoObject')
  assert.equal(hvVideos.length, 4)
  for (const v of hvVideos) {
    assert.ok(typeof v.name === 'string' && v.name.length > 10)
    assert.ok(Array.isArray(v.thumbnailUrl) && String(v.thumbnailUrl[0]).startsWith('https://www.jkesstech.com/images/videos/'))
    assert.ok(String(v.contentUrl).startsWith('https://www.jkesstech.com/videos/'))
    assert.ok(typeof v.uploadDate === 'string' && v.uploadDate.startsWith('2026-'))
    assert.ok(typeof v.duration === 'string' && v.duration.startsWith('PT'))
  }

  // C&I Cabinet has 2 VideoObject schemas
  const ciProduct = getProductBySlug('tness-ci-ess-cabinet')!
  assert.equal(getVideosForProductSlug('tness-ci-ess-cabinet').length, 2)
  const ciSchema = buildProductSchemaGraph(ciProduct, 'en', null)['@graph'] as Array<Record<string, unknown>>
  assert.equal(ciSchema.filter((n) => n['@type'] === 'VideoObject').length, 2)
})

test('P2-2: sitemap includes all 4 new guides, expands product images to 8 per product, and 100% of image URLs exist on disk', () => {
  const entries = sitemap()
  const urlSet = new Set(entries.map((entry) => entry.url))

  // All 4 new guides are present in EN only
  for (const slug of NEW_GUIDE_SLUGS) {
    assert.ok(urlSet.has(`https://www.jkesstech.com/guides/${slug}`), `Missing EN guide in sitemap: ${slug}`)
    assert.equal(urlSet.has(`https://www.jkesstech.com/de/guides/${slug}`), false, `Unexpected DE duplicate guide in sitemap: ${slug}`)
  }

  // Product pages have 8 images each
  for (const product of products) {
    const productEntry = entries.find((e) => e.url === `https://www.jkesstech.com/products/${product.slug}`)
    assert.ok(productEntry, `Missing EN product entry for ${product.slug}`)
    assert.equal(productEntry.images?.length, 8, `Expected 8 images for ${product.slug}, got ${productEntry.images?.length}`)
  }

  // Every single image URL across the entire sitemap exists under public/
  let totalImages = 0
  for (const entry of entries) {
    for (const imgUrl of entry.images || []) {
      totalImages += 1
      const rel = new URL(imgUrl).pathname.replace(/^\//, '')
      assert.ok(fs.existsSync(path.join(PUBLIC_DIR, rel)), `Sitemap image missing on disk: ${imgUrl}`)
    }
  }
  assert.ok(totalImages >= 400, `Expected >=400 total <image:loc> entries after product expansion, got ${totalImages}`)
})

test('P2-1B: llms.txt and llms-full.txt include all 4 new guides, 2026 datasheets, videos, and EU feeds with 304 ETag', async () => {
  for (const [label, handler] of [
    ['llms.txt', getLlmsTxt],
    ['llms-full.txt', getLlmsFullTxt],
  ] as const) {
    const res = handler()
    assert.equal(res.status, 200)
    const etag = res.headers.get('etag')
    assert.ok(etag, `${label} missing ETag`)
    const res304 = handler(new Request(`https://www.jkesstech.com/${label}`, { headers: { 'if-none-match': etag } }))
    assert.equal(res304.status, 304)

    const body = await res.text()
    for (const slug of NEW_GUIDE_SLUGS) {
      assert.ok(body.includes(`/guides/${slug}`), `${label} missing guide ${slug}`)
    }
    assert.ok(body.includes('/merchant-feed-de.xml'), `${label} missing EU GMC feeds`)
    assert.ok(body.includes('JKLU010D') && body.includes('JKLR020D') && body.includes('HV-BC250'), `${label} missing 2026 models`)
    assert.ok(body.includes('CKEYS250430022') && body.includes('SZEM260200159901'), `${label} missing verified CE-EMC IDs`)
    assert.ok(body.includes('jkess-stackable-1000v-hv-ess-installation.mp4'), `${label} missing official video reference`)
  }
})
