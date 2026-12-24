import { createHash } from 'node:crypto'
import { products } from '@/lib/products'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { merchantAvailability, productVariantCommerce } from '@/lib/commerce'
import { INITIAL_INVENTORY, isManagedInventorySlug } from '@/lib/inventory-catalog'
import { euCountries, FLAT_RATE_SHIPPING_USD } from '@/lib/shipping-zones'

// All 26 EU countries supported by Google Merchant Center (5932288255).
// Matches euCountries in shipping-zones.ts minus SI (not supported by GMC target feeds).
const GMC_EXCLUDED_EU_CODES = new Set(['SI'])
const GMC_EU_SHIPPING_COUNTRIES = euCountries
  .map((country) => country.code)
  .filter((code) => !GMC_EXCLUDED_EU_CODES.has(code))

const FEED_LAST_MODIFIED = 'Fri, 25 Dec 2026 00:00:00 GMT'

type VerifiedPhysicalProfile = {
  mpn: string
  material: string
  color: string
  shippingWeight: string
  shippingLength: string
  shippingWidth: string
  shippingHeight: string
}

// Verified from official JKESS 2026 English specifications & selection guides:
// - JKLR010D/015D/020D (Wheeled 51.2V 16S LiFePO4 kit, Galvanized Steel Sheet)
// - JKLU010D/015D/020D (6U 19-inch Rack 51.2V 16S LiFePO4 kit, Galvanized Steel Sheet)
// - HV-BC150 / HV-BC250 (100A/200A HV Master Control Box, RAL9003 Signal White)
// - HV-B6U (HV 6U Slave Control Box with BMU-H5-16, RAL9003 Signal White)
const VERIFIED_SKU_PROFILES: Record<string, VerifiedPhysicalProfile> = {
  'battery-kit-1': {
    mpn: 'JKLR010D',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '27 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '83.5 cm',
  },
  'battery-kit-2': {
    mpn: 'JKLR015D',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '27 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '83.5 cm',
  },
  'battery-kit-3': {
    mpn: 'JKLR020D',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '29 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '84.5 cm',
  },
  '6u-battery-kit-1': {
    mpn: 'JKLU010D',
    material: 'Galvanized Steel Sheet',
    color: 'Black',
    shippingWeight: '23 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  '6u-battery-kit-2': {
    mpn: 'JKLU015D',
    material: 'Galvanized Steel Sheet',
    color: 'Black',
    shippingWeight: '23 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  '6u-battery-kit-3': {
    mpn: 'JKLU020D',
    material: 'Galvanized Steel Sheet',
    color: 'Black',
    shippingWeight: '25 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  'high-voltage-kit-1': {
    mpn: 'HV-BC150',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '18.1 kg',
    shippingLength: '55 cm',
    shippingWidth: '48.2 cm',
    shippingHeight: '17.5 cm',
  },
  'high-voltage-kit-2': {
    mpn: 'HV-B6U-100A',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '19.7 kg',
    shippingLength: '74.15 cm',
    shippingWidth: '48 cm',
    shippingHeight: '26.45 cm',
  },
  'high-voltage-kit-3': {
    mpn: 'HV-BC250',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '22.9 kg',
    shippingLength: '55 cm',
    shippingWidth: '48.2 cm',
    shippingHeight: '26.5 cm',
  },
  'high-voltage-kit-4': {
    mpn: 'HV-B6U-200A',
    material: 'Galvanized Steel Sheet',
    color: 'White',
    shippingWeight: '19.7 kg',
    shippingLength: '74.15 cm',
    shippingWidth: '48 cm',
    shippingHeight: '26.45 cm',
  },
}

function escapeXml(value: string | number) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function productMpn(product: (typeof products)[number], variant: ReturnType<typeof productVariantCommerce>[number]) {
  const verified = VERIFIED_SKU_PROFILES[variant.sku]
  if (verified) return verified.mpn
  const model = product.specs.find((spec) => spec.key.toLowerCase().includes('model'))?.value
  return model ? `${model}-${variant.index + 1}` : variant.sku
}

function productWeightKg(product: (typeof products)[number], sku: string) {
  const verified = VERIFIED_SKU_PROFILES[sku]
  if (verified) return verified.shippingWeight
  const weight = product.specs.find((spec) => spec.key.toLowerCase().includes('weight'))?.value
  const match = weight?.match(/(\d+(?:\.\d+)?)/)
  return match ? `${match[1]} kg` : null
}

function merchantTitle(
  product: (typeof products)[number],
  variant: ReturnType<typeof productVariantCommerce>[number]
) {
  if (product.slug === 'battery-kit') {
    return `JKESS 51.2V LiFePO4 Battery Enclosure Kit (With Caster, 15kWh/16kWh 280Ah-320Ah) - ${variant.label} (Cells Not Included)`
  }
  if (product.slug === '6u-battery-kit') {
    return `JKESS 6U 51.2V LiFePO4 Rack Battery Enclosure Kit (15kWh/16kWh 280Ah-320Ah) - ${variant.label} (Cells Not Included)`
  }
  if (product.slug === 'high-voltage-kit') {
    const isMaster = variant.label.toLowerCase().includes('master')
    const specSuffix = isMaster
      ? 'BCU-B3, 1500V ESS Detection, CAN/RS485/isoSPI'
      : 'BMU-H5-16, 16-Cell 2A Active Balancing, ESS'
    return `JKESS High-Voltage BMS Control Box - ${variant.label} (${specSuffix})`
  }
  return `${product.name} - ${variant.label}`
}

function productHighlights(
  product: (typeof products)[number],
  variant: ReturnType<typeof productVariantCommerce>[number]
): string[] {
  if (product.slug === 'battery-kit') {
    const variantBullet = variant.label === 'CCS Version'
      ? 'Model JKLR020D includes LCD display, JK-PB V19 BMS, and CCS integrated busbar with CAN/RS485'
      : variant.label === 'Enclosure + LCD + BMS'
        ? 'Model JKLR010D includes 4.3-inch LCD display and JK-PB V19 BMS with CAN 2.0 / RS485'
        : 'Model JKLR015D enclosure-only galvanized steel sheet and caster kit for custom BMS builds'
    return [
      `Battery cells not included; enclosure and assembly hardware kit only (${variant.label})`,
      'Compatible with 16S 280Ah-320Ah LiFePO4 cells for 51.2V 15kWh/16kWh assembled storage',
      'Galvanized steel sheet IP54-rated enclosure (835 x 400 x 280 mm) with 4 heavy-duty casters',
      variantBullet,
      `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping; 1-year hardware warranty`,
    ]
  }

  if (product.slug === '6u-battery-kit') {
    const variantBullet = variant.label === 'CCS Version'
      ? 'Model JKLU020D includes 4.3-inch LCD, JK-PB V19 BMS, and CCS integrated busbar with CAN/RS485'
      : variant.label === 'Enclosure + LCD + BMS'
        ? 'Model JKLU010D includes 4.3-inch LCD and JK-PB V19 BMS with CAN 2.0 / RS485 inverter support'
        : 'Model JKLU015D enclosure-only 6U rack galvanized steel kit for separately sourced BMS'
    return [
      `Battery cells not included; 6U 19-inch rack enclosure kit only (${variant.label})`,
      'Supports 16S 280Ah-320Ah LiFePO4 cells for 51.2V 15kWh/16kWh assembled rack storage',
      'Galvanized steel sheet IP20 indoor rack enclosure (735 x 420 x 270 mm, ~23-25 kg empty)',
      variantBullet,
      `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping; 1-year hardware warranty`,
    ]
  }

  if (product.slug === 'high-voltage-kit') {
    const isMaster = variant.label.toLowerCase().includes('master')
    const controllerBullet = isMaster
      ? 'BCU-B3 master control box (HV-BC150/HV-BC250) with ISO 26262-oriented design and 1500V detection'
      : 'BMU-H5-16 slave control box (HV-B6U) with 16-cell sampling and 2A active balancing'
    return [
      `Single ${variant.label} only; battery cells, racks, PCS, and EMS not included`,
      controllerBullet,
      'CAN x2, RS485 x4, and isoSPI daisy-chain interfaces; -25°C to +85°C operating range',
      'Voltage accuracy +/-5mV BMU or <=1% BCU; >=20MOhm insulation with HV interlock',
      `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping for ESS projects`,
    ]
  }

  return product.features.slice(0, 4)
}

function productDetails(product: (typeof products)[number]) {
  return product.specs.slice(0, 12).map((spec) => `
      <g:product_detail>
        <g:section_name>Technical specifications</g:section_name>
        <g:attribute_name>${escapeXml(spec.key)}</g:attribute_name>
        <g:attribute_value>${escapeXml(spec.value)}</g:attribute_value>
      </g:product_detail>`).join('')
}

function shippingEntries() {
  const euEntries = GMC_EU_SHIPPING_COUNTRIES.map((country) => `
      <g:shipping>
        <g:country>${country}</g:country>
        <g:service>EU standard shipping</g:service>
        <g:price>0.00 USD</g:price>
        <g:min_handling_time>1</g:min_handling_time>
        <g:max_handling_time>3</g:max_handling_time>
        <g:min_transit_time>7</g:min_transit_time>
        <g:max_transit_time>35</g:max_transit_time>
      </g:shipping>`)

  const usEntry = `
      <g:shipping>
        <g:country>US</g:country>
        <g:service>US standard shipping</g:service>
        <g:price>${FLAT_RATE_SHIPPING_USD.toFixed(2)} USD</g:price>
        <g:min_handling_time>1</g:min_handling_time>
        <g:max_handling_time>3</g:max_handling_time>
        <g:min_transit_time>7</g:min_transit_time>
        <g:max_transit_time>35</g:max_transit_time>
      </g:shipping>`

  return [...euEntries, usEntry].join('')
}

function feedItem(product: (typeof products)[number], variant: ReturnType<typeof productVariantCommerce>[number]) {
  const productUrl = absoluteUrl(`/products/${product.slug}`)
  const stock = isManagedInventorySlug(product.slug) ? INITIAL_INVENTORY[product.slug] : 100
  const title = merchantTitle(product, variant)
  const image = product.images[0] ? absoluteUrl(product.images[0]) : absoluteUrl('/images/jkess-logo.png')
  const additionalImages = product.images.slice(1, 7).map((img) => `
      <g:additional_image_link>${escapeXml(absoluteUrl(img))}</g:additional_image_link>`).join('')
  const highlights = productHighlights(product, variant).map((bullet) => `
      <g:product_highlight>${escapeXml(bullet)}</g:product_highlight>`).join('')
  const profile = VERIFIED_SKU_PROFILES[variant.sku]
  const weight = productWeightKg(product, variant.sku)

  return `
    <item>
      <g:id>${escapeXml(variant.sku)}</g:id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${escapeXml(productUrl)}</g:link>
      <g:image_link>${escapeXml(image)}</g:image_link>${additionalImages}
      <g:brand>JKESS</g:brand>
      <g:mpn>${escapeXml(productMpn(product, variant))}</g:mpn>
      <g:item_group_id>${escapeXml(product.slug)}</g:item_group_id>
      <g:identifier_exists>no</g:identifier_exists>
      <g:condition>new</g:condition>
      <g:adult>no</g:adult>
      <g:availability>${merchantAvailability(stock)}</g:availability>
      <g:price>${variant.regularPrice.toFixed(2)} USD</g:price>
      <g:sale_price>${variant.salePrice.toFixed(2)} USD</g:sale_price>
      <g:google_product_category>Electronics &gt; Power &gt; Power Storage</g:google_product_category>
      <g:product_type>${escapeXml(product.categoryLabel)}</g:product_type>
      <g:custom_label_0>${escapeXml(product.categoryLabel)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(variant.label)}</g:custom_label_1>${profile ? `
      <g:material>${escapeXml(profile.material)}</g:material>
      <g:color>${escapeXml(profile.color)}</g:color>
      <g:shipping_length>${escapeXml(profile.shippingLength)}</g:shipping_length>
      <g:shipping_width>${escapeXml(profile.shippingWidth)}</g:shipping_width>
      <g:shipping_height>${escapeXml(profile.shippingHeight)}</g:shipping_height>` : ''}${weight ? `
      <g:shipping_weight>${escapeXml(weight)}</g:shipping_weight>` : ''}${highlights}
      ${productDetails(product)}
      ${shippingEntries()}
    </item>`
}

function buildMerchantFeedXml() {
  const items = products
    .filter((product) => product.type === 'shop')
    .flatMap((product) => productVariantCommerce(product).map((variant) => feedItem(product, variant)))
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>JKESS direct checkout products</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>JKESS battery enclosure kits and high-voltage BMS control hardware available for direct checkout in supported destinations.</description>
    ${items}
  </channel>
</rss>`
}

export function GET(request?: Request) {
  const feed = buildMerchantFeedXml()
  const etag = `"jkess-gmc-${createHash('sha256').update(feed).digest('hex').slice(0, 16)}"`
  const headers = {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    ETag: etag,
    'Last-Modified': FEED_LAST_MODIFIED,
  }

  const ifNoneMatch = request?.headers.get('if-none-match')?.trim()
  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === `W/${etag}` || ifNoneMatch === '*')) {
    return new Response(null, { status: 304, headers })
  }

  return new Response(feed, { headers })
}
