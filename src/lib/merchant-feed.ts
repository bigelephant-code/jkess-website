import { createHash } from 'node:crypto'
import { products } from '@/lib/products'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { merchantAvailability, productVariantCommerce } from '@/lib/commerce'
import { INITIAL_INVENTORY, isManagedInventorySlug } from '@/lib/inventory-catalog'
import { euCountries, FLAT_RATE_SHIPPING_USD } from '@/lib/shipping-zones'
import { getLocalizedProductPageContent } from '@/lib/product-localizations'
import { localizedSeoPath } from '@/lib/seo'

export type MerchantFeedLocale = 'en' | 'de' | 'nl' | 'fr' | 'es' | 'it' | 'pl'

export const MERCHANT_FEED_LOCALES: readonly MerchantFeedLocale[] = [
  'en',
  'de',
  'nl',
  'fr',
  'es',
  'it',
  'pl',
]

// All 26 EU countries supported by Google Merchant Center (5932288255).
// Matches euCountries in shipping-zones.ts minus SI (not supported by GMC target feeds).
const GMC_EXCLUDED_EU_CODES = new Set(['SI'])
const GMC_EU_SHIPPING_COUNTRIES = euCountries
  .map((country) => country.code)
  .filter((code) => !GMC_EXCLUDED_EU_CODES.has(code))

const FEED_LAST_MODIFIED = 'Fri, 25 Dec 2026 00:00:00 GMT'

type VerifiedPhysicalProfile = {
  mpn: string
  colorKey: 'white' | 'black'
  shippingWeight: string
  shippingLength: string
  shippingWidth: string
  shippingHeight: string
}

// Verified from official JKESS 2026 English specifications & selection guides:
// - JKLR010D/015D/020D (Wheeled 51.2V 16S LiFePO4 kit, Galvanized Steel Sheet)
// - JKLU010D/015D/020D (6U 19-inch Rack 51.2V 16S LiFePO4 kit, Galvanized Steel Sheet)
// - HV-BC150 / HV-BC250 (100A/200A HV Master Control Box, RAL9003 Signal White)
// - HV-B6U (HV 6U Slave Control Box with BMU-H5-16, RAL9003 Signal White)
const VERIFIED_SKU_PROFILES: Record<string, VerifiedPhysicalProfile> = {
  'battery-kit-1': {
    mpn: 'JKLR010D',
    colorKey: 'white',
    shippingWeight: '27 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '83.5 cm',
  },
  'battery-kit-2': {
    mpn: 'JKLR015D',
    colorKey: 'white',
    shippingWeight: '27 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '83.5 cm',
  },
  'battery-kit-3': {
    mpn: 'JKLR020D',
    colorKey: 'white',
    shippingWeight: '29 kg',
    shippingLength: '40 cm',
    shippingWidth: '28 cm',
    shippingHeight: '84.5 cm',
  },
  '6u-battery-kit-1': {
    mpn: 'JKLU010D',
    colorKey: 'black',
    shippingWeight: '23 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  '6u-battery-kit-2': {
    mpn: 'JKLU015D',
    colorKey: 'black',
    shippingWeight: '23 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  '6u-battery-kit-3': {
    mpn: 'JKLU020D',
    colorKey: 'black',
    shippingWeight: '25 kg',
    shippingLength: '73.5 cm',
    shippingWidth: '42 cm',
    shippingHeight: '27 cm',
  },
  'high-voltage-kit-1': {
    mpn: 'HV-BC150',
    colorKey: 'white',
    shippingWeight: '18.1 kg',
    shippingLength: '55 cm',
    shippingWidth: '48.2 cm',
    shippingHeight: '17.5 cm',
  },
  'high-voltage-kit-2': {
    mpn: 'HV-B6U-100A',
    colorKey: 'white',
    shippingWeight: '19.7 kg',
    shippingLength: '74.15 cm',
    shippingWidth: '48 cm',
    shippingHeight: '26.45 cm',
  },
  'high-voltage-kit-3': {
    mpn: 'HV-BC250',
    colorKey: 'white',
    shippingWeight: '22.9 kg',
    shippingLength: '55 cm',
    shippingWidth: '48.2 cm',
    shippingHeight: '26.5 cm',
  },
  'high-voltage-kit-4': {
    mpn: 'HV-B6U-200A',
    colorKey: 'white',
    shippingWeight: '19.7 kg',
    shippingLength: '74.15 cm',
    shippingWidth: '48 cm',
    shippingHeight: '26.45 cm',
  },
}

type FeedLocaleCopy = {
  channelTitle: string
  channelDescription: string
  material: string
  colors: { white: string; black: string }
  specsSectionName: string
  euShippingService: string
  usShippingService: string
  variantLabel: (englishLabel: string) => string
  title: (slug: string, englishVariantLabel: string) => string
  highlights: (slug: string, englishVariantLabel: string) => string[]
}

const FEED_COPY: Readonly<Record<MerchantFeedLocale, FeedLocaleCopy>> = {
  en: {
    channelTitle: 'JKESS direct checkout products',
    channelDescription:
      'JKESS battery enclosure kits and high-voltage BMS control hardware available for direct checkout in supported destinations.',
    material: 'Galvanized Steel Sheet',
    colors: { white: 'White', black: 'Black' },
    specsSectionName: 'Technical specifications',
    euShippingService: 'EU standard shipping',
    usShippingService: 'US standard shipping',
    variantLabel: (label) => label,
    title: (slug, label) => {
      if (slug === 'battery-kit') {
        return `JKESS 51.2V LiFePO4 Battery Enclosure Kit (With Caster, 15kWh/16kWh 280Ah-320Ah) - ${label} (Cells Not Included)`
      }
      if (slug === '6u-battery-kit') {
        return `JKESS 6U 51.2V LiFePO4 Rack Battery Enclosure Kit (15kWh/16kWh 280Ah-320Ah) - ${label} (Cells Not Included)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const specSuffix = isMaster
        ? 'BCU-B3, 1500V ESS Detection, CAN/RS485/isoSPI'
        : 'BMU-H5-16, 16-Cell 2A Active Balancing, ESS'
      return `JKESS High-Voltage BMS Control Box - ${label} (${specSuffix})`
    },
    highlights: (slug, label) => {
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLR020D includes LCD display, JK-PB V19 BMS, and CCS integrated busbar with CAN/RS485'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLR010D includes 4.3-inch LCD display and JK-PB V19 BMS with CAN 2.0 / RS485'
              : 'Model JKLR015D enclosure-only galvanized steel sheet and caster kit for custom BMS builds'
        return [
          `Battery cells not included; enclosure and assembly hardware kit only (${label})`,
          'Compatible with 16S 280Ah-320Ah LiFePO4 cells for 51.2V 15kWh/16kWh assembled storage',
          'Galvanized steel sheet IP54-rated enclosure (835 x 400 x 280 mm) with 4 heavy-duty casters',
          variantBullet,
          `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping; 1-year hardware warranty`,
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLU020D includes 4.3-inch LCD, JK-PB V19 BMS, and CCS integrated busbar with CAN/RS485'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLU010D includes 4.3-inch LCD and JK-PB V19 BMS with CAN 2.0 / RS485 inverter support'
              : 'Model JKLU015D enclosure-only 6U rack galvanized steel kit for separately sourced BMS'
        return [
          `Battery cells not included; 6U 19-inch rack enclosure kit only (${label})`,
          'Supports 16S 280Ah-320Ah LiFePO4 cells for 51.2V 15kWh/16kWh assembled rack storage',
          'Galvanized steel sheet IP20 indoor rack enclosure (735 x 420 x 270 mm, ~23-25 kg empty)',
          variantBullet,
          `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping; 1-year hardware warranty`,
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'BCU-B3 master control box (HV-BC150/HV-BC250) with ISO 26262-oriented design and 1500V detection'
        : 'BMU-H5-16 slave control box (HV-B6U) with 16-cell sampling and 2A active balancing'
      return [
        `Single ${label} only; battery cells, racks, PCS, and EMS not included`,
        controllerBullet,
        'CAN x2, RS485 x4, and isoSPI daisy-chain interfaces; -25°C to +85°C operating range',
        'Voltage accuracy +/-5mV BMU or <=1% BCU; >=20MOhm insulation with HV interlock',
        `Free EU standard shipping; $${FLAT_RATE_SHIPPING_USD} flat-rate US shipping for ESS projects`,
      ]
    },
  },
  de: {
    channelTitle: 'JKESS Direktkauf-Produkte (Deutsch)',
    channelDescription:
      'JKESS LiFePO4 Batteriegehäuse-Bausätze aus verzinktem Stahlblech und Hochvolt-BMS-Steuerboxen mit kostenlosem EU-Standardversand.',
    material: 'Verzinktes Stahlblech',
    colors: { white: 'Weiß', black: 'Schwarz' },
    specsSectionName: 'Technische Spezifikationen',
    euShippingService: 'EU-Standardversand',
    usShippingService: 'US-Standardversand',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Gehäuse + LCD + BMS',
        'Enclosure Only': 'Nur Gehäuse',
        'CCS Version': 'CCS-Version',
        '100A Master Control Box': '100A Master-Steuerbox',
        '100A Slave Control Box': '100A Slave-Steuerbox',
        '200A Master Control Box': '200A Master-Steuerbox',
        '200A Slave Control Box': '200A Slave-Steuerbox',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.de.variantLabel(label)
      if (slug === 'battery-kit') {
        return `JKESS 51,2V LiFePO4 Batteriegehäuse Bausatz mit Rollen (15kWh/16kWh 280Ah-320Ah) - ${v} (Ohne Zellen)`
      }
      if (slug === '6u-battery-kit') {
        return `JKESS 6U 51,2V LiFePO4 Rack-Batteriegehäuse Bausatz (15kWh/16kWh 280Ah-320Ah) - ${v} (Ohne Zellen)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S 2A aktives Balancing'
      return `JKESS Hochvolt-BMS Steuerbox - ${v} (${suffix}, Ohne Zellen)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.de.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modell JKLR020D inkl. 4,3-Zoll-LCD, JK-PB V19 BMS und integrierter CCS-Sammelschiene (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modell JKLR010D inkl. 4,3-Zoll-LCD-Display und JK-PB V19 BMS (200A / 2A aktives Balancing)'
              : 'Modell JKLR015D Nur-Gehäuse aus verzinktem Stahlblech mit Rollen für eigene BMS-Konzepte'
        return [
          `Ohne Batteriezellen; ausschließlich Batteriegehäuse- und Montage-Hardware (${v})`,
          'Kompatibel mit 16S 280Ah–320Ah LiFePO4-Zellen für 51,2V 15kWh/16kWh Heimspeicher',
          'Verzinktes Stahlblech, IP54-Gehäuse (835 × 400 × 280 mm) mit 4 Schwerlastrollen (2 mit Bremse)',
          variantBullet,
          'Kostenloser EU-Standardversand; 1 Jahr Hardware-Garantie von JKESS',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modell JKLU020D inkl. 4,3-Zoll-LCD, JK-PB V19 BMS und integrierter CCS-Sammelschiene (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modell JKLU010D inkl. 4,3-Zoll-LCD und JK-PB V19 BMS mit CAN 2.0 / RS485 Wechselrichter-Support'
              : 'Modell JKLU015D 6U-Rack-Gehäuse aus verzinktem Stahlblech ohne Elektronik'
        return [
          `Ohne Batteriezellen; 6U 19-Zoll Rack-Batteriegehäuse Bausatz (${v})`,
          'Geeignet für 16S 280Ah–320Ah LiFePO4-Zellen für 51,2V 15kWh/16kWh Rack-Speicher',
          'Verzinktes Stahlblech, IP20 Innenraum-Rackgehäuse (735 × 420 × 270 mm, ca. 23–25 kg leer)',
          variantBullet,
          'Kostenloser EU-Standardversand; 1 Jahr Hardware-Garantie von JKESS',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'BCU-B3 Master-Steuerbox (HV-BC150/HV-BC250) mit 1500V ESS-Erfassung und ISO-26262-Design'
        : 'BMU-H5-16 Slave-Steuerbox (HV-B6U) mit 16-Zellen-Messung und 2A aktivem Balancing'
      return [
        `Einzelne ${v}; Batteriezellen, Module, Racks, PCS und EMS sind nicht enthalten`,
        controllerBullet,
        '2× CAN, 4× RS485 und isoSPI-Daisy-Chain; Betriebstemperatur -25 °C bis +85 °C',
        'Spannungsgenauigkeit ±5 mV BMU / ≤1% BCU; Isolationsüberwachung ≥20 MΩ mit HV-Interlock',
        'Kostenloser EU-Standardversand für gewerbliche ESS-Projekte',
      ]
    },
  },
  nl: {
    channelTitle: 'JKESS Direct bestelbare producten (Nederlands)',
    channelDescription:
      'JKESS LiFePO4 batterijbehuizingkits van gegalvaniseerd plaatstaal en hoogspannings-BMS besturingsboxen met gratis EU-standaardverzending.',
    material: 'Gegalvaniseerd plaatstaal',
    colors: { white: 'Wit', black: 'Zwart' },
    specsSectionName: 'Technische specificaties',
    euShippingService: 'EU-standaardverzending',
    usShippingService: 'VS-standaardverzending',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Behuizing + LCD + BMS',
        'Enclosure Only': 'Alleen behuizing',
        'CCS Version': 'CCS-versie',
        '100A Master Control Box': '100A Master-besturingsbox',
        '100A Slave Control Box': '100A Slave-besturingsbox',
        '200A Master Control Box': '200A Master-besturingsbox',
        '200A Slave Control Box': '200A Slave-besturingsbox',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.nl.variantLabel(label)
      if (slug === 'battery-kit') {
        return `JKESS 51,2V LiFePO4 Batterijbehuizing met Wielen (15kWh/16kWh 280Ah-320Ah) - ${v} (Zonder cellen)`
      }
      if (slug === '6u-battery-kit') {
        return `JKESS 6U 51,2V LiFePO4 Rack Batterijbehuizing Kit (15kWh/16kWh 280Ah-320Ah) - ${v} (Zonder cellen)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S 2A actief balanceren'
      return `JKESS Hoogspannings-BMS Besturingsbox - ${v} (${suffix}, Zonder cellen)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.nl.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLR020D met 4,3-inch LCD, JK-PB V19 BMS en geïntegreerde CCS-busbar (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLR010D met 4,3-inch LCD-display en JK-PB V19 BMS (200A / 2A actief balanceren)'
              : 'Model JKLR015D alleen behuizing van gegalvaniseerd plaatstaal met wielen voor eigen BMS'
        return [
          `Zonder batterijcellen; uitsluitend behuizing- en montagehardware (${v})`,
          'Geschikt voor 16S 280Ah–320Ah LiFePO4-cellen voor 51,2V 15kWh/16kWh thuisbatterij',
          'Gegalvaniseerd plaatstaal, IP54-behuizing (835 × 400 × 280 mm) met 4 zwenkwielen (2 geremd)',
          variantBullet,
          'Gratis EU-standaardverzending; 1 jaar hardwaregarantie van JKESS',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLU020D met 4,3-inch LCD, JK-PB V19 BMS en geïntegreerde CCS-busbar (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLU010D met 4,3-inch LCD en JK-PB V19 BMS met CAN 2.0 / RS485 omvormerondersteuning'
              : 'Model JKLU015D 6U rackbehuizing van gegalvaniseerd plaatstaal zonder elektronica'
        return [
          `Zonder batterijcellen; 6U 19-inch rack batterijbehuizing kit (${v})`,
          'Ondersteunt 16S 280Ah–320Ah LiFePO4-cellen voor 51,2V 15kWh/16kWh rackopslag',
          'Gegalvaniseerd plaatstaal, IP20 indoor rackbehuizing (735 × 420 × 270 mm, ca. 23–25 kg leeg)',
          variantBullet,
          'Gratis EU-standaardverzending; 1 jaar hardwaregarantie van JKESS',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'BCU-B3 masterbox (HV-BC150/HV-BC250) met 1500V ESS-detectie en ISO 26262-gericht ontwerp'
        : 'BMU-H5-16 slavebox (HV-B6U) met 16-cel bewaking en 2A actief balanceren'
      return [
        `Enkele ${v}; batterijcellen, modules, racks, PCS en EMS niet inbegrepen`,
        controllerBullet,
        '2× CAN, 4× RS485 en isoSPI daisy-chain; temperatuurbereik -25 °C tot +85 °C',
        'Spanningsnauwkeurigheid ±5 mV BMU / ≤1% BCU; isolatie ≥20 MΩ met HV-interlock',
        'Gratis EU-standaardverzending voor commerciële ESS-projecten',
      ]
    },
  },
  fr: {
    channelTitle: 'Produits JKESS en commande directe (Français)',
    channelDescription:
      'Kits de boîtiers batterie LiFePO4 JKESS en tôle d’acier galvanisé et boîtiers BMS haute tension avec livraison standard gratuite dans l’UE.',
    material: 'Tôle d’acier galvanisé',
    colors: { white: 'Blanc', black: 'Noir' },
    specsSectionName: 'Spécifications techniques',
    euShippingService: 'Livraison standard UE',
    usShippingService: 'Livraison standard US',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Boîtier + LCD + BMS',
        'Enclosure Only': 'Boîtier seul',
        'CCS Version': 'Version CCS',
        '100A Master Control Box': 'Boîtier Maître 100A',
        '100A Slave Control Box': 'Boîtier Esclave 100A',
        '200A Master Control Box': 'Boîtier Maître 200A',
        '200A Slave Control Box': 'Boîtier Esclave 200A',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.fr.variantLabel(label)
      if (slug === 'battery-kit') {
        return `Kit Boîtier Batterie LiFePO4 51,2V JKESS sur Roulettes (15kWh/16kWh 280Ah-320Ah) - ${v} (Sans cellules)`
      }
      if (slug === '6u-battery-kit') {
        return `Kit Boîtier Batterie Rack 6U 51,2V LiFePO4 JKESS (15kWh/16kWh 280Ah-320Ah) - ${v} (Sans cellules)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S équilibrage actif 2A'
      return `Boîtier de Contrôle BMS Haute Tension JKESS - ${v} (${suffix}, Sans cellules)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.fr.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modèle JKLR020D avec écran LCD 4,3", JK-PB V19 BMS et jeu de barres CCS intégré (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modèle JKLR010D avec écran LCD 4,3" et JK-PB V19 BMS (200A / équilibrage actif 2A)'
              : 'Modèle JKLR015D boîtier seul en tôle d’acier galvanisé sur roulettes pour BMS externe'
        return [
          `Sans cellules de batterie ; kit de boîtier et matériel d’assemblage uniquement (${v})`,
          'Compatible cellules 16S 280Ah–320Ah LiFePO4 pour stockage assemblé 51,2V 15kWh/16kWh',
          'Tôle d’acier galvanisé, boîtier IP54 (835 × 400 × 280 mm) avec 4 roulettes robustes (2 freinées)',
          variantBullet,
          'Livraison standard UE gratuite ; garantie matériel JKESS 1 an',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modèle JKLU020D avec LCD 4,3", JK-PB V19 BMS et jeu de barres CCS intégré (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modèle JKLU010D avec LCD 4,3" et JK-PB V19 BMS compatible onduleurs CAN 2.0 / RS485'
              : 'Modèle JKLU015D boîtier rack 6U seul en tôle d’acier galvanisé sans électronique'
        return [
          `Sans cellules de batterie ; kit boîtier rack 19 pouces 6U uniquement (${v})`,
          'Compatible cellules 16S 280Ah–320Ah LiFePO4 pour modules rack 51,2V 15kWh/16kWh',
          'Tôle d’acier galvanisé, boîtier rack intérieur IP20 (735 × 420 × 270 mm, env. 23–25 kg vide)',
          variantBullet,
          'Livraison standard UE gratuite ; garantie matériel JKESS 1 an',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'Boîtier maître BCU-B3 (HV-BC150/HV-BC250) avec détection 1500V ESS et conception ISO 26262'
        : 'Boîtier esclave BMU-H5-16 (HV-B6U) avec mesure 16 cellules et équilibrage actif 2A'
      return [
        `${v} unique ; cellules, modules, racks, PCS et EMS non inclus`,
        controllerBullet,
        '2× CAN, 4× RS485 et chaîne isoSPI ; fonctionnement de -25 °C à +85 °C',
        'Précision tension ±5 mV BMU / ≤1% BCU ; isolement ≥20 MΩ avec verrouillage HV',
        'Livraison standard UE gratuite pour projets de stockage ESS',
      ]
    },
  },
  es: {
    channelTitle: 'Productos JKESS con compra directa (Español)',
    channelDescription:
      'Kits de cajas de batería LiFePO4 JKESS de chapa de acero galvanizado y cajas BMS de alta tensión con envío estándar gratuito en la UE.',
    material: 'Chapa de acero galvanizado',
    colors: { white: 'Blanco', black: 'Negro' },
    specsSectionName: 'Especificaciones técnicas',
    euShippingService: 'Envío estándar UE',
    usShippingService: 'Envío estándar EE. UU.',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Caja + LCD + BMS',
        'Enclosure Only': 'Solo caja',
        'CCS Version': 'Versión CCS',
        '100A Master Control Box': 'Caja Maestra 100A',
        '100A Slave Control Box': 'Caja Esclava 100A',
        '200A Master Control Box': 'Caja Maestra 200A',
        '200A Slave Control Box': 'Caja Esclava 200A',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.es.variantLabel(label)
      if (slug === 'battery-kit') {
        return `Kit Caja Batería LiFePO4 51,2V JKESS con Ruedas (15kWh/16kWh 280Ah-320Ah) - ${v} (Sin celdas)`
      }
      if (slug === '6u-battery-kit') {
        return `Kit Caja Batería Rack 6U 51,2V LiFePO4 JKESS (15kWh/16kWh 280Ah-320Ah) - ${v} (Sin celdas)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S balanceo activo 2A'
      return `Caja de Control BMS Alta Tensión JKESS - ${v} (${suffix}, Sin celdas)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.es.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modelo JKLR020D con pantalla LCD 4,3", BMS JK-PB V19 y barra colectora CCS integrada (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modelo JKLR010D con LCD 4,3" y BMS JK-PB V19 (200A / balanceo activo 2A)'
              : 'Modelo JKLR015D solo caja de chapa de acero galvanizado con ruedas para BMS propio'
        return [
          `Sin celdas de batería; solo caja y hardware de montaje (${v})`,
          'Compatible con celdas 16S 280Ah–320Ah LiFePO4 para almacenamiento de 51,2V 15kWh/16kWh',
          'Chapa de acero galvanizado, caja IP54 (835 × 400 × 280 mm) con 4 ruedas reforzadas (2 con freno)',
          variantBullet,
          'Envío estándar gratuito en la UE; 1 año de garantía de hardware JKESS',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modelo JKLU020D con LCD 4,3", BMS JK-PB V19 y barra colectora CCS integrada (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modelo JKLU010D con LCD 4,3" y BMS JK-PB V19 compatible con inversores CAN 2.0 / RS485'
              : 'Modelo JKLU015D solo caja rack 6U de chapa de acero galvanizado sin electrónica'
        return [
          `Sin celdas de batería; solo kit de caja rack 19 pulgadas 6U (${v})`,
          'Admite celdas 16S 280Ah–320Ah LiFePO4 para módulos rack de 51,2V 15kWh/16kWh',
          'Chapa de acero galvanizado, caja rack interior IP20 (735 × 420 × 270 mm, aprox. 23–25 kg vacía)',
          variantBullet,
          'Envío estándar gratuito en la UE; 1 año de garantía de hardware JKESS',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'Caja maestra BCU-B3 (HV-BC150/HV-BC250) con detección 1500V ESS y diseño orientado ISO 26262'
        : 'Caja esclava BMU-H5-16 (HV-B6U) con medición de 16 celdas y balanceo activo 2A'
      return [
        `Solo una ${v}; celdas, módulos, racks, PCS y EMS no incluidos`,
        controllerBullet,
        '2× CAN, 4× RS485 y cadena isoSPI; rango operativo de -25 °C a +85 °C',
        'Precisión de tensión ±5 mV BMU / ≤1% BCU; aislamiento ≥20 MΩ con enclavamiento HV',
        'Envío estándar gratuito en la UE para proyectos ESS',
      ]
    },
  },
  it: {
    channelTitle: 'Prodotti JKESS con acquisto diretto (Italiano)',
    channelDescription:
      'Kit contenitori batteria LiFePO4 JKESS in lamiera d’acciaio zincato e centraline BMS alta tensione con spedizione standard gratuita in UE.',
    material: 'Lamiera d’acciaio zincato',
    colors: { white: 'Bianco', black: 'Nero' },
    specsSectionName: 'Specifiche tecniche',
    euShippingService: 'Spedizione standard UE',
    usShippingService: 'Spedizione standard USA',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Contenitore + LCD + BMS',
        'Enclosure Only': 'Solo contenitore',
        'CCS Version': 'Versione CCS',
        '100A Master Control Box': 'Centralina Master 100A',
        '100A Slave Control Box': 'Centralina Slave 100A',
        '200A Master Control Box': 'Centralina Master 200A',
        '200A Slave Control Box': 'Centralina Slave 200A',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.it.variantLabel(label)
      if (slug === 'battery-kit') {
        return `Kit Contenitore Batteria LiFePO4 51,2V JKESS con Ruote (15kWh/16kWh 280Ah-320Ah) - ${v} (Senza celle)`
      }
      if (slug === '6u-battery-kit') {
        return `Kit Contenitore Batteria Rack 6U 51,2V LiFePO4 JKESS (15kWh/16kWh 280Ah-320Ah) - ${v} (Senza celle)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S bilanciamento attivo 2A'
      return `Centralina BMS Alta Tensione JKESS - ${v} (${suffix}, Senza celle)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.it.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modello JKLR020D con display LCD 4,3", BMS JK-PB V19 e busbar CCS integrata (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modello JKLR010D con LCD 4,3" e BMS JK-PB V19 (200A / bilanciamento attivo 2A)'
              : 'Modello JKLR015D solo contenitore in lamiera d’acciaio zincato con ruote per BMS separato'
        return [
          `Senza celle batteria; solo contenitore e hardware di montaggio (${v})`,
          'Compatibile con celle 16S 280Ah–320Ah LiFePO4 per accumulo assemblato 51,2V 15kWh/16kWh',
          'Lamiera d’acciaio zincato, box IP54 (835 × 400 × 280 mm) con 4 ruote robuste (2 con freno)',
          variantBullet,
          'Spedizione standard gratuita in UE; garanzia hardware JKESS di 1 anno',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Modello JKLU020D con LCD 4,3", BMS JK-PB V19 e busbar CCS integrata (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Modello JKLU010D con LCD 4,3" e BMS JK-PB V19 con supporto inverter CAN 2.0 / RS485'
              : 'Modello JKLU015D solo contenitore rack 6U in lamiera d’acciaio zincato senza elettronica'
        return [
          `Senza celle batteria; solo kit contenitore rack 19 pollici 6U (${v})`,
          'Supporta celle 16S 280Ah–320Ah LiFePO4 per moduli rack 51,2V 15kWh/16kWh',
          'Lamiera d’acciaio zincato, contenitore rack interno IP20 (735 × 420 × 270 mm, ca. 23–25 kg vuoto)',
          variantBullet,
          'Spedizione standard gratuita in UE; garanzia hardware JKESS di 1 anno',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'Centralina master BCU-B3 (HV-BC150/HV-BC250) con rilevazione 1500V ESS e design ISO 26262'
        : 'Centralina slave BMU-H5-16 (HV-B6U) con monitoraggio 16 celle e bilanciamento attivo 2A'
      return [
        `Singola ${v}; celle batteria, moduli, rack, PCS ed EMS non inclusi`,
        controllerBullet,
        '2× CAN, 4× RS485 e bus isoSPI; temperatura operativa da -25 °C a +85 °C',
        'Precisione tensione ±5 mV BMU / ≤1% BCU; isolamento ≥20 MΩ con interlock HV',
        'Spedizione standard gratuita in UE per progetti ESS',
      ]
    },
  },
  pl: {
    channelTitle: 'Produkty JKESS w zakupie bezpośrednim (Polski)',
    channelDescription:
      'Zestawy obudów baterii LiFePO4 JKESS z ocynkowanej blachy stalowej oraz sterowniki BMS wysokiego napięcia z bezpłatną wysyłką standardową w UE.',
    material: 'Ocynkowana blacha stalowa',
    colors: { white: 'Biały', black: 'Czarny' },
    specsSectionName: 'Specyfikacja techniczna',
    euShippingService: 'Wysyłka standardowa UE',
    usShippingService: 'Wysyłka standardowa USA',
    variantLabel: (label) => {
      const map: Record<string, string> = {
        'Enclosure + LCD + BMS': 'Obudowa + LCD + BMS',
        'Enclosure Only': 'Sama obudowa',
        'CCS Version': 'Wersja CCS',
        '100A Master Control Box': 'Skrzynka Master 100A',
        '100A Slave Control Box': 'Skrzynka Slave 100A',
        '200A Master Control Box': 'Skrzynka Master 200A',
        '200A Slave Control Box': 'Skrzynka Slave 200A',
      }
      return map[label] ?? label
    },
    title: (slug, label) => {
      const v = FEED_COPY.pl.variantLabel(label)
      if (slug === 'battery-kit') {
        return `Zestaw Obudowy Baterii LiFePO4 51,2V JKESS z Kółkami (15kWh/16kWh 280Ah-320Ah) - ${v} (Bez ogniw)`
      }
      if (slug === '6u-battery-kit') {
        return `Zestaw Obudowy Baterii Rack 6U 51,2V LiFePO4 JKESS (15kWh/16kWh 280Ah-320Ah) - ${v} (Bez ogniw)`
      }
      const isMaster = label.toLowerCase().includes('master')
      const suffix = isMaster ? 'BCU-B3, 1500V ESS, CAN/RS485/isoSPI' : 'BMU-H5-16, 16S aktywny balanser 2A'
      return `Skrzynka Sterująca BMS Wysokiego Napięcia JKESS - ${v} (${suffix}, Bez ogniw)`
    },
    highlights: (slug, label) => {
      const v = FEED_COPY.pl.variantLabel(label)
      if (slug === 'battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLR020D zawiera LCD 4,3", BMS JK-PB V19 i zintegrowaną szynę CCS (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLR010D zawiera ekran LCD 4,3" oraz BMS JK-PB V19 (200A / aktywny balanser 2A)'
              : 'Model JKLR015D sama obudowa z ocynkowanej blachy stalowej na kółkach pod własny BMS'
        return [
          `Bez ogniw baterii; wyłącznie obudowa i osprzęt montażowy (${v})`,
          'Zgodna z ogniwami 16S 280Ah–320Ah LiFePO4 dla magazynu 51,2V 15kWh/16kWh',
          'Ocynkowana blacha stalowa, obudowa IP54 (835 × 400 × 280 mm) z 4 kółkami (2 z hamulcem)',
          variantBullet,
          'Bezpłatna wysyłka standardowa w UE; 1 rok gwarancji na sprzęt JKESS',
        ]
      }
      if (slug === '6u-battery-kit') {
        const variantBullet =
          label === 'CCS Version'
            ? 'Model JKLU020D zawiera LCD 4,3", BMS JK-PB V19 i zintegrowaną szynę CCS (CAN/RS485)'
            : label === 'Enclosure + LCD + BMS'
              ? 'Model JKLU010D zawiera LCD 4,3" i BMS JK-PB V19 ze wsparciem falowników CAN 2.0 / RS485'
              : 'Model JKLU015D sama obudowa rack 6U z ocynkowanej blachy stalowej bez elektroniki'
        return [
          `Bez ogniw baterii; zestaw obudowy rack 19 cali 6U (${v})`,
          'Obsługuje ogniwa 16S 280Ah–320Ah LiFePO4 do modułów rack 51,2V 15kWh/16kWh',
          'Ocynkowana blacha stalowa, obudowa rack wewnętrzna IP20 (735 × 420 × 270 mm, ok. 23–25 kg pusta)',
          variantBullet,
          'Bezpłatna wysyłka standardowa w UE; 1 rok gwarancji na sprzęt JKESS',
        ]
      }
      const isMaster = label.toLowerCase().includes('master')
      const controllerBullet = isMaster
        ? 'Skrzynka master BCU-B3 (HV-BC150/HV-BC250) z detekcją 1500V ESS i projektem ISO 26262'
        : 'Skrzynka slave BMU-H5-16 (HV-B6U) z pomiarem 16 ogniw i aktywnym balanserem 2A'
      return [
        `Pojedyncza ${v}; ogniwa, moduły, racki, PCS i EMS nie są zawarte`,
        controllerBullet,
        '2× CAN, 4× RS485 i magistrala isoSPI; zakres pracy od -25 °C do +85 °C',
        'Dokładność napięcia ±5 mV BMU / ≤1% BCU; izolacja ≥20 MΩ z blokadą HV',
        'Bezpłatna wysyłka standardowa w UE dla projektów ESS',
      ]
    },
  },
}

function escapeXml(value: string | number) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function productMpn(product: (typeof products)[number], variant: ReturnType<typeof productVariantCommerce>[number]) {
  const verified = VERIFIED_SKU_PROFILES[variant.sku]
  if (verified) return verified.mpn
  const model = product.specs.find((spec) => spec.key.toLowerCase().includes('model'))?.value
  return model ? `${model}-${variant.index + 1}` : variant.sku
}

function productWeightKg(product: (typeof products)[number], sku: string) {
  const verified = VERIFIED_SKU_PROFILES[sku]
  if (verified) return verified.shippingWeight
  const weight = product.specs.find((spec) => spec.key.toLowerCase().includes('weight'))?.value
  const match = weight?.match(/(\d+(?:\.\d+)?)/)
  return match ? `${match[1]} kg` : null
}

function productDetails(specs: Array<{ key: string; value: string }>, sectionName: string) {
  return specs
    .slice(0, 12)
    .map(
      (spec) => `
      <g:product_detail>
        <g:section_name>${escapeXml(sectionName)}</g:section_name>
        <g:attribute_name>${escapeXml(spec.key)}</g:attribute_name>
        <g:attribute_value>${escapeXml(spec.value)}</g:attribute_value>
      </g:product_detail>`
    )
    .join('')
}

function shippingEntries(copy: FeedLocaleCopy) {
  const euEntries = GMC_EU_SHIPPING_COUNTRIES.map(
    (country) => `
      <g:shipping>
        <g:country>${country}</g:country>
        <g:service>${escapeXml(copy.euShippingService)}</g:service>
        <g:price>0.00 USD</g:price>
        <g:min_handling_time>1</g:min_handling_time>
        <g:max_handling_time>3</g:max_handling_time>
        <g:min_transit_time>7</g:min_transit_time>
        <g:max_transit_time>35</g:max_transit_time>
      </g:shipping>`
  )

  const usEntry = `
      <g:shipping>
        <g:country>US</g:country>
        <g:service>${escapeXml(copy.usShippingService)}</g:service>
        <g:price>${FLAT_RATE_SHIPPING_USD.toFixed(2)} USD</g:price>
        <g:min_handling_time>1</g:min_handling_time>
        <g:max_handling_time>3</g:max_handling_time>
        <g:min_transit_time>7</g:min_transit_time>
        <g:max_transit_time>35</g:max_transit_time>
      </g:shipping>`

  return [...euEntries, usEntry].join('')
}

function feedItem(
  sourceProduct: (typeof products)[number],
  variant: ReturnType<typeof productVariantCommerce>[number],
  lang: MerchantFeedLocale
) {
  const copy = FEED_COPY[lang]
  const localizedProduct = getLocalizedProductPageContent(sourceProduct, lang).product
  const productUrl = absoluteUrl(localizedSeoPath(lang, `/products/${sourceProduct.slug}`))
  const stock = isManagedInventorySlug(sourceProduct.slug) ? INITIAL_INVENTORY[sourceProduct.slug] : 100
  const title = copy.title(sourceProduct.slug, variant.label)
  const localizedVariantLabel = copy.variantLabel(variant.label)
  const image = sourceProduct.images[0]
    ? absoluteUrl(sourceProduct.images[0])
    : absoluteUrl('/images/jkess-logo.png')
  const additionalImages = sourceProduct.images
    .slice(1, 7)
    .map(
      (img) => `
      <g:additional_image_link>${escapeXml(absoluteUrl(img))}</g:additional_image_link>`
    )
    .join('')
  const highlights = copy
    .highlights(sourceProduct.slug, variant.label)
    .map(
      (bullet) => `
      <g:product_highlight>${escapeXml(bullet)}</g:product_highlight>`
    )
    .join('')
  const profile = VERIFIED_SKU_PROFILES[variant.sku]
  const weight = productWeightKg(sourceProduct, variant.sku)

  return `
    <item>
      <g:id>${escapeXml(variant.sku)}</g:id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(localizedProduct.description)}</g:description>
      <g:link>${escapeXml(productUrl)}</g:link>
      <g:image_link>${escapeXml(image)}</g:image_link>${additionalImages}
      <g:brand>JKESS</g:brand>
      <g:mpn>${escapeXml(productMpn(sourceProduct, variant))}</g:mpn>
      <g:item_group_id>${escapeXml(sourceProduct.slug)}</g:item_group_id>
      <g:identifier_exists>no</g:identifier_exists>
      <g:condition>new</g:condition>
      <g:adult>no</g:adult>
      <g:availability>${merchantAvailability(stock)}</g:availability>
      <g:price>${variant.regularPrice.toFixed(2)} USD</g:price>
      <g:sale_price>${variant.salePrice.toFixed(2)} USD</g:sale_price>
      <g:google_product_category>Electronics &gt; Power &gt; Power Storage</g:google_product_category>
      <g:product_type>${escapeXml(localizedProduct.categoryLabel)}</g:product_type>
      <g:custom_label_0>${escapeXml(localizedProduct.categoryLabel)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(localizedVariantLabel)}</g:custom_label_1>${
        profile
          ? `
      <g:material>${escapeXml(copy.material)}</g:material>
      <g:color>${escapeXml(copy.colors[profile.colorKey])}</g:color>
      <g:shipping_length>${escapeXml(profile.shippingLength)}</g:shipping_length>
      <g:shipping_width>${escapeXml(profile.shippingWidth)}</g:shipping_width>
      <g:shipping_height>${escapeXml(profile.shippingHeight)}</g:shipping_height>`
          : ''
      }${
        weight
          ? `
      <g:shipping_weight>${escapeXml(weight)}</g:shipping_weight>`
          : ''
      }${highlights}
      ${productDetails(localizedProduct.specs, copy.specsSectionName)}
      ${shippingEntries(copy)}
    </item>`
}

export function buildMerchantFeedXml(lang: MerchantFeedLocale = 'en') {
  const copy = FEED_COPY[lang]
  const channelLink = lang === 'en' ? siteUrl : absoluteUrl(localizedSeoPath(lang, '/'))
  const items = products
    .filter((product) => product.type === 'shop')
    .flatMap((product) => productVariantCommerce(product).map((variant) => feedItem(product, variant, lang)))
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(copy.channelTitle)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(copy.channelDescription)}</description>
    ${items}
  </channel>
</rss>`
}

export function buildMerchantFeedResponse(lang: MerchantFeedLocale, request?: Request) {
  const feed = buildMerchantFeedXml(lang)
  const etag = `"jkess-gmc-${lang}-${createHash('sha256').update(feed).digest('hex').slice(0, 16)}"`
  const headers = {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    ETag: etag,
    'Last-Modified': FEED_LAST_MODIFIED,
  }

  const ifNoneMatch = request?.headers.get('if-none-match')?.trim()
  if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === `W/${etag}` || ifNoneMatch === '*')) {
    return new Response(null, { status: 304, headers })
  }

  return new Response(feed, { headers })
}
