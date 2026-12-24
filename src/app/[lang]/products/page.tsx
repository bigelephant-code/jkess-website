import { products } from '@/lib/products'
import { defaultLocale } from '@/i18n/config'
import { getCorePageCopy } from '@/lib/core-page-metadata'
import { getLocalizedProductPageContent } from '@/lib/product-localizations'
import {
  buildPageMetadata,
  canonicalSeoPath,
  coreLocalizedSeoLocales,
  isSeoLocaleIndexable,
  localizedSeoPath,
  productIndexableSeoLocales,
} from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'
import { jsonLd, organizationId } from '@/lib/structured-data'
import { faqJsonLd, pageFaqs } from '@/lib/page-faqs'
import { ProductsPageClient } from './client'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const copy = await getCorePageCopy(lang, 'products')
  return buildPageMetadata({
    lang,
    path: '/products',
    title: copy.title,
    description: copy.description,
    keywords: [
      'JKESS Battery Box',
      'JKESS products',
      'LiFePO4 battery kit',
      '6U rack battery kit',
      'high voltage BMS',
      'high voltage kit',
      'commercial ESS cabinet',
      'LiFePO4 storage system',
      'Spain LiFePO4 battery kit',
      'Austria battery kit shipping',
      'Belgium battery storage distributor',
      'Sweden commercial energy storage',
      'Denmark rack battery kit',
      'Portugal solar storage battery kit',
    ],
    image: '/images/og/og-home.jpg',
    indexableLocales: coreLocalizedSeoLocales,
  })
}

const BREADCRUMB_LABELS: Readonly<Record<string, { home: string; products: string }>> = {
  en: { home: 'Home', products: 'Products' },
  de: { home: 'Startseite', products: 'Produkte' },
  nl: { home: 'Startpagina', products: 'Producten' },
  fr: { home: 'Accueil', products: 'Produits' },
  es: { home: 'Inicio', products: 'Productos' },
  it: { home: 'Home', products: 'Prodotti' },
  pl: { home: 'Strona główna', products: 'Produkty' },
}

async function productsCollectionJsonLd(lang: string) {
  const schemaLang = isSeoLocaleIndexable(lang, coreLocalizedSeoLocales) ? lang : defaultLocale
  const copy = await getCorePageCopy(schemaLang, 'products')
  const url = absoluteUrl(
    canonicalSeoPath(schemaLang, '/products', coreLocalizedSeoLocales)
  )
  const homeUrl = absoluteUrl(localizedSeoPath(schemaLang, '/'))
  const collectionId = `${url}#collection`
  const itemListId = `${url}#product-list`
  const crumb = BREADCRUMB_LABELS[schemaLang] ?? BREADCRUMB_LABELS.en

  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': collectionId,
        name: copy.title,
        description: copy.description,
        inLanguage: schemaLang,
        url,
        mainEntityOfPage: url,
        publisher: { '@id': organizationId },
        mainEntity: {
          '@type': 'ItemList',
          '@id': itemListId,
          itemListOrder: 'https://schema.org/ItemListOrderAscending',
          numberOfItems: products.length,
          itemListElement: products.map((product, index) => {
            const localized = getLocalizedProductPageContent(product, schemaLang).product
            const productLocales = productIndexableSeoLocales(product.slug)
            const productLang = isSeoLocaleIndexable(schemaLang, productLocales) ? schemaLang : defaultLocale
            const productUrl = absoluteUrl(
              canonicalSeoPath(schemaLang, `/products/${product.slug}`, productLocales)
            )

            return {
              '@type': 'ListItem',
              position: index + 1,
              name: localized.name,
              url: productUrl,
              item: {
                '@type': 'WebPage',
                '@id': productUrl,
                name: localized.name,
                description: localized.description,
                inLanguage: productLang,
                url: productUrl,
                isPartOf: { '@id': collectionId },
                primaryImageOfPage: product.images[0]
                  ? {
                      '@type': 'ImageObject',
                      contentUrl: absoluteUrl(product.images[0]),
                    }
                  : undefined,
              },
            }
          }),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        inLanguage: schemaLang,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: crumb.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: crumb.products, item: url },
        ],
      },
      {
        ...faqJsonLd(pageFaqs.products),
        '@id': `${url}#faq`,
        inLanguage: defaultLocale,
        mainEntityOfPage: url,
      },
    ],
  })
}

export default async function ProductsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const schema = await productsCollectionJsonLd(lang)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
      <ProductsPageClient products={products} />
    </>
  )
}
