import type { Metadata } from 'next'
import { defaultLocale, isValidLocale, locales } from '@/i18n/config'
import type { LangCode } from '@/i18n/config'
import { absoluteUrl } from '@/lib/site'

export const englishOnlySeoLocales: readonly LangCode[] = ['en']
export const euSeoPilotLocales: readonly LangCode[] = ['de', 'fr', 'es', 'it', 'nl', 'pl']
export const flagshipEuSeoLocales: readonly LangCode[] = ['en', 'de', 'nl', 'fr', 'es', 'it', 'pl']
export const allPublishedSeoLocales: readonly LangCode[] = locales.map((locale) => locale.code)
export const coreLocalizedSeoLocales: readonly LangCode[] = allPublishedSeoLocales
export const productLocalizedSeoLocales: readonly LangCode[] = ['en', ...euSeoPilotLocales]
export const europeanCountryIndexableSeoLocalesByPath: Readonly<Record<string, readonly LangCode[]>> = {
  'europe/germany-lifepo4-battery-kit': ['en', 'de'],
  'europe/austria-lifepo4-battery-kit': ['en', 'de'],
  'europe/france-lifepo4-battery-kit': ['en', 'fr'],
  'europe/italy-lifepo4-battery-kit': ['en', 'it'],
  'europe/netherlands-lifepo4-battery-kit': ['en', 'nl'],
  'europe/belgium-lifepo4-battery-kit': ['en', 'nl', 'fr', 'de'],
  'europe/poland-lifepo4-battery-kit': ['en', 'pl'],
  'europe/spain-lifepo4-battery-kit': ['en', 'es'],
  'europe/portugal-lifepo4-battery-kit': ['en', 'pt'],
  'europe/sweden-lifepo4-battery-kit': ['en', 'sv'],
  'europe/denmark-lifepo4-battery-kit': ['en', 'da'],
}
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

const flagshipNonBrandPaths = new Set([
  'battery-box-manual',
  'battery-enclosures',
  'commercial-ess-cabinet-manufacturer',
])

const flagshipSpecificationPaths = new Set([
  'battery-enclosures/16kwh-lifepo4',
])

const flagshipTechnicalGuideSlugs = new Set([
  'bcu-vs-bmu',
])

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
  const normalized = pagePath.replace(/^\//, '')
  if (flagshipNonBrandPaths.has(normalized)) {
    return flagshipEuSeoLocales
  }
  const countryLocales = europeanCountryIndexableSeoLocalesByPath[normalized]
  if (countryLocales) {
    return countryLocales
  }
  return englishOnlySeoLocales
}

export function specificationPageIndexableSeoLocalesForPath(pagePath: string): readonly LangCode[] {
  const normalized = pagePath.replace(/^\//, '')
  return flagshipSpecificationPaths.has(normalized)
    ? flagshipEuSeoLocales
    : specificationPageIndexableSeoLocales
}

export function technicalGuideIndexableSeoLocalesForSlug(slug: string): readonly LangCode[] {
  return flagshipTechnicalGuideSlugs.has(slug)
    ? flagshipEuSeoLocales
    : technicalGuideIndexableSeoLocales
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

export function buildRobotsMetadata(indexable: boolean): NonNullable<Metadata['robots']> {
  if (!indexable) {
    return {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    }
  }

  return {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  }
}

export function ogImageForProduct(slug: string): string {
  switch (slug) {
    case 'battery-kit':
      return '/images/og/og-battery-kit.jpg'
    case '6u-battery-kit':
      return '/images/og/og-6u-battery-kit.jpg'
    case 'high-voltage-kit':
      return '/images/og/og-high-voltage-kit.jpg'
    case 'tness-ci-ess-cabinet':
      return '/images/og/og-tness-ci-ess.jpg'
    default:
      return '/images/og/og-home.jpg'
  }
}

export function ogImageForPath(pagePath: string, kind?: 'category' | 'solution' | 'guide'): string {
  const normalized = pagePath.replace(/^\/+/, '')
  if (normalized === '' || normalized === 'about' || normalized === 'contact') {
    return '/images/og/og-home.jpg'
  }
  if (
    normalized.includes('battery-box-manual') ||
    normalized.includes('battery-enclosure') ||
    normalized.includes('rack-battery') ||
    normalized.includes('energy-storage-enclosures') ||
    normalized.includes('lifepo4-battery-kit') ||
    normalized === 'downloads' ||
    normalized === 'europe'
  ) {
    return '/images/og/og-battery-enclosures.jpg'
  }
  if (
    normalized.includes('high-voltage') ||
    normalized.includes('bmu-battery-module') ||
    normalized.includes('bcu-vs-bmu')
  ) {
    return '/images/og/og-high-voltage-kit.jpg'
  }
  if (
    normalized.includes('commercial-') ||
    normalized.includes('peak-shaving') ||
    normalized.includes('ess-cooling') ||
    normalized.includes('applications/') ||
    normalized.includes('quote-preparation/')
  ) {
    return '/images/og/og-tness-ci-ess.jpg'
  }
  if (kind === 'guide' || normalized.startsWith('guides/') || normalized.startsWith('compare') || normalized === 'news') {
    return '/images/og/og-guides.jpg'
  }
  return '/images/og/og-home.jpg'
}

export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  keywords = [],
  image = '/images/og/og-home.jpg',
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
    robots: buildRobotsMetadata(indexable),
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
