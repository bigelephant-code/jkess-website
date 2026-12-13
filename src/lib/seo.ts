import type { Metadata } from 'next'
import { defaultLocale, isValidLocale, locales } from '@/i18n/config'
import type { LangCode } from '@/i18n/config'
import { absoluteUrl } from '@/lib/site'

export const englishOnlySeoLocales: readonly LangCode[] = ['en']
export const euSeoPilotLocales: readonly LangCode[] = ['de', 'fr', 'es', 'it', 'nl', 'pl']
export const allPublishedSeoLocales: readonly LangCode[] = locales.map((locale) => locale.code)
export const coreLocalizedSeoLocales: readonly LangCode[] = allPublishedSeoLocales
export const productLocalizedSeoLocales: readonly LangCode[] = ['en', ...euSeoPilotLocales]
export const europeanCountryIndexableSeoLocales: readonly LangCode[] = [
  'en',
  'de',
  'fr',
  'es',
  'it',
  'nl',
  'pt',
  'sv',
  'da',
  'pl',
]
export const fullyLocalizedSeoLocales: readonly LangCode[] = allPublishedSeoLocales
export const defaultIndexableSeoLocales: readonly LangCode[] = englishOnlySeoLocales
export const batteryKitIndexableSeoLocales: readonly LangCode[] = productLocalizedSeoLocales
export const authorizedDistributorIndexableSeoLocales: readonly LangCode[] = ['en', 'de']
export const policyIndexableSeoLocales: readonly LangCode[] = englishOnlySeoLocales
export const technicalGuideIndexableSeoLocales: readonly LangCode[] = englishOnlySeoLocales
export const specificationPageIndexableSeoLocales: readonly LangCode[] = englishOnlySeoLocales

const coreLocalizedStaticPaths = new Set([
  '',
  '/',
  '/about',
  '/products',
  '/downloads',
  '/contact',
])

const europeanCountryLandingPaths = new Set([
  'europe/germany-lifepo4-battery-kit',
  'europe/france-lifepo4-battery-kit',
  'europe/italy-lifepo4-battery-kit',
  'europe/netherlands-lifepo4-battery-kit',
  'europe/poland-lifepo4-battery-kit',
  'europe/spain-lifepo4-battery-kit',
  'europe/austria-lifepo4-battery-kit',
  'europe/belgium-lifepo4-battery-kit',
  'europe/sweden-lifepo4-battery-kit',
  'europe/denmark-lifepo4-battery-kit',
  'europe/portugal-lifepo4-battery-kit',
])

const productIndexableSeoLocalesBySlug: Readonly<Record<string, readonly LangCode[]>> = {
  'battery-kit': productLocalizedSeoLocales,
  '6u-battery-kit': productLocalizedSeoLocales,
  'high-voltage-kit': productLocalizedSeoLocales,
  'tness-ci-ess-cabinet': productLocalizedSeoLocales,
}

interface PageMetadataOptions {
  lang: string
  path: string
  title: string
  description: string
  keywords?: string[]
  image?: string
  indexableLocales?: readonly LangCode[]
  alternateLocales?: readonly LangCode[]
  openGraphLocale?: string
  openGraphAlternateLocales?: string[]
}

export function staticPathIndexableSeoLocales(path: string): readonly LangCode[] {
  const normalized = path === '' ? '/' : path.startsWith('/') ? path : `/${path}`
  if (normalized === '/authorized-distributors') {
    return authorizedDistributorIndexableSeoLocales
  }
  if (coreLocalizedStaticPaths.has(normalized)) {
    return coreLocalizedSeoLocales
  }
  return englishOnlySeoLocales
}

export function isEuropeanCountryLandingPath(pagePath: string): boolean {
  return europeanCountryLandingPaths.has(pagePath.replace(/^\//, ''))
}

export function nonBrandPageIndexableSeoLocales(pagePath: string): readonly LangCode[] {
  return isEuropeanCountryLandingPath(pagePath)
    ? europeanCountryIndexableSeoLocales
    : englishOnlySeoLocales
}

export function productIndexableSeoLocales(slug: string): readonly LangCode[] {
  return productIndexableSeoLocalesBySlug[slug] ?? productLocalizedSeoLocales
}

export function localizedSeoPath(lang: string, path: string) {
  const validLang = isValidLocale(lang) ? lang : defaultLocale
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  if (validLang === defaultLocale) return normalizedPath
  return `/${validLang}${normalizedPath === '/' ? '' : normalizedPath}`
}

export function pageLanguageAlternates(
  path: string,
  localeCodes: readonly LangCode[] = englishOnlySeoLocales
) {
  return {
    ...Object.fromEntries(
      localeCodes.map((code) => [
        code,
        absoluteUrl(localizedSeoPath(code, path)),
      ])
    ),
    'x-default': absoluteUrl(localizedSeoPath(defaultLocale, path)),
  }
}

export function isSeoLocaleIndexable(
  lang: string,
  indexableLocales: readonly LangCode[] = englishOnlySeoLocales
) {
  return indexableLocales.includes(lang as LangCode)
}

export function canonicalSeoPath(
  lang: string,
  path: string,
  indexableLocales: readonly LangCode[] = englishOnlySeoLocales
) {
  return localizedSeoPath(isSeoLocaleIndexable(lang, indexableLocales) ? lang : defaultLocale, path)
}

export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  keywords = [],
  image = '/images/news-featured-energy-storage.jpg',
  indexableLocales = englishOnlySeoLocales,
  alternateLocales,
  openGraphLocale,
  openGraphAlternateLocales,
}: PageMetadataOptions): Metadata {
  const indexable = isSeoLocaleIndexable(lang, indexableLocales)
  const canonicalPath = canonicalSeoPath(lang, path, indexableLocales)
  const imageUrl = absoluteUrl(image)
  const resolvedAlternateLocales = alternateLocales ?? indexableLocales

  return {
    title,
    description,
    keywords,
    applicationName: 'JKESS',
    creator: 'JKBMS Electronic Technology Co.,Ltd',
    publisher: 'JKBMS Electronic Technology Co.,Ltd',
    robots: {
      index: indexable,
      follow: true,
      googleBot: {
        index: indexable,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      languages: pageLanguageAlternates(path, resolvedAlternateLocales),
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(canonicalPath),
      siteName: 'JKESS',
      locale: openGraphLocale,
      alternateLocale: openGraphAlternateLocales,
      type: 'website',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}
