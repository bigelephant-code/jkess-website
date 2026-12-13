import { defaultLocale, isValidLocale, type LangCode } from '@/i18n/config'
import { messageOverrides } from '@/i18n/message-overrides'

export type CoreLocalizedPageKey = 'home' | 'about' | 'products' | 'downloads' | 'contact'

const englishCoreMetadata: Record<CoreLocalizedPageKey, { title: string; description: string }> = {
  home: {
    title: 'JKESS | BMS, Battery Kits and Energy Storage Systems',
    description:
      'JKESS is the official energy storage brand of JKBMS, supplying BMS hardware, LiFePO4 battery kits, high-voltage BMS, and commercial energy storage systems.',
  },
  about: {
    title: 'About JKESS | JKBMS Energy Storage Manufacturer',
    description:
      'JKESS began as a team in 2017, JKBMS was established in 2023, and the brand launched in 2024. Factory scale, global warehouses, R&D, and distributors.',
  },
  products: {
    title: 'JKESS Battery Box, LiFePO4 Kits, 6U Rack & HV BMS',
    description:
      'Shop JKESS Battery Box enclosures, 15–16kWh LiFePO4 battery kits, 6U rack kits, 100A/200A high-voltage BMS hardware, and C&I ESS cabinets with EU shipping.',
  },
  downloads: {
    title: 'JKESS Battery Box Manual and BMS Documents',
    description:
      'Download JKESS battery box manuals, 6U battery kit specifications, roller enclosure documents, BMS and BMU resources, and LCD manuals.',
  },
  contact: {
    title: 'Contact JKESS | Energy Storage Project Inquiry',
    description:
      'Contact JKESS for battery kit, BMS, high voltage kit, and commercial energy storage cabinet project inquiries.',
  },
}

async function loadLocaleMessages(locale: LangCode): Promise<Record<string, string>> {
  let messages: Record<string, string>
  try {
    messages = (await import(`../../messages/${locale}.json`)).default
  } catch {
    messages = (await import(`../../messages/${defaultLocale}.json`)).default
  }
  return {
    ...messages,
    ...(messageOverrides[locale] || {}),
  }
}

export async function getCorePageCopy(
  lang: string,
  pageKey: CoreLocalizedPageKey
): Promise<{ title: string; description: string }> {
  const validLang: LangCode = isValidLocale(lang) ? lang : defaultLocale
  if (validLang === 'en') {
    return englishCoreMetadata[pageKey]
  }

  const m = await loadLocaleMessages(validLang)
  switch (pageKey) {
    case 'home':
      return {
        title: `JKESS | ${m['hero.title.part1']} ${m['hero.title.part2']}`.trim(),
        description: m['hero.subtitle'] || englishCoreMetadata.home.description,
      }
    case 'about': {
      const aboutTitle = (m['about.title'] || 'About JKESS').trim()
      return {
        title: aboutTitle.includes('JKESS') ? aboutTitle : `${aboutTitle} | JKESS`,
        description: m['about.heroDesc'] || englishCoreMetadata.about.description,
      }
    }
    case 'products':
      return {
        title: `${(m['productsSection.title'] || 'Products').trim()} | JKESS`,
        description: m['productsSection.desc'] || englishCoreMetadata.products.description,
      }
    case 'downloads': {
      const dlTitle = (m['downloads.title'] || 'Downloads').trim()
      const prodLabel = (m['nav.products'] || '').trim()
      return {
        title: prodLabel ? `${dlTitle} — ${prodLabel} | JKESS` : `${dlTitle} | JKESS`,
        description: m['downloads.desc'] || englishCoreMetadata.downloads.description,
      }
    }
    case 'contact':
      return {
        title: `${(m['contactSection.title'] || 'Contact').trim()} | JKESS`,
        description: m['contactPage.desc'] || englishCoreMetadata.contact.description,
      }
  }
}
