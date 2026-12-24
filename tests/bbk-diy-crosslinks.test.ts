import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import DiyCompatibilityCallout, {
  BBK_DIY_RESOURCE_LINKS,
  shouldShowDiyCompatibilityCallout,
} from '../src/components/DiyCompatibilityCallout'

test('BBK DIY cross-links: targets only /battery-box-manual and /battery-enclosures', () => {
  assert.equal(shouldShowDiyCompatibilityCallout('battery-box-manual'), true)
  assert.equal(shouldShowDiyCompatibilityCallout('battery-enclosures'), true)
  assert.equal(shouldShowDiyCompatibilityCallout('ess-cooling-system'), false)
  assert.equal(shouldShowDiyCompatibilityCallout('commercial-energy-storage'), false)
})

test('BBK DIY cross-links: renders clean Dofollow <a> links to BatteryBoxKit finder and shop without nofollow/sponsored', () => {
  const html = renderToStaticMarkup(DiyCompatibilityCallout())

  const expectedLinks = [
    {
      href: 'https://www.batteryboxkit.com/tools/battery-box-finder',
      anchor: 'Interactive 48V 16S Cell &amp; Inverter Enclosure Compatibility Finder',
    },
    {
      href: 'https://www.batteryboxkit.com/shop/battery-kits',
      anchor:
        'BatteryBoxKit DIY 48V/51.2V 16S Enclosure &amp; JKBMS Hardware Storefront (Cells Not Included · Free EU Shipping)',
    },
  ]

  assert.equal(BBK_DIY_RESOURCE_LINKS.length, expectedLinks.length)

  const anchorMatches = Array.from(html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g))
  assert.equal(anchorMatches.length, expectedLinks.length)

  for (const expected of expectedLinks) {
    const match = anchorMatches.find(([, attrs]) => attrs.includes(`href="${expected.href}"`))
    assert.ok(match, `Missing Dofollow anchor for ${expected.href}`)
    const [, attrs, innerHtml] = match

    assert.equal(/\bnofollow\b/i.test(attrs), false, `Must not use nofollow on ${expected.href}`)
    assert.equal(/\bsponsored\b/i.test(attrs), false, `Must not use sponsored on ${expected.href}`)
    assert.equal(/\bugc\b/i.test(attrs), false, `Must not use ugc on ${expected.href}`)
    if (attrs.includes('target="_blank"')) {
      assert.match(attrs, /\brel="noopener"/, `target="_blank" link must use rel="noopener" only`)
      assert.equal(/\bnoreferrer\b/i.test(attrs), false, `Use rel="noopener" only on ${expected.href}`)
    }
    assert.ok(
      innerHtml.includes(expected.anchor),
      `Expected anchor text "${expected.anchor}" for ${expected.href}, got: ${innerHtml}`
    )
  }
})

test('BBK DIY cross-links: wired into [...seoPath]/page.tsx without touching forbidden red-line files', () => {
  const seoPageSource = fs.readFileSync(
    path.join(process.cwd(), 'src/app/[lang]/[...seoPath]/page.tsx'),
    'utf8'
  )
  assert.match(seoPageSource, /DiyCompatibilityCallout/)
  assert.match(seoPageSource, /shouldShowDiyCompatibilityCallout\(sourcePage\.path\)/)
})
