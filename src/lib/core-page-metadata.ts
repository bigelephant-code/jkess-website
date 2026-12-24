import { defaultLocale, isValidLocale, type LangCode } from '@/i18n/config'
import { messageOverrides } from '@/i18n/message-overrides'
import { guideCopy } from '@/lib/products'

export type CoreLocalizedPageKey = 'home' | 'about' | 'products' | 'downloads' | 'contact'

type CoreSeoCopy = { title: string; description: string }

const englishCoreMetadata: Record<CoreLocalizedPageKey, CoreSeoCopy> = {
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

// High-intent native SEO metadata for Tier-1 European ESS / DIY LiFePO4 languages
const tierOneEuCoreMetadata: Partial<Record<LangCode, Partial<Record<CoreLocalizedPageKey, CoreSeoCopy>>>> = {
  de: {
    home: {
      title: 'JKESS | LiFePO4 Batteriegehäuse, Hochvolt-BMS & ESS',
      description:
        'JKESS (JKBMS) liefert 51,2V 15–16kWh LiFePO4 Batteriegehäuse-Bausätze (JKLR/JKLU), 100A/200A Hochvolt-BMS und Gewerbespeicher mit kostenlosem EU-Versand.',
    },
    products: {
      title: 'LiFePO4 Batteriegehäuse 15–16kWh, 6U Rack & HV-BMS | JKESS',
      description:
        'JKESS 51,2V LiFePO4 Bausätze mit Rollen (JKLR), 6U 19-Zoll-Rack-Kits (JKLU), 100A/200A Hochvolt-BMS und C&I ESS Schränke bestellen. Batteriezellen nicht enthalten.',
    },
    downloads: {
      title: 'JKESS Batteriebox Handbuch, 6U Datenblätter & BMS PDFs',
      description:
        'Offizielle JKESS Handbücher für 51,2V LiFePO4 Batteriegehäuse (JKLR/JKLU), 6U Rack-Spezifikationen, BMS-/BMU-Dokumente und LCD-Anleitungen herunterladen.',
    },
  },
  nl: {
    home: {
      title: 'JKESS | LiFePO4 Batterijbehuizing, HV-BMS & ESS Kits',
      description:
        'JKESS (JKBMS) levert 51,2V 15–16kWh LiFePO4 batterijbehuizing kits (JKLR/JKLU), 100A/200A hoogspannings-BMS en zakelijke ESS-kasten met gratis EU-verzending.',
    },
    products: {
      title: 'LiFePO4 Batterijbehuizing 15–16kWh, 6U Rack & BMS | JKESS',
      description:
        'Bestel JKESS 51,2V LiFePO4 batterijbehuizing met wielen (JKLR), 6U 19-inch rack kit (JKLU), 100A/200A HV-BMS en C&I ESS-kasten. Batterijcellen niet inbegrepen.',
    },
    downloads: {
      title: 'JKESS Batterijbox Handleiding, 6U Specs & BMS PDF',
      description:
        'Download officiële JKESS handleidingen voor 51,2V LiFePO4 batterijbehuizingen (JKLR/JKLU), 6U rack specificaties, BMS/BMU-documentatie en LCD-handleidingen.',
    },
  },
  fr: {
    home: {
      title: 'JKESS | Boîtier Batterie LiFePO4, BMS HV & Stockage ESS',
      description:
        'JKESS (JKBMS) fournit des kits boîtiers LiFePO4 51,2V 15–16kWh (JKLR/JKLU), BMS haute tension 100A/200A et armoires ESS C&I avec livraison gratuite en UE.',
    },
    products: {
      title: 'Boîtier Batterie LiFePO4 15–16kWh, Rack 6U & BMS | JKESS',
      description:
        'Commandez les kits boîtiers LiFePO4 51,2V sur roulettes (JKLR), rack 6U 19 pouces (JKLU), BMS haute tension 100A/200A et armoires ESS. Cellules non incluses.',
    },
    downloads: {
      title: 'Manuel Boîtier Batterie JKESS, Fiches 6U & Docs BMS',
      description:
        'Téléchargez les manuels officiels JKESS pour boîtiers LiFePO4 51,2V (JKLR/JKLU), spécifications rack 6U, documentation BMS/BMU et écrans LCD.',
    },
  },
  es: {
    home: {
      title: 'JKESS | Cajas Batería LiFePO4, BMS Alto Voltaje y ESS',
      description:
        'JKESS (JKBMS) suministra kits de cajas LiFePO4 51,2V 15–16kWh (JKLR/JKLU), BMS de alto voltaje 100A/200A y armarios ESS comerciales con envío gratis en la UE.',
    },
    products: {
      title: 'Kits Batería LiFePO4 15–16kWh, Rack 6U y BMS HV | JKESS',
      description:
        'Compre cajas de batería LiFePO4 51,2V con ruedas (JKLR), kits rack 6U (JKLU), BMS alto voltaje 100A/200A y armarios ESS C&I. Celdas de batería no incluidas.',
    },
    downloads: {
      title: 'Manual Caja Batería JKESS, Fichas 6U y Documentos BMS',
      description:
        'Descargue manuales oficiales de cajas LiFePO4 51,2V JKESS (JKLR/JKLU), especificaciones rack 6U, documentación técnica BMS/BMU y pantallas LCD.',
    },
  },
  it: {
    home: {
      title: 'JKESS | Box Batteria LiFePO4, BMS Alta Tensione & ESS',
      description:
        'JKESS (JKBMS) fornisce kit contenitori LiFePO4 51,2V 15–16kWh (JKLR/JKLU), BMS alta tensione 100A/200A e armadi ESS C&I con spedizione gratuita in UE.',
    },
    products: {
      title: 'Kit Box Batteria LiFePO4 15–16kWh, Rack 6U & BMS | JKESS',
      description:
        'Acquista kit box batteria LiFePO4 51,2V con ruote (JKLR), kit rack 6U 19 pollici (JKLU), BMS alta tensione 100A/200A e armadi ESS. Celle non incluse.',
    },
    downloads: {
      title: 'Manuale Box Batteria JKESS, Schede 6U e Documenti BMS',
      description:
        'Scarica i manuali ufficiali JKESS per box batteria LiFePO4 51,2V (JKLR/JKLU), specifiche rack 6U, documentazione BMS/BMU e display LCD.',
    },
  },
  pl: {
    home: {
      title: 'JKESS | Obudowy Baterii LiFePO4, BMS HV i Magazyny ESS',
      description:
        'JKESS (JKBMS) oferuje zestawy obudów LiFePO4 51,2V 15–16kWh (JKLR/JKLU), wysokonapięciowe BMS 100A/200A oraz szafy ESS C&I z darmową dostawą w UE.',
    },
    products: {
      title: 'Obudowa Baterii LiFePO4 15–16kWh, Rack 6U i BMS | JKESS',
      description:
        'Zamów zestawy obudów LiFePO4 51,2V na kółkach (JKLR), rack 6U 19 cali (JKLU), sterowniki HV BMS 100A/200A i szafy ESS C&I. Ogniwa nie są zawarte.',
    },
    downloads: {
      title: 'Instrukcja Obudowy Baterii JKESS, Specyfikacje 6U i BMS',
      description:
        'Pobierz oficjalne instrukcje obudów baterii LiFePO4 51,2V JKESS (JKLR/JKLU), specyfikacje rack 6U, dokumentację BMS/BMU oraz ekranów LCD.',
    },
  },
  sv: {
    home: {
      title: 'JKESS | LiFePO4 Batterilåda, Högspännings-BMS & ESS',
      description:
        'JKESS (JKBMS) levererar 51,2V 15–16kWh LiFePO4 batterihöljen (JKLR/JKLU), 100A/200A högspännings-BMS och C&I energilagringsskåp med fri EU-frakt.',
    },
    products: {
      title: 'LiFePO4 Batterikit 15–16kWh, 6U Rack & HV-BMS | JKESS',
      description:
        'Beställ JKESS 51,2V LiFePO4 batterilåda med hjul (JKLR), 6U 19-tums rackkit (JKLU), 100A/200A högspännings-BMS och C&I ESS-skåp. Battericeller ingår inte.',
    },
    downloads: {
      title: 'JKESS Batteribox Manual, 6U Datablad & BMS-dokument',
      description:
        'Ladda ner officiella JKESS manualer för 51,2V LiFePO4 batterilådor (JKLR/JKLU), 6U rackspecifikationer, BMS/BMU-dokument och LCD-manualer.',
    },
  },
  cs: {
    home: {
      title: 'JKESS | LiFePO4 Bateriové Boxy, VN BMS a Úložiště ESS',
      description:
        'JKESS (JKBMS) dodává 51,2V 15–16kWh LiFePO4 bateriové skříně (JKLR/JKLU), 100A/200A vysokonapěťové BMS a komerční ESS skříně s dopravou v EU zdarma.',
    },
    products: {
      title: 'LiFePO4 Bateriový Box 15–16kWh, 6U Rack a VN BMS | JKESS',
      description:
        'Objednejte sady bateriových boxů 51,2V LiFePO4 na kolečkách (JKLR), 6U rack sady (JKLU), 100A/200A VN BMS a C&I ESS skříně. Články nejsou součástí.',
    },
    downloads: {
      title: 'JKESS Manuál Bateriového Boxu, 6U Specifikace a BMS PDF',
      description:
        'Stáhněte oficiální manuály JKESS pro 51,2V LiFePO4 bateriové boxy (JKLR/JKLU), specifikace 6U rack, dokumentaci BMS/BMU a LCD displejů.',
    },
  },
  pt: {
    home: {
      title: 'JKESS | Caixas Bateria LiFePO4, BMS Alta Tensão & ESS',
      description:
        'JKESS (JKBMS) fornece kits de caixas LiFePO4 51,2V 15–16kWh (JKLR/JKLU), BMS de alta tensão 100A/200A e armários ESS comerciais com envio grátis na UE.',
    },
    products: {
      title: 'Kits Bateria LiFePO4 15–16kWh, Rack 6U e BMS HV | JKESS',
      description:
        'Compre kits de caixa de bateria LiFePO4 51,2V com rodas (JKLR), rack 6U 19 polegadas (JKLU), BMS alta tensão 100A/200A e armários ESS. Células não incluídas.',
    },
    downloads: {
      title: 'Manual Caixa Bateria JKESS, Fichas 6U e Documentos BMS',
      description:
        'Transfira manuais oficiais JKESS para caixas LiFePO4 51,2V (JKLR/JKLU), especificações rack 6U, documentação técnica BMS/BMU e ecrãs LCD.',
    },
  },
  ro: {
    home: {
      title: 'JKESS | Carcase Baterie LiFePO4, BMS HV și Sisteme ESS',
      description:
        'JKESS (JKBMS) oferă kituri carcase LiFePO4 51,2V 15–16kWh (JKLR/JKLU), BMS de înaltă tensiune 100A/200A și dulapuri ESS C&I cu livrare gratuită în UE.',
    },
    products: {
      title: 'Kit Carcasă Baterie LiFePO4 15–16kWh, Rack 6U & BMS | JKESS',
      description:
        'Comandați kituri carcasă LiFePO4 51,2V cu roți (JKLR), rack 6U 19 inch (JKLU), BMS înaltă tensiune 100A/200A și dulapuri ESS C&I. Celulele nu sunt incluse.',
    },
    downloads: {
      title: 'Manual Carcasă Baterie JKESS, Fișe 6U și Documente BMS',
      description:
        'Descărcați manuale oficiale JKESS pentru carcase LiFePO4 51,2V (JKLR/JKLU), specificații rack 6U, documentație tehnică BMS/BMU și ecrane LCD.',
    },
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
): Promise<CoreSeoCopy> {
  const validLang: LangCode = isValidLocale(lang) ? lang : defaultLocale
  if (validLang === 'en') {
    return englishCoreMetadata[pageKey]
  }

  const tierOne = tierOneEuCoreMetadata[validLang]?.[pageKey]
  if (tierOne) {
    return tierOne
  }

  const m = await loadLocaleMessages(validLang)
  const guide = guideCopy[validLang] || guideCopy.en

  switch (pageKey) {
    case 'home':
      return {
        title: `JKESS | ${guide.lifepo4Europe} & ${guide.hvEss}`.trim(),
        description: m['hero.subtitle'] || guide.desc,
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
        title: `${(m['productsSection.title'] || 'Products').trim()} — ${guide.enclosureEu} | JKESS`,
        description: m['productsSection.desc'] || guide.desc,
      }
    case 'downloads': {
      const dlTitle = (m['downloads.title'] || 'Downloads').trim()
      return {
        title: `${dlTitle} — ${guide.batteryBoxManual} | JKESS`,
        description: m['downloads.desc'] || guide.desc,
      }
    }
    case 'contact':
      return {
        title: `${(m['contactSection.title'] || 'Contact').trim()} | JKESS`,
        description: m['contactPage.desc'] || englishCoreMetadata.contact.description,
      }
  }
}
