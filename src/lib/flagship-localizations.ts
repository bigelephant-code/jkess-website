import type { NonBrandLandingPage } from '@/lib/non-brand-pages'
import type { TechnicalGuide } from '@/lib/technical-guides'
import {
  euWestFlagshipLocalizations,
  type FlagshipLocale,
  type FlagshipLocaleBundle,
  type LocalizedManualCheckoutCopy,
} from '@/lib/flagship-localizations-eu-west'
import { euSouthEastFlagshipLocalizations } from '@/lib/flagship-localizations-eu-south-east'

const flagshipLocalizations: Readonly<Record<FlagshipLocale, FlagshipLocaleBundle>> = {
  ...euWestFlagshipLocalizations,
  ...euSouthEastFlagshipLocalizations,
}

const DEFAULT_MANUAL_CHECKOUT_COPY: LocalizedManualCheckoutCopy = {
  eyebrow: 'Direct-checkout hardware',
  heading: 'Order the JKESS 51.2V LiFePO4 battery enclosure kits',
  metaNote: 'Battery cells not included · Free EU shipping',
  casterName: 'Caster Battery Kit (51.2V 15kWh/16kWh · JKLR)',
  casterSummary: 'Enclosure Only ($300) · +LCD & BMS ($400) · CCS ($599)',
  rackName: '6U Rack Battery Kit (51.2V 15kWh/16kWh · JKLU)',
  rackSummary: 'Enclosure Only ($280) · +LCD & BMS ($499) · CCS ($599)',
  cardFooter: 'Battery cells not included · Free EU shipping',
}

function getBundle(lang: string): FlagshipLocaleBundle | null {
  return (flagshipLocalizations as Record<string, FlagshipLocaleBundle | undefined>)[lang] ?? null
}

export function getLocalizedManualCheckoutCopy(lang: string): LocalizedManualCheckoutCopy {
  return getBundle(lang)?.manualCheckoutStrip ?? DEFAULT_MANUAL_CHECKOUT_COPY
}

export function localizeFlagshipNonBrandPage(
  page: NonBrandLandingPage,
  lang: string
): NonBrandLandingPage | null {
  if (lang === 'en') return page
  const bundle = getBundle(lang)
  if (!bundle) return null
  const override = (bundle.nonBrandPages as Record<string, typeof bundle.nonBrandPages['battery-box-manual'] | undefined>)[page.path]
  if (!override) return null
  return {
    ...page,
    ...override,
  }
}

export function localizeSpecificationLandingPage(
  page: NonBrandLandingPage,
  lang: string
): NonBrandLandingPage {
  if (lang === 'en') return page
  const bundle = getBundle(lang)
  if (!bundle) return page
  const override = (bundle.specificationPages as Record<string, typeof bundle.specificationPages['battery-enclosures/16kwh-lifepo4'] | undefined>)[page.path]
  if (!override) return page
  return {
    ...page,
    ...override,
  }
}

export function localizeTechnicalGuide(
  guide: TechnicalGuide,
  lang: string
): TechnicalGuide {
  if (lang === 'en') return guide
  const bundle = getBundle(lang)
  if (!bundle) return guide
  const override = (bundle.guides as Record<string, typeof bundle.guides['bcu-vs-bmu'] | undefined>)[guide.slug]
  if (!override) return guide
  return {
    ...guide,
    ...override,
  }
}
