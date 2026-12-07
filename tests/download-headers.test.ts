import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { getPathMatch } from 'next/dist/shared/lib/router/utils/path-match'
import nextConfig from '../next.config'
import robots from '../src/app/robots'

async function resolveConfiguredHeaders(pathname: string): Promise<Map<string, string>> {
  assert.equal(typeof nextConfig.headers, 'function', 'nextConfig.headers() must be defined')
  const rules = await nextConfig.headers!()
  const resolved = new Map<string, string>()

  for (const rule of rules) {
    const matcher = getPathMatch(rule.source)
    if (matcher(pathname)) {
      for (const header of rule.headers) {
        resolved.set(header.key.toLowerCase(), header.value)
      }
    }
  }

  return resolved
}

function listPublicDownloadPaths(): string[] {
  const downloadsRoot = path.join(process.cwd(), 'public', 'downloads')
  const entries = fs.readdirSync(downloadsRoot, { recursive: true, withFileTypes: true })
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const fullPath = path.join(entry.parentPath, entry.name)
      const relPath = path.relative(path.join(process.cwd(), 'public'), fullPath)
      return `/${relPath.split(path.sep).join('/')}`
    })
    .sort()
}

test('next.config.ts applies X-Robots-Tag: noindex and preserves security & cache headers on downloadable binary files', async () => {
  const flaggedAndSamplePaths = [
    '/downloads/Accessory-Manuals/JK-QB2A8S-20P-Active-Balancer-Protection-Board-Manual-V17.0.2.pdf',
    '/downloads/Accessory-Manuals/4.3-Inch-Display-ZX-Manual-V2.0-20240409.pdf',
    '/downloads/High-Voltage/BCU-B3-Energy-Storage-Controller-Specification.docx',
    '/downloads/High-Voltage/HV-B6U-Slave-Control-Box-Specification-V1.0-20260601.docx',
    '/downloads/Kits/6U-Lithium-Battery-Kit-Specification-3.2.pdf',
    '/downloads/BMS-Protection-Board/JK-B15A24S-Active-Balancer-Protection-Board-Manual-V11.6.1.pdf',
    '/downloads/manual.PDF',
    '/downloads/archive/package.zip',
    '/downloads/spec-sheet.xlsx',
  ]

  const allPublicDownloads = listPublicDownloadPaths()
  assert.ok(allPublicDownloads.length >= 23, `Expected downloadable files in public/downloads, found ${allPublicDownloads.length}`)

  const pathsToCheck = Array.from(new Set([...flaggedAndSamplePaths, ...allPublicDownloads]))

  for (const pathname of pathsToCheck) {
    const headers = await resolveConfiguredHeaders(pathname)
    assert.equal(headers.get('x-robots-tag'), 'noindex', `Expected X-Robots-Tag: noindex on ${pathname}`)
    assert.equal(headers.get('link'), undefined, `Must not combine Link canonical with noindex on ${pathname}`)
    assert.equal(headers.get('x-content-type-options'), 'nosniff', `Expected X-Content-Type-Options on ${pathname}`)
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin', `Expected Referrer-Policy on ${pathname}`)
    assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN', `Expected X-Frame-Options on ${pathname}`)
    assert.equal(
      headers.get('permissions-policy'),
      'camera=(), microphone=(), geolocation=(), payment=(self "https://www.paypal.com")',
      `Expected Permissions-Policy on ${pathname}`
    )
    assert.equal(headers.get('cache-control'), 'public, max-age=31536000, immutable', `Expected Cache-Control on ${pathname}`)
  }
})

test('next.config.ts never applies X-Robots-Tag: noindex to HTML hub pages, feeds, or non-document assets', async () => {
  const indexableAndNonDocumentPaths = [
    '/',
    '/downloads',
    '/downloads/',
    '/de/downloads',
    '/el/downloads',
    '/tr/downloads',
    '/fa/downloads',
    '/pt/downloads',
    '/products/battery-kit',
    '/robots.txt',
    '/sitemap.xml',
    '/merchant-feed.xml',
    '/llms.txt',
    '/images/downloads-banner-bg.webp',
    '/videos/ci-solution.mp4',
  ]

  for (const pathname of indexableAndNonDocumentPaths) {
    const headers = await resolveConfiguredHeaders(pathname)
    assert.equal(headers.get('x-robots-tag'), undefined, `Must NOT set X-Robots-Tag on ${pathname}`)
    assert.equal(headers.get('x-content-type-options'), 'nosniff', `Expected security header on ${pathname}`)
  }
})

test('robots.ts does not disallow /downloads so crawlers can observe X-Robots-Tag headers', () => {
  const config = robots()
  const rules = Array.isArray(config.rules) ? config.rules : [config.rules]

  for (const rule of rules) {
    const disallows = rule.disallow
      ? Array.isArray(rule.disallow)
        ? rule.disallow
        : [rule.disallow]
      : []

    for (const entry of disallows) {
      assert.equal(
        entry.toLowerCase().startsWith('/downloads'),
        false,
        `robots.ts must not disallow ${entry}`
      )
    }
  }
})
