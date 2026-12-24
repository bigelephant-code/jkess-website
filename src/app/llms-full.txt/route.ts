import { createHash } from 'node:crypto'
import { products } from '@/lib/products'
import { productVariantCommerce } from '@/lib/commerce'
import { companyProfile } from '@/lib/company-profile'
import { technicalGuides } from '@/lib/technical-guides'
import { specificationLandingPages } from '@/lib/specification-pages'
import { FLAT_RATE_SHIPPING_USD, euCountries } from '@/lib/shipping-zones'
import { absoluteUrl, siteUrl } from '@/lib/site'

const LAST_MODIFIED = 'Fri, 25 Dec 2026 00:00:00 GMT'

function buildLlmsFullTxt(): string {
  const productBlocks = products.map((product) => {
    const variants = productVariantCommerce(product)
    const variantSection =
      product.type === 'shop'
        ? [
            '### Variants & Direct-Checkout Pricing (USD)',
            '',
            '| SKU | Variant | Sale Price (USD) | Regular Price (USD) |',
            '| --- | --- | --- | --- |',
            ...variants.map(
              (v) => `| ${v.sku} | ${v.label} | $${v.salePrice.toFixed(2)} | $${v.regularPrice.toFixed(2)} |`
            ),
          ].join('\n')
        : '### Pricing\n\nConfigured-to-order project quotation only (no fixed public online price).'

    const specRows = [
      '### Technical Specifications',
      '',
      '| Specification | Value |',
      '| --- | --- |',
      ...product.specs.map((s) => `| ${s.key} | ${s.value} |`),
    ].join('\n')

    return `## ${product.name}
URL: ${absoluteUrl(`/products/${product.slug}`)}
Category: ${product.categoryLabel}
Summary: ${product.description}

${variantSection}

${specRows}

### Included Scope
${product.included.map((item) => `- ${item}`).join('\n')}

### Excluded Scope
${product.notIncluded.map((item) => `- ${item}`).join('\n')}`
  })

  const specLandingLines = specificationLandingPages.map(
    (page) => `- [${page.title}](${absoluteUrl(`/${page.path}`)}): ${page.description}`
  )

  const guideBlocks = technicalGuides.map(
    (guide) => `### ${guide.title}
URL: ${absoluteUrl(`/guides/${guide.slug}`)}
Updated: ${guide.dateModified}
Summary: ${guide.summary}
Key Takeaways:
${guide.takeaways.map((t) => `- ${t}`).join('\n')}`
  )

  return `# ${companyProfile.brandName} — Complete Technical & Product Reference (${siteUrl})

## Manufacturer & Brand Overview

- **Brand**: ${companyProfile.brandName} (official energy storage brand of ${companyProfile.companyName})
- **History**: New energy team since ${companyProfile.teamStartYear}; ${companyProfile.companyName} established ${companyProfile.companyFoundedYear}; JKESS launched ${companyProfile.brandLaunchYear}
- **Manufacturing Scale**: 70,000 m² Shandong factory (120-mu site), 700+ staff including 100+ R&D engineers, 2.1 GWh annual capacity
- **Official Model Series**:
  - Low-Voltage 51.2V 16S Wheeled Caster Kit: **JKLR010D** (Enclosure + LCD + JK-PB V19 BMS), **JKLR015D** (Enclosure Only), **JKLR020D** (CCS Version) — Galvanized Steel Sheet, compatible with 3.2V 280Ah / 304Ah / 314Ah / 320Ah LiFePO4 cells (cells NOT included)
  - Low-Voltage 51.2V 16S 6U 19-Inch Rack Kit: **JKLU010D** (Enclosure + LCD + JK-PB V19 BMS), **JKLU015D** (Enclosure Only), **JKLU020D** (CCS Version) — Galvanized Steel Sheet, compatible with 3.2V 280Ah / 304Ah / 314Ah / 320Ah LiFePO4 cells (cells NOT included)
  - High-Voltage ESS BMS Control Boxes: **HV-BC150** (100A Master Control Box with BCU-B3), **HV-BC250** (200A Master Control Box with BCU-B3), **HV-B6U** (100A/200A Slave Control Box with BMU-H5-16, 2A active balancing) — battery cells, racks, PCS, and EMS NOT included
  - Commercial & Industrial ESS Cabinets: Configurable **64.3kWh to 261kWh** outdoor IP55 air-cooled / liquid-cooled cabinets (project quotation only)
- **Shipping & Returns**:
  - EU Standard Shipping: **Free ($0.00)** across ${euCountries.length} EU destinations (1–3 business days handling + 7–35 business days transit)
  - Supported Non-EU Direct Checkout (including United States, Japan, South Korea, selected Southeast Asia & Middle East): **$${FLAT_RATE_SHIPPING_USD} USD flat rate per order**
  - Returns: 7-day mail return window with prior written authorization; 1-year hardware warranty
- **Contact**: ${companyProfile.salesEmail} | +86 131 6282 8868 | ${absoluteUrl('/contact')}

---

${productBlocks.join('\n\n---\n\n')}

---

## Specification Landing Pages

${specLandingLines.join('\n')}

---

## Technical Engineering Guides

${guideBlocks.join('\n\n')}
`
}

export function GET(request?: Request) {
  const body = buildLlmsFullTxt()
  const etag = `"jkess-llms-full-${createHash('sha256').update(body).digest('hex').slice(0, 16)}"`
  const headers = {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    ETag: etag,
    'Last-Modified': LAST_MODIFIED,
  }

  const ifNoneMatch = request?.headers.get('if-none-match')?.trim()
  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === `W/${etag}` || ifNoneMatch === '*')) {
    return new Response(null, { status: 304, headers })
  }

  return new Response(body, { headers })
}
