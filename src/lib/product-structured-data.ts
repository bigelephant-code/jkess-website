import {
  getProductBuyingGuideLinks,
  getProductFaqs,
  getProductSeoContent,
  getProductUseCases,
  type Product,
} from '@/lib/products'
import { defaultLocale } from '@/i18n/config'
import { absoluteUrl } from '@/lib/site'
import {
  jkessOfferShippingDetailRefs,
  jkessOfferShippingDetails,
  merchantReturnPolicyId,
  organizationId,
} from '@/lib/structured-data'
import { productVariantCommerce, schemaAvailability } from '@/lib/commerce'
import { getLocalizedProductPageContent } from '@/lib/product-localizations'
import { canonicalSeoPath, localizedSeoPath } from '@/lib/seo'
import { buildVideoObjectSchemas, getVideosForProductSlug } from '@/lib/videos'

export type PurchaseNotice = {
  title: string
  description: string
  schemaValue: string
  metadataSentence: string
}

type ProductSchemaLabels = {
  batteryIncluded: string
  currentInventory: string
  inventoryValue: (stock: number) => string
  applications: string
  compatibleSystems: string
  selectionNotes: string
  projectFit: string
  installationNotes: string
  home: string
  products: string
  buyingGuidesFor: (name: string) => string
}

export function getPurchaseNotice(product: Product): PurchaseNotice | null {
  if (product.slug === 'battery-kit' || product.slug === '6u-battery-kit') {
    return {
      title: 'Battery cells are not included',
      description:
        'This listing is for the battery kit hardware only. The displayed price covers the enclosure and only the BMS/LCD hardware specified by the selected option. Compatible LiFePO4 cells must be purchased separately.',
      schemaValue: 'No — compatible LiFePO4 battery cells are sold separately',
      metadataSentence: 'Battery cells are not included.',
    }
  }

  if (product.slug === 'high-voltage-kit') {
    return {
      title: 'Battery cells and battery packs are not included',
      description:
        'This listing is for the selected high-voltage BMS control hardware only. The displayed price covers the chosen BCU master control box or BMU slave control box. Battery cells, battery modules, and complete battery packs must be purchased separately.',
      schemaValue: 'No — battery cells, battery modules, and complete battery packs are sold separately',
      metadataSentence: 'Battery cells and battery packs are not included.',
    }
  }

  return null
}

function productSchemaLabels(lang: string): ProductSchemaLabels {
  if (lang === 'de') {
    return {
      batteryIncluded: 'Batteriezellen enthalten',
      currentInventory: 'Aktueller Lagerbestand',
      inventoryValue: (stock) => `${stock} Stück`,
      applications: 'Anwendungen',
      compatibleSystems: 'Kompatible Systeme',
      selectionNotes: 'Auswahlhinweise',
      projectFit: 'Projekteignung',
      installationNotes: 'Installationshinweise',
      home: 'Startseite',
      products: 'Produkte',
      buyingGuidesFor: (name) => `Einkaufsratgeber für ${name}`,
    }
  }

  if (lang === 'nl') {
    return {
      batteryIncluded: 'Batterijcellen inbegrepen',
      currentInventory: 'Actuele voorraad',
      inventoryValue: (stock) => `${stock} stuks`,
      applications: 'Toepassingen',
      compatibleSystems: 'Compatibele systemen',
      selectionNotes: 'Selectie-opmerkingen',
      projectFit: 'Projectgeschiktheid',
      installationNotes: 'Installatie-opmerkingen',
      home: 'Startpagina',
      products: 'Producten',
      buyingGuidesFor: (name) => `Aankoopgidsen voor ${name}`,
    }
  }

  if (lang === 'fr') {
    return {
      batteryIncluded: 'Cellules de batterie incluses',
      currentInventory: 'Stock actuel',
      inventoryValue: (stock) => `${stock} unités`,
      applications: 'Applications',
      compatibleSystems: 'Systèmes compatibles',
      selectionNotes: 'Conseils de sélection',
      projectFit: 'Adéquation au projet',
      installationNotes: 'Conseils d’installation',
      home: 'Accueil',
      products: 'Produits',
      buyingGuidesFor: (name) => `Guides d’achat pour ${name}`,
    }
  }

  if (lang === 'es') {
    return {
      batteryIncluded: 'Celdas de batería incluidas',
      currentInventory: 'Inventario actual',
      inventoryValue: (stock) => `${stock} unidades`,
      applications: 'Aplicaciones',
      compatibleSystems: 'Sistemas compatibles',
      selectionNotes: 'Notas de selección',
      projectFit: 'Idoneidad para el proyecto',
      installationNotes: 'Notas de instalación',
      home: 'Inicio',
      products: 'Productos',
      buyingGuidesFor: (name) => `Guías de compra para ${name}`,
    }
  }

  if (lang === 'it') {
    return {
      batteryIncluded: 'Celle batteria incluse',
      currentInventory: 'Disponibilità attuale',
      inventoryValue: (stock) => `${stock} unità`,
      applications: 'Applicazioni',
      compatibleSystems: 'Sistemi compatibili',
      selectionNotes: 'Note di selezione',
      projectFit: 'Idoneità al progetto',
      installationNotes: 'Note di installazione',
      home: 'Home',
      products: 'Prodotti',
      buyingGuidesFor: (name) => `Guide all’acquisto per ${name}`,
    }
  }

  if (lang === 'pl') {
    return {
      batteryIncluded: 'Ogniwa baterii w zestawie',
      currentInventory: 'Aktualny stan magazynowy',
      inventoryValue: (stock) => `${stock} szt.`,
      applications: 'Zastosowania',
      compatibleSystems: 'Kompatybilne systemy',
      selectionNotes: 'Wskazówki wyboru',
      projectFit: 'Dopasowanie do projektu',
      installationNotes: 'Wskazówki montażowe',
      home: 'Strona główna',
      products: 'Produkty',
      buyingGuidesFor: (name) => `Poradniki zakupowe dla ${name}`,
    }
  }

  return {
    batteryIncluded: 'Battery Included',
    currentInventory: 'Current inventory',
    inventoryValue: (stock) => `${stock} units`,
    applications: 'Applications',
    compatibleSystems: 'Compatible Systems',
    selectionNotes: 'Selection Notes',
    projectFit: 'Project Fit',
    installationNotes: 'Installation Notes',
    home: 'Home',
    products: 'Products',
    buyingGuidesFor: (name) => `Buying guides for ${name}`,
  }
}

const VERIFIED_VARIANT_MPNS: Record<string, string> = {
  'battery-kit-1': 'JKLR010D',
  'battery-kit-2': 'JKLR015D',
  'battery-kit-3': 'JKLR020D',
  '6u-battery-kit-1': 'JKLU010D',
  '6u-battery-kit-2': 'JKLU015D',
  '6u-battery-kit-3': 'JKLU020D',
  'high-voltage-kit-1': 'HV-BC150',
  'high-voltage-kit-2': 'HV-B6U-100A',
  'high-voltage-kit-3': 'HV-BC250',
  'high-voltage-kit-4': 'HV-B6U-200A',
}

function variantMpn(product: Product, variant: ReturnType<typeof productVariantCommerce>[number]) {
  if (VERIFIED_VARIANT_MPNS[variant.sku]) {
    return VERIFIED_VARIANT_MPNS[variant.sku]
  }
  const model = product.specs.find((spec) => spec.key.toLowerCase().includes('model'))?.value
  return model ? `${model}-${variant.index + 1}` : variant.sku
}

export function buildProductSchemaGraph(
  sourceProduct: Product,
  lang: string,
  stock: number | null
) {
  const localizedContent = getLocalizedProductPageContent(sourceProduct, lang)
  const localizedRoute = Boolean(localizedContent.isLocalized)
  const schemaLang = localizedRoute ? lang : defaultLocale
  const p = localizedRoute ? localizedContent.product : sourceProduct
  const productPath = `/products/${sourceProduct.slug}`
  const url = absoluteUrl(localizedSeoPath(schemaLang, productPath))
  const images = p.images.map((img) => absoluteUrl(img))
  const faqs = localizedRoute
    ? localizedContent.product.localizedFaqs ?? getProductFaqs(sourceProduct)
    : getProductFaqs(sourceProduct)
  const buyingGuideItems = getProductBuyingGuideLinks(sourceProduct, schemaLang).map((guide, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'WebPage',
      name: guide.title,
      description: guide.description,
      url: absoluteUrl(canonicalSeoPath(schemaLang, guide.href)),
    },
  }))
  const useCases = localizedRoute ? localizedContent.useCases : getProductUseCases(sourceProduct)
  const seoContent = localizedRoute ? localizedContent.seoContent : getProductSeoContent(sourceProduct)
  const purchaseNotice = localizedRoute
    ? localizedContent.purchaseNotice ?? getPurchaseNotice(sourceProduct)
    : getPurchaseNotice(sourceProduct)
  const labels = productSchemaLabels(schemaLang)
  const additionalProperty = [
    ...(purchaseNotice
      ? [
          {
            '@type': 'PropertyValue',
            name: labels.batteryIncluded,
            value: purchaseNotice.schemaValue,
          },
        ]
      : []),
    ...p.specs.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.key,
      value: spec.value,
    })),
    ...(stock !== null
      ? [
          {
            '@type': 'PropertyValue',
            name: labels.currentInventory,
            value: labels.inventoryValue(stock),
          },
        ]
      : []),
    {
      '@type': 'PropertyValue',
      name: labels.applications,
      value: useCases.applications.join('; '),
    },
    {
      '@type': 'PropertyValue',
      name: labels.compatibleSystems,
      value: useCases.compatibleSystems.join('; '),
    },
    {
      '@type': 'PropertyValue',
      name: labels.selectionNotes,
      value: useCases.selectionNotes.join('; '),
    },
    {
      '@type': 'PropertyValue',
      name: labels.projectFit,
      value: seoContent.projectFit,
    },
    {
      '@type': 'PropertyValue',
      name: labels.installationNotes,
      value: seoContent.installationNotes.join('; '),
    },
  ]

  let primaryEntity: Record<string, unknown>
  if (p.type === 'shop') {
    const variants = productVariantCommerce(sourceProduct)
    const availability = schemaAvailability(stock ?? 0)
    const brand = { '@type': 'Brand', name: 'JKESS' }

    primaryEntity = {
      '@type': 'ProductGroup',
      '@id': `${url}#product-group`,
      productGroupID: sourceProduct.slug,
      name: p.name,
      description: p.description,
      inLanguage: schemaLang,
      brand,
      manufacturer: { '@id': organizationId },
      image: images,
      url,
      mainEntityOfPage: url,
      category: p.categoryLabel,
      variesBy: ['https://schema.org/model'],
      additionalProperty,
      hasVariant: variants.map((variant) => ({
        '@type': 'Product',
        '@id': `${url}#variant-${variant.sku}`,
        sku: variant.sku,
        mpn: variantMpn(sourceProduct, variant),
        inProductGroupWithID: sourceProduct.slug,
        name: `${p.name} - ${variant.label}`,
        description: p.description,
        image: images,
        brand,
        manufacturer: { '@id': organizationId },
        url,
        category: p.categoryLabel,
        offers: {
          '@type': 'Offer',
          sku: variant.sku,
          name: variant.label,
          price: variant.salePrice.toFixed(2),
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            priceType: 'https://schema.org/StrikethroughPrice',
            price: variant.regularPrice.toFixed(2),
            priceCurrency: 'USD',
          },
          availability,
          inventoryLevel:
            stock === null
              ? undefined
              : {
                  '@type': 'QuantitativeValue',
                  value: stock,
                },
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': organizationId },
          url,
          hasMerchantReturnPolicy: {
            '@id': merchantReturnPolicyId,
          },
          shippingDetails: jkessOfferShippingDetailRefs,
        },
      })),
    }
  } else {
    primaryEntity = {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: p.name,
      description: p.description,
      inLanguage: schemaLang,
      provider: { '@id': organizationId },
      image: images,
      url,
      mainEntityOfPage: url,
      serviceType: p.categoryLabel,
      category: p.categoryLabel,
      areaServed: 'Direct-checkout destinations plus quote-only project review regions',
      additionalProperty,
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntity,
      ...(p.type === 'shop' ? jkessOfferShippingDetails : []),
      {
        '@type': 'BreadcrumbList',
        inLanguage: schemaLang,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: labels.home,
            item: absoluteUrl(localizedSeoPath(schemaLang, '/')),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: labels.products,
            item: absoluteUrl(localizedSeoPath(schemaLang, '/products')),
          },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: schemaLang,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        inLanguage: schemaLang,
        name: labels.buyingGuidesFor(p.name),
        itemListElement: buyingGuideItems,
      },
      ...buildVideoObjectSchemas(getVideosForProductSlug(sourceProduct.slug), url),
    ],
  }
}
