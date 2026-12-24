import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { getProductBySlug } from '@/lib/products'
import { getLocalizedProductPageContent } from '@/lib/product-localizations'
import { localizeTechnicalGuide } from '@/lib/flagship-localizations'
import type { TechnicalGuide } from '@/lib/technical-guides'
import { absoluteUrl } from '@/lib/site'
import { jsonLd, organizationId } from '@/lib/structured-data'
import { buildVideoObjectSchemas, getVideosByIds } from '@/lib/videos'
import VideoGallerySection from '@/components/VideoGallerySection'
import {
  buildRobotsMetadata,
  canonicalSeoPath,
  isSeoLocaleIndexable,
  localizedSeoPath,
  ogImageForPath,
  pageLanguageAlternates,
  productIndexableSeoLocales,
  technicalGuideIndexableSeoLocalesForSlug,
} from '@/lib/seo'
import { getLocalizedUiCopy } from '@/lib/localized-ui'

function formatGuideDate(isoDate: string, lang: string) {
  try {
    return new Intl.DateTimeFormat(lang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(`${isoDate}T00:00:00Z`))
  } catch {
    return isoDate
  }
}

function guideKeywords(guide: TechnicalGuide) {
  return Array.from(new Set([
    guide.title,
    guide.eyebrow,
    ...guide.sections.slice(0, 3).map((section) => section.title),
    ...guide.takeaways.slice(0, 3),
    ...guide.relatedLinks.map((item) => item.label),
  ])).slice(0, 14)
}

export function buildTechnicalGuideMetadata(sourceGuide: TechnicalGuide, lang: string): Metadata {
  const guide = localizeTechnicalGuide(sourceGuide, lang)
  const path = `/guides/${sourceGuide.slug}`
  const indexableLocales = technicalGuideIndexableSeoLocalesForSlug(sourceGuide.slug)
  const canonical = absoluteUrl(canonicalSeoPath(lang, path, indexableLocales))
  const indexable = isSeoLocaleIndexable(lang, indexableLocales)

  const ogImageUrl = absoluteUrl(ogImageForPath(path, 'guide'))

  return {
    title: `${guide.seoTitle} | JKESS`,
    description: guide.description,
    keywords: guideKeywords(guide),
    alternates: {
      canonical,
      languages: pageLanguageAlternates(path, indexableLocales),
    },
    robots: buildRobotsMetadata(indexable),
    openGraph: {
      type: 'article',
      title: guide.title,
      description: guide.description,
      url: canonical,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
      images: [ogImageUrl],
    },
  }
}

const HV_KIT_CTA_BY_LOCALE: Readonly<Record<string, string>> = {
  de: 'Hochvolt-BMS-Kit entdecken',
  nl: 'Bekijk hoogspannings-BMS-kit',
  fr: 'Découvrir le kit BMS haute tension',
  es: 'Ver kit BMS de alta tensión',
  it: 'Scopri il kit BMS alta tensione',
  pl: 'Zobacz zestaw BMS wysokiego napięcia',
}

export function buildGuideSchemaGraph(guide: TechnicalGuide, lang: string) {
  const path = `/guides/${guide.slug}`
  const indexableLocales = technicalGuideIndexableSeoLocalesForSlug(guide.slug)
  const schemaLang = isSeoLocaleIndexable(lang, indexableLocales) ? lang : 'en'
  const url = absoluteUrl(canonicalSeoPath(lang, path, indexableLocales))
  const homeUrl = absoluteUrl(localizedSeoPath(schemaLang, '/'))
  const technicalGuidesUrl = absoluteUrl(canonicalSeoPath(schemaLang, '/news'))
  const ui = getLocalizedUiCopy(schemaLang)
  const embeddedVideos = guide.videoIds ? getVideosByIds(guide.videoIds) : []

  const productItems = guide.relatedProducts
    .map((slug, index) => {
      const sourceProduct = getProductBySlug(slug)
      if (!sourceProduct) return null
      const product = getLocalizedProductPageContent(sourceProduct, schemaLang).product

      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'WebPage',
          name: product.name,
          description: product.tagline,
          image: product.images[0] ? absoluteUrl(product.images[0]) : undefined,
          url: absoluteUrl(canonicalSeoPath(schemaLang, `/products/${product.slug}`, productIndexableSeoLocales(product.slug))),
          about: {
            '@type': 'Thing',
            name: product.name,
          },
        },
      }
    })
    .filter(Boolean)
  const relatedPageItems = guide.relatedLinks.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'WebPage',
      name: item.label,
      url: absoluteUrl(localizedSeoPath(schemaLang, item.href)),
    },
  }))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: guide.title,
        name: guide.title,
        description: guide.description,
        image: absoluteUrl(guide.image),
        url,
        mainEntityOfPage: url,
        inLanguage: schemaLang,
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        author: { '@id': organizationId },
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'BreadcrumbList',
        inLanguage: schemaLang,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: ui.technicalGuides, item: technicalGuidesUrl },
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        inLanguage: schemaLang,
        name: `${ui.relevantProducts}: ${guide.title}`,
        itemListElement: productItems,
      },
      {
        '@type': 'ItemList',
        inLanguage: schemaLang,
        name: `${ui.readMore}: ${guide.title}`,
        itemListElement: relatedPageItems,
      },
      ...(guide.howTo
        ? [
            {
              '@type': 'HowTo',
              '@id': `${url}#howto`,
              name: guide.howTo.name,
              description: guide.howTo.description,
              ...(guide.howTo.totalTime ? { totalTime: guide.howTo.totalTime } : {}),
              inLanguage: schemaLang,
              step: guide.howTo.steps.map((step, index) => ({
                '@type': 'HowToStep',
                position: index + 1,
                name: step.name,
                text: step.text,
              })),
            },
          ]
        : []),
      ...(guide.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              inLanguage: schemaLang,
              mainEntity: guide.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
      ...buildVideoObjectSchemas(embeddedVideos, url),
    ],
  }
}

function guideJsonLd(guide: TechnicalGuide, lang: string) {
  return jsonLd(buildGuideSchemaGraph(guide, lang))
}

export default function TechnicalGuideArticle({
  guide: sourceGuide,
  lang,
}: {
  guide: TechnicalGuide
  lang: string
}) {
  const guide = localizeTechnicalGuide(sourceGuide, lang)
  const products = guide.relatedProducts
    .map((slug) => {
      const product = getProductBySlug(slug)
      return product ? getLocalizedProductPageContent(product, lang).product : null
    })
    .filter(Boolean)
  const embeddedVideos = guide.videoIds ? getVideosByIds(guide.videoIds) : []
  const ui = getLocalizedUiCopy(lang)
  const hvKitCtaLabel = HV_KIT_CTA_BY_LOCALE[lang] ?? 'Explore High Voltage BMS Kit'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: guideJsonLd(guide, lang) }}
      />
      <div className="min-h-screen bg-white text-gray-950">
        <header className="relative isolate overflow-hidden bg-black pt-24">
          <Image src={guide.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/45" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-400">{guide.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-6xl">{guide.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl">{guide.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
                <span>
                  {ui.updated}{' '}
                  <time dateTime={guide.dateModified}>{formatGuideDate(guide.dateModified, lang)}</time>
                </span>
                <span>•</span>
                <span>{ui.technicalGuides}</span>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
              <article className="min-w-0 space-y-16">
                {guide.sections.map((section) => (
                  <section key={section.title}>
                    <h2 className="text-3xl font-bold tracking-tight">{section.title}</h2>
                    <div className="mt-5 space-y-4 text-base leading-8 text-gray-600">
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    {section.table && (
                      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                          <caption className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-700">
                            {section.table.caption}
                          </caption>
                          <thead>
                            <tr className="border-b border-gray-200 bg-gray-950 text-white">
                              {section.table.headers.map((header) => (
                                <th key={header} scope="col" className="px-4 py-3 font-semibold">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {section.table.rows.map((row, rowIndex) => (
                              <tr key={`${section.title}-row-${rowIndex}`} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'}>
                                {row.map((cell, cellIndex) =>
                                  cellIndex === 0 ? (
                                    <th key={`${rowIndex}-${cellIndex}`} scope="row" className="px-4 py-3 font-semibold text-gray-950 align-top">
                                      {cell}
                                    </th>
                                  ) : (
                                    <td key={`${rowIndex}-${cellIndex}`} className="px-4 py-3 text-gray-700 align-top">
                                      {cell}
                                    </td>
                                  )
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {section.bullets && (
                      <ul className="mt-6 grid gap-3">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-700">
                            <CheckCircle2 className="mt-0.5 shrink-0 text-green-600" size={18} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {guide.howTo && (
                  <section aria-label={guide.howTo.name} className="rounded-2xl border border-green-200 bg-green-50/40 p-6 md:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">Step-by-step commissioning checklist</p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950">{guide.howTo.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{guide.howTo.description}</p>
                    <ol className="mt-6 space-y-4">
                      {guide.howTo.steps.map((step, index) => (
                        <li key={step.name} className="flex items-start gap-4 rounded-xl border border-green-100 bg-white p-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">
                            {index + 1}
                          </span>
                          <div>
                            <h3 className="text-sm font-bold text-gray-950">{step.name}</h3>
                            <p className="mt-1 text-sm leading-6 text-gray-600">{step.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </article>

              <aside className="h-fit rounded-2xl border border-gray-200 bg-gray-950 p-6 text-white lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-widest text-green-400">{ui.topic}</p>
                <div className="mt-5 space-y-4">
                  {guide.takeaways.map((takeaway) => (
                    <div key={takeaway} className="flex items-start gap-3 text-sm leading-6 text-gray-300">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-green-400" size={17} />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
                {guide.relatedProducts.includes('high-voltage-kit') && (
                  <Link href={localizedSeoPath(lang, '/products/high-voltage-kit')} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-green-400">
                    {hvKitCtaLabel} <ArrowRight size={16} />
                  </Link>
                )}
                <Link href={localizedSeoPath(lang, '/shipping-quote')} className={`${guide.relatedProducts.includes('high-voltage-kit') ? 'mt-3' : 'mt-7'} inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-gray-100`}>
                  {ui.requestProjectQuote} <ArrowRight size={16} />
                </Link>
                <Link href={localizedSeoPath(lang, '/downloads')} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/10">
                  {ui.viewDownloads} <ArrowRight size={16} />
                </Link>
              </aside>
            </div>
          </section>

          {embeddedVideos.length > 0 && (
            <div className="border-t border-gray-100">
              <VideoGallerySection
                videos={embeddedVideos}
                eyebrow="Official JKESS Video Reference"
                title="Watch Step-by-Step Factory Installation & Diagnostics Videos"
                description="Click any video card to load the official MP4 stream on demand with zero layout shift."
                theme="light"
              />
            </div>
          )}

          <section className="bg-gray-950 py-20 text-white">
            <div className="mx-auto max-w-7xl px-6">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-400">{ui.relevantProducts}</p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {products.map((product) => product && (
                  <Link key={product.slug} href={localizedSeoPath(lang, `/products/${product.slug}`)} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-green-400/50 hover:bg-white/[0.07]">
                    <p className="text-xs font-bold uppercase tracking-widest text-green-400">{product.categoryLabel}</p>
                    <h2 className="mt-3 text-xl font-bold">{product.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-gray-300">{product.tagline}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-400">{ui.viewProductDetails} <ArrowRight size={15} /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {guide.faqs.length > 0 && (
            <section className="border-t border-gray-100 bg-white py-20">
              <div className="mx-auto max-w-7xl px-6">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">{ui.faqEyebrow}</p>
                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                  {guide.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                      <h2 className="text-lg font-bold leading-7 text-gray-950">{faq.question}</h2>
                      <p className="mt-3 text-sm leading-7 text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="border-t border-gray-100 bg-gray-50 py-16">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="text-2xl font-bold">{ui.readMore}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {guide.relatedLinks.map((item) => (
                  <Link key={item.href} href={localizedSeoPath(lang, item.href)} className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 font-bold transition hover:border-green-400">
                    <span>{item.label}</span>
                    <ArrowRight className="shrink-0 text-green-600 transition group-hover:translate-x-1" size={17} />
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
