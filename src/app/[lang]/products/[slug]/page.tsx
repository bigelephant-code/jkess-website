import { products, getProductBuyingGuideLinks, getProductBySlug, getRelatedProducts } from '@/lib/products'
import { ProductDetailClient } from './client'
import type { Product } from '@/lib/products'
import { locales } from '@/i18n/config'
import { absoluteUrl } from '@/lib/site'
import { jsonLd } from '@/lib/structured-data'
import { INITIAL_INVENTORY, isManagedInventorySlug } from '@/lib/inventory-catalog'
import { getInventorySnapshotForStructuredData } from '@/lib/order-store'
import {
  buildProductSchemaGraph,
  getPurchaseNotice,
} from '@/lib/product-structured-data'
import {
  getLocalizedProductExclusionLabel,
  getLocalizedProductPageContent,
} from '@/lib/product-localizations'
import {
  canonicalSeoPath,
  isSeoLocaleIndexable,
  pageLanguageAlternates,
  productIndexableSeoLocales,
} from '@/lib/seo'

export const revalidate = 300

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = []
  for (const locale of locales) {
    for (const product of products) {
      params.push({ lang: locale.code, slug: product.slug })
    }
  }
  return params
}

function productKeywords(product: Product) {
  const base = [
    product.name,
    product.categoryLabel,
    'JKESS',
    'JKBMS',
    'energy storage',
    'LiFePO4',
    'battery storage system',
  ]

  const bySlug: Record<string, string[]> = {
    'battery-kit': [
      'battery kit with caster',
      'portable energy storage kit',
      '15kWh battery kit',
      '16kWh battery kit',
      'LiFePO4 battery enclosure',
    ],
    '6u-battery-kit': [
      '6U battery kit',
      'rack mount battery kit',
      '19 inch battery storage',
      'telecom backup battery',
      'rack LiFePO4 battery',
    ],
    'high-voltage-kit': [
      'high voltage battery kit',
      'high voltage BMS',
      'BCU master control box',
      'BMU slave control box',
      '100A high voltage kit',
      '200A high voltage kit',
    ],
    'tness-ci-ess-cabinet': [
      'C&I energy storage cabinet',
      'commercial energy storage cabinet',
      'industrial battery cabinet',
      '215kWh energy storage',
      '261kWh energy storage',
      'liquid cooled energy storage cabinet',
    ],
  }

  return [
    ...base,
    ...(bySlug[product.slug] || []),
    ...getProductBuyingGuideLinks(product, 'en').map((guide) => guide.title),
  ]
}

function productLanguageAlternates(product: Product) {
  return pageLanguageAlternates(`/products/${product.slug}`, productIndexableSeoLocales(product.slug))
}

function isReviewedLocalizedProductRoute(product: Product, lang: string) {
  return product.slug === 'battery-kit' && (lang === 'de' || lang === 'fr')
}

function truncateMetadataDescription(value: string, maxLength = 158) {
  const normalized = value.replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLength) return normalized

  const truncated = normalized.slice(0, maxLength + 1)
  const lastSpace = truncated.lastIndexOf(' ')
  return `${truncated.slice(0, lastSpace > maxLength * 0.75 ? lastSpace : maxLength).trimEnd()}…`
}

async function productStock(product: Product) {
  if (!isManagedInventorySlug(product.slug)) return null

  try {
    const inventory = await getInventorySnapshotForStructuredData(1500)
    return inventory[product.slug]
  } catch {
    return INITIAL_INVENTORY[product.slug]
  }
}

async function productJsonLd(sourceProduct: Product, lang: string) {
  const stock = await productStock(sourceProduct)
  return jsonLd(buildProductSchemaGraph(sourceProduct, lang, stock))
}

export async function generateMetadata(props: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await props.params
  const sourceProduct = getProductBySlug(slug)
  if (!sourceProduct) return {}

  const localizedContent = getLocalizedProductPageContent(sourceProduct, lang)
  const product = localizedContent.product
  const indexableLocales = productIndexableSeoLocales(sourceProduct.slug)
  const indexable = isSeoLocaleIndexable(lang, indexableLocales)
  const canonicalPath = canonicalSeoPath(lang, `/products/${sourceProduct.slug}`, indexableLocales)
  const purchaseNotice = localizedContent.purchaseNotice ?? getPurchaseNotice(sourceProduct)
  const noticeSentence = purchaseNotice ? ` ${purchaseNotice.metadataSentence}` : ''
  const shippingSentence = product.type === 'shop'
    ? localizedContent.shippingMetadataSentence
      ?? ' EU delivery addresses include free standard shipping; selected non-EU direct checkout destinations use a flat $150 shipping charge per order.'
    : ''
  const description = truncateMetadataDescription(
    `${product.tagline}.${noticeSentence}${shippingSentence} ${product.description}`
  )

  const fullTitle = `${product.name} | ${product.categoryLabel} | JKESS`
  const title = fullTitle.length > 60 ? `${product.name} | JKESS` : fullTitle

  return {
    title,
    description,
    keywords: productKeywords(product),
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      languages: productLanguageAlternates(sourceProduct),
    },
    robots: {
      index: indexable,
      follow: true,
      googleBot: {
        index: indexable,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: `${product.name} | JKESS`,
      description,
      url: absoluteUrl(canonicalPath),
      type: 'website',
      images: product.images[0] ? [absoluteUrl(product.images[0])] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | JKESS`,
      description,
      images: product.images[0] ? [absoluteUrl(product.images[0])] : [],
    },
  }
}

export default async function ProductPage(props: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await props.params
  const sourceProduct = getProductBySlug(slug)
  if (!sourceProduct) {
    return (
      <div className="min-h-screen bg-black pt-24 pb-16 flex items-center justify-center">
        <p className="text-gray-400">Product not found</p>
      </div>
    )
  }

  const localizedContent = getLocalizedProductPageContent(sourceProduct, lang)
  const purchaseNoticeText = getLocalizedProductExclusionLabel(sourceProduct, lang)
  const relatedProducts = isReviewedLocalizedProductRoute(sourceProduct, lang)
    ? []
    : getRelatedProducts(sourceProduct)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: await productJsonLd(sourceProduct, lang) }}
      />
      <ProductDetailClient
        product={localizedContent.product}
        lang={lang}
        relatedProducts={relatedProducts}
        useCases={localizedContent.useCases}
        seoContent={localizedContent.seoContent}
        purchaseNoticeText={purchaseNoticeText}
      />
    </>
  )
}
