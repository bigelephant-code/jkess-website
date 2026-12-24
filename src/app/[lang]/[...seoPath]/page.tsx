import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { productVariantCommerce } from '@/lib/commerce'
import { getProductBySlug } from '@/lib/products'
import {
  getNonBrandLandingPage,
  localizeNonBrandLandingPage,
  nonBrandLandingPages,
  type NonBrandLandingPage,
} from '@/lib/non-brand-pages'
import {
  buildRobotsMetadata,
  canonicalSeoPath,
  isSeoLocaleIndexable,
  localizedSeoPath,
  nonBrandPageIndexableSeoLocales,
  ogImageForPath,
  pageLanguageAlternates,
} from '@/lib/seo'
import { getLocalizedUiCopy } from '@/lib/localized-ui'
import { getLocalizedManualCheckoutCopy } from '@/lib/flagship-localizations'
import { resolveNonBrandBreadcrumbItems } from '@/lib/breadcrumbs'
import { absoluteUrl } from '@/lib/site'
import { jsonLd, organizationId } from '@/lib/structured-data'
import DiyCompatibilityCallout, {
  shouldShowDiyCompatibilityCallout,
} from '@/components/DiyCompatibilityCallout'
import VideoGallerySection from '@/components/VideoGallerySection'
import { buildVideoObjectSchemas, getVideosByIds } from '@/lib/videos'

interface PageProps {
  params: Promise<{ lang: string; seoPath: string[] }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return nonBrandLandingPages.map((page) => ({
    seoPath: page.path.split('/'),
  }))
}

function pagePath(segments: string[]) {
  return segments.join('/')
}

function pageKeywords(page: NonBrandLandingPage) {
  return Array.from(new Set([
    page.title,
    page.eyebrow,
    ...page.highlights.map((highlight) => highlight.value),
    ...page.products.map((product) => product.label),
    ...page.related.map((link) => link.label),
    ...page.faqs.slice(0, 2).map((faq) => faq.question),
  ])).slice(0, 14)
}

function nonBrandUiCopy(lang: string) {
  const ui = getLocalizedUiCopy(lang)
  return {
    requestSupport: ui.requestSupport,
    viewDownloads: ui.viewDownloads,
    beforeQuote: ui.beforeQuote,
    prepareInputs: ui.prepareInputs,
    prepareInputsBody: ui.prepareInputsBody,
    startInquiry: ui.startInquiry,
    relevantProducts: ui.relevantProducts,
    continueSpec: ui.continueSpec,
    viewProductDetails: ui.viewProductDetails,
    faqEyebrow: ui.faqEyebrow,
    faqTitle: ui.faqTitle,
    relatedPages: ui.relatedPages,
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, seoPath } = await params
  const sourcePage = getNonBrandLandingPage(pagePath(seoPath))
  if (!sourcePage) return {}
  const page = localizeNonBrandLandingPage(sourcePage, lang)

  const path = `/${page.path}`
  const indexableLocales = nonBrandPageIndexableSeoLocales(sourcePage.path)
  const canonical = absoluteUrl(canonicalSeoPath(lang, path, indexableLocales))
  const indexable = isSeoLocaleIndexable(lang, indexableLocales)

  const ogImageUrl = absoluteUrl(ogImageForPath(sourcePage.path, sourcePage.kind))

  return {
    title: `${page.seoTitle ?? page.title} | JKESS`,
    description: page.description,
    keywords: pageKeywords(page),
    alternates: {
      canonical,
      languages: pageLanguageAlternates(path, indexableLocales),
    },
    robots: buildRobotsMetadata(indexable),
    openGraph: {
      type: page.kind === 'guide' ? 'article' : 'website',
      title: page.title,
      description: page.description,
      url: canonical,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [ogImageUrl],
    },
  }
}

function landingPageJsonLd(page: NonBrandLandingPage, lang: string) {
  const path = `/${page.path}`
  const indexableLocales = nonBrandPageIndexableSeoLocales(page.path)
  const schemaLang = isSeoLocaleIndexable(lang, indexableLocales) ? lang : 'en'
  const url = absoluteUrl(canonicalSeoPath(lang, path, indexableLocales))
  const primaryType = page.kind === 'category' ? 'CollectionPage' : page.kind === 'guide' ? 'TechArticle' : 'WebPage'
  const ui = nonBrandUiCopy(schemaLang)

  const primaryEntity: Record<string, unknown> = {
    '@type': primaryType,
    '@id': `${url}#page`,
    name: page.title,
    headline: page.title,
    description: page.description,
    url,
    image: absoluteUrl(page.image),
    inLanguage: schemaLang,
    publisher: { '@id': organizationId },
    mainEntityOfPage: url,
  }

  if (page.kind === 'guide') {
    primaryEntity.author = { '@id': organizationId }
    primaryEntity.datePublished = '2026-06-28'
    primaryEntity.dateModified = page.path === 'battery-box-manual' ? '2026-12-25' : '2026-08-10'
  }

  const productItems = page.products
    .map((item, index) => {
      const product = getProductBySlug(item.slug)
      if (!product) return null
      const productUrl = absoluteUrl(canonicalSeoPath(lang, `/products/${product.slug}`))

      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'WebPage',
          name: product.name,
          description: item.description,
          image: product.images[0] ? absoluteUrl(product.images[0]) : undefined,
          url: productUrl,
          about: {
            '@type': 'Thing',
            name: product.name,
          },
        },
      }
    })
    .filter(Boolean)
  const relatedPageItems = page.related.map((link, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'WebPage',
      name: link.label,
      description: link.description,
      url: absoluteUrl(canonicalSeoPath(lang, link.href)),
    },
  }))

  const manualVideos = page.path === 'battery-box-manual' ? getVideosByIds(['bms-app-log-export-guide']) : []

  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: resolveNonBrandBreadcrumbItems(page, lang),
      },
      {
        '@type': 'ItemList',
        name: `${ui.relevantProducts}: ${page.title}`,
        itemListElement: productItems,
      },
      {
        '@type': 'ItemList',
        name: `${ui.relatedPages}: ${page.title}`,
        itemListElement: relatedPageItems,
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      ...buildVideoObjectSchemas(manualVideos, url),
    ],
  })
}

export default async function NonBrandLandingPage({ params }: PageProps) {
  const { lang, seoPath } = await params
  const sourcePage = getNonBrandLandingPage(pagePath(seoPath))
  if (!sourcePage) notFound()
  const page = localizeNonBrandLandingPage(sourcePage, lang)

  const products = page.products
    .map((item) => ({ item, product: getProductBySlug(item.slug) }))
    .filter((entry) => entry.product)

  const quoteHref = localizedSeoPath(lang, '/shipping-quote')
  const downloadsHref = localizedSeoPath(lang, '/downloads')
  const ui = nonBrandUiCopy(lang)
  const manualCopy = getLocalizedManualCheckoutCopy(lang)
  const manualDirectCheckoutKits = sourcePage.path === 'battery-box-manual'
    ? (['battery-kit', '6u-battery-kit'] as const).flatMap((slug) => {
        const kit = getProductBySlug(slug)
        if (!kit) return []
        const variants = productVariantCommerce(kit)
        const prices = variants.map((v) => v.salePrice)
        if (prices.length === 0) return []
        const minPrice = Math.min(...prices)
        const maxPrice = Math.max(...prices)
        return [{
          slug: kit.slug,
          name: slug === 'battery-kit' ? manualCopy.casterName : manualCopy.rackName,
          priceRange: `$${minPrice}–$${maxPrice}`,
          summary: slug === 'battery-kit' ? manualCopy.casterSummary : manualCopy.rackSummary,
          image: kit.images[0] || '/images/battery-kit-hero.webp',
          href: localizedSeoPath(lang, `/products/${kit.slug}`),
        }]
      })
    : []
  const showDiyCompatibilityCallout = shouldShowDiyCompatibilityCallout(sourcePage.path)
  const manualVideos = sourcePage.path === 'battery-box-manual' ? getVideosByIds(['bms-app-log-export-guide']) : []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: landingPageJsonLd(page, lang) }}
      />

      <div className="min-h-screen bg-white text-gray-950">
        <header className="relative isolate overflow-hidden bg-black pt-24">
          <Image
            src={page.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/45" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-400">
                {page.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-6xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl">
                {page.intro}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={quoteHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-green-400"
                >
                  {ui.requestSupport} <ArrowRight size={17} />
                </Link>
                <Link
                  href={downloadsHref}
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  {ui.viewDownloads}
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className="border-b border-gray-100 bg-gray-50">
            <div className="mx-auto grid max-w-7xl gap-px bg-gray-200 px-6 py-px sm:grid-cols-2 lg:grid-cols-4 lg:px-0">
              {page.highlights.map((highlight) => (
                <div key={highlight.label} className="bg-white px-6 py-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    {highlight.label}
                  </p>
                  <p className="mt-2 text-base font-bold text-gray-950">{highlight.value}</p>
                </div>
              ))}
            </div>
          </section>

          {manualDirectCheckoutKits.length > 0 && (
            <section
              aria-label={manualCopy.eyebrow}
              className="border-b border-gray-200 bg-white"
            >
              <div className="mx-auto max-w-7xl px-6 py-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      {manualCopy.eyebrow}
                    </p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-950 sm:text-2xl">
                      {manualCopy.heading}
                    </h2>
                  </div>
                  <p className="text-xs font-semibold text-gray-600">
                    {manualCopy.metaNote}
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {manualDirectCheckoutKits.map((kit) => (
                    <Link
                      key={kit.slug}
                      href={kit.href}
                      className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition hover:border-green-500 hover:bg-white hover:shadow-sm"
                    >
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <Image
                          src={kit.image}
                          alt={kit.name}
                          fill
                          sizes="96px"
                          className="object-contain p-2 transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold text-gray-950 group-hover:text-green-700">
                            {kit.name}
                          </h3>
                          <span className="text-base font-extrabold text-green-700">
                            {kit.priceRange}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-gray-600">
                          {kit.summary}
                        </p>
                        <p className="mt-1 text-xs font-medium text-gray-500">
                          {manualCopy.cardFooter}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-gray-950 group-hover:text-green-700">
                          {ui.viewProductDetails} <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
              <article className="space-y-16">
                {page.sections.map((section) => (
                  <section key={section.title}>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-950">
                      {section.title}
                    </h2>
                    <div className="mt-5 space-y-4 text-base leading-8 text-gray-600">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-6 grid gap-3">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-700"
                          >
                            <CheckCircle2 className="mt-0.5 shrink-0 text-green-600" size={18} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </article>

              <aside className="h-fit rounded-2xl border border-gray-200 bg-gray-950 p-6 text-white lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                  {ui.beforeQuote}
                </p>
                <h2 className="mt-3 text-2xl font-bold">{ui.prepareInputs}</h2>
                <p className="mt-4 text-sm leading-6 text-gray-300">
                  {ui.prepareInputsBody}
                </p>
                <Link
                  href={quoteHref}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-gray-100"
                >
                  {ui.startInquiry} <ArrowRight size={16} />
                </Link>
              </aside>
            </div>
          </section>

          <section className="bg-gray-950 py-20 text-white md:py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-400">
                  {ui.relevantProducts}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                  {ui.continueSpec}
                </h2>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {products.map(({ item, product }) => {
                  if (!product) return null
                  return (
                    <Link
                      key={product.slug}
                      href={localizedSeoPath(lang, `/products/${product.slug}`)}
                      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-green-400/50 hover:bg-white/[0.07]"
                    >
                      <div className="relative aspect-[16/8] overflow-hidden bg-black">
                        {product.images[0] && (
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-contain p-6 transition duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold">{item.label}</h3>
                        <p className="mt-3 text-sm leading-6 text-gray-300">{item.description}</p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-400">
                          {ui.viewProductDetails} <ArrowRight size={15} />
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                  {ui.faqEyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight">{ui.faqTitle}</h2>
              </div>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {page.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="cursor-pointer list-none pr-8 text-base font-bold text-gray-950">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-gray-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {manualVideos.length > 0 && (
            <div className="border-t border-gray-100">
              <VideoGallerySection
                videos={manualVideos}
                eyebrow="JK-PB V19 Diagnostics Video"
                title="How to Export JK BMS App System Logs"
                description="Quick factory walkthrough for exporting BMS event and fault logs during JKLR / JKLU battery box commissioning."
                theme="light"
              />
            </div>
          )}

          {showDiyCompatibilityCallout && <DiyCompatibilityCallout />}

          <section className="border-t border-gray-100 bg-gray-50 py-16">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="text-2xl font-bold text-gray-950">{ui.relatedPages}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {page.related.map((link) => (
                  <Link
                    key={link.href}
                    href={localizedSeoPath(lang, link.href)}
                    className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-green-400 hover:shadow-sm"
                  >
                    <h3 className="flex items-center justify-between gap-4 text-lg font-bold text-gray-950">
                      {link.label}
                      <ArrowRight className="shrink-0 text-green-600 transition group-hover:translate-x-1" size={18} />
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{link.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
