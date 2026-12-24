import { createHash } from 'node:crypto'
import { products } from '@/lib/products'
import { productVariantCommerce } from '@/lib/commerce'
import { companyProfile } from '@/lib/company-profile'
import { technicalGuides } from '@/lib/technical-guides'
import { FLAT_RATE_SHIPPING_USD } from '@/lib/shipping-zones'
import { absoluteUrl, siteUrl } from '@/lib/site'

const LAST_MODIFIED = 'Fri, 25 Dec 2026 00:00:00 GMT'

function buildLlmsTxt(): string {
  const shopLines = products
    .filter((p) => p.type === 'shop')
    .map((product) => {
      const variants = productVariantCommerce(product)
        .map((v) => `${v.label}: $${v.salePrice.toFixed(2)} USD`)
        .join(' | ')
      return `- [${product.name}](${absoluteUrl(`/products/${product.slug}`)}): ${product.tagline}. Variants: ${variants}.`
    })

  const inquiryLines = products
    .filter((p) => p.type === 'inquiry')
    .map(
      (product) =>
        `- [${product.name}](${absoluteUrl(`/products/${product.slug}`)}): ${product.tagline}. Supplied strictly by project quotation.`
    )

  const guideLines = technicalGuides.map(
    (guide) => `- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.description}`
  )

  return `# ${companyProfile.brandName} (${siteUrl})

> ${companyProfile.brandName} is the official energy storage brand of ${companyProfile.companyName} (team active since ${companyProfile.teamStartYear}, company established ${companyProfile.companyFoundedYear}, brand launched ${companyProfile.brandLaunchYear}). We supply 51.2V 16S LiFePO4 battery enclosure kits (JKLR caster & JKLU 6U rack series), 100A/200A high-voltage BMS master/slave control hardware (HV-BC150 / HV-BC250 / HV-B6U / BCU-B3 / BMU-H5-16), and configured commercial & industrial (C&I) ESS cabinets (64.3kWh–261kWh).

## Key Facts & Buying Boundaries

- **Battery cells are NOT included** with direct-checkout low-voltage enclosure kits (JKLR / JKLU) or high-voltage BMS control boxes (HV-BC150 / HV-BC250 / HV-B6U). All kits are galvanized steel sheet enclosure and/or BMS/LCD integration hardware for separately sourced cells.
- **Compatible LiFePO4 cells (51.2V 16S kits)**: 3.2V 280Ah, 304Ah, 314Ah, and 320Ah prismatic LFP cells (typical assembled capacity 15kWh–16kWh).
- **Direct-checkout shipping**: Free standard shipping to EU-26 delivery addresses; $${FLAT_RATE_SHIPPING_USD} USD flat-rate shipping per order for supported non-EU destinations including the United States, Japan, South Korea, and selected Southeast Asia / Middle East destinations. Other regions are handled by written quotation.
- **Returns & Warranty**: 7-day mail return window (subject to return authorization and policy terms) and 1-year hardware warranty on supplied JKESS components.
- **Sales & technical support**: ${companyProfile.salesEmail} | +86 131 6282 8868
- **Full structured specification index**: ${absoluteUrl('/llms-full.txt')}

## Direct-Checkout Hardware Products

${shopLines.join('\n')}

## Project-Quotation Commercial ESS

${inquiryLines.join('\n')}

## Core Manuals, Categories & Tools

- [JKESS Battery Box Manual & Kit Downloads](${absoluteUrl('/battery-box-manual')}): Official guidance for JKLR010D/015D/020D caster kits and JKLU010D/015D/020D 6U rack kits.
- [Technical Downloads Library](${absoluteUrl('/downloads')}): Datasheets, battery box manuals, 6U specs, LCD manuals, and high-voltage BCU/BMU documentation.
- [51.2V LiFePO4 Battery Enclosures](${absoluteUrl('/battery-enclosures')}): Selection guide for 15kWh/16kWh enclosure kits.
- [High-Voltage BMS Hardware](${absoluteUrl('/high-voltage-bms')}): 100A and 200A BCU/BMU selection for ESS battery racks.
- [Commercial Energy Storage Cabinets](${absoluteUrl('/commercial-energy-storage')}): 64.3kWh–261kWh air-cooled and liquid-cooled C&I ESS systems.
- [Product & Shipping Quote Request](${absoluteUrl('/shipping-quote')}): Bulk orders, C&I cabinet configurations, and non-direct destination freight review.

## Technical Engineering Guides

${guideLines.join('\n')}

## Policies & Compliance

- [Shipping Policy](${absoluteUrl('/shipping-policy')})
- [Returns & Refunds](${absoluteUrl('/returns-refunds')})
- [Warranty](${absoluteUrl('/warranty')})
- [EU Compliance & Documentation](${absoluteUrl('/eu-compliance')})
- [Quality & Manufacturing](${absoluteUrl('/quality-and-manufacturing')})
- [Authorized Distributors](${absoluteUrl('/authorized-distributors')})
`
}

export function GET(request?: Request) {
  const body = buildLlmsTxt()
  const etag = `"jkess-llms-${createHash('sha256').update(body).digest('hex').slice(0, 16)}"`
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
