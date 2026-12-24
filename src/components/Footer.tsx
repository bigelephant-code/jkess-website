'use client'

import Link from 'next/link'
import { useI18n } from '@/i18n/client'
import { localizedPath } from '@/lib/lang'
import { getLocalizedGuide, localizedNavGroupLabel, localizedNavItem } from '@/lib/localized-ui'
import { AffiliateSettingsButton } from '@/components/AffiliateConsent'

const footerGroups = [
  {
    key: 'products',
    title: 'Products',
    links: [
      ['Battery Enclosures', '/battery-enclosures'],
      ['6U Rack Enclosures', '/rack-battery-enclosures'],
      ['High Voltage BMS', '/high-voltage-bms'],
      ['Commercial ESS', '/commercial-energy-storage'],
    ],
  },
  {
    key: 'solutions',
    title: 'Solutions & Guides',
    links: [
      ['Battery Box Manual', '/battery-box-manual'],
      ['JKLU / JKLR Cell & CCS Guide', '/guides/jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide'],
      ['Inverter CAN & RS485 Setup', '/guides/jkess-battery-kit-inverter-can-rs485-setup'],
      ['1000V Stackable HV ESS', '/guides/1000v-high-voltage-stackable-ess-architecture'],
      ['EU/US Shipping & CE-EMC FAQ', '/guides/eu-us-battery-kit-shipping-customs-compliance-faq'],
      ['BCU vs BMU', '/guides/bcu-vs-bmu'],
    ],
  },
  {
    key: 'company',
    title: 'Company & Support',
    links: [
      ['Quality & Manufacturing', '/quality-and-manufacturing'],
      ['Authorized Distributors', '/authorized-distributors'],
      ['EU Compliance', '/eu-compliance'],
      ['Shipping Quote', '/shipping-quote'],
      ['Technical Downloads', '/downloads'],
      ['Contact JKESS', '/contact'],
    ],
  },
] as const

const policyLinks = [
  ['shipping', '/shipping-policy'],
  ['returns', '/returns-refunds'],
  ['warranty', '/warranty'],
  ['terms', '/terms-of-sale'],
  ['safety', '/safety'],
  ['privacy', '/privacy-policy'],
] as const

type PolicyKey = (typeof policyLinks)[number][0]

const localizedPolicyLabels: Record<string, Record<PolicyKey, string>> = {
  en: { shipping: 'Shipping', returns: 'Returns & Refunds', warranty: 'Warranty', terms: 'Terms of Sale', safety: 'Safety', privacy: 'Privacy Policy' },
  de: { shipping: 'Versand', returns: 'Rückgabe & Erstattung', warranty: 'Garantie', terms: 'Verkaufsbedingungen', safety: 'Sicherheit', privacy: 'Datenschutz' },
  fr: { shipping: 'Livraison', returns: 'Retours & Remboursements', warranty: 'Garantie', terms: 'Conditions de vente', safety: 'Sécurité', privacy: 'Confidentialité' },
  es: { shipping: 'Envío', returns: 'Devoluciones y Reembolsos', warranty: 'Garantía', terms: 'Condiciones de venta', safety: 'Seguridad', privacy: 'Privacidad' },
  it: { shipping: 'Spedizione', returns: 'Resi e Rimborsi', warranty: 'Garanzia', terms: 'Condizioni di vendita', safety: 'Sicurezza', privacy: 'Privacy' },
  nl: { shipping: 'Verzending', returns: 'Retour & Terugbetaling', warranty: 'Garantie', terms: 'Verkoopvoorwaarden', safety: 'Veiligheid', privacy: 'Privacybeleid' },
  pt: { shipping: 'Envio', returns: 'Devoluções e Reembolsos', warranty: 'Garantia', terms: 'Termos de venda', safety: 'Segurança', privacy: 'Privacidade' },
  sv: { shipping: 'Frakt', returns: 'Returer & Återbetalning', warranty: 'Garanti', terms: 'Försäljningsvillkor', safety: 'Säkerhet', privacy: 'Integritetspolicy' },
  da: { shipping: 'Fragt', returns: 'Returnering & Refusion', warranty: 'Garanti', terms: 'Salgsbetingelser', safety: 'Sikkerhed', privacy: 'Privatlivspolitik' },
  fi: { shipping: 'Toimitus', returns: 'Palautukset & Hyvitykset', warranty: 'Takuu', terms: 'Myyntiehdot', safety: 'Turvallisuus', privacy: 'Tietosuoja' },
  pl: { shipping: 'Wysyłka', returns: 'Zwroty i Reklamacje', warranty: 'Gwarancja', terms: 'Warunki sprzedaży', safety: 'Bezpieczeństwo', privacy: 'Polityka prywatności' },
  cs: { shipping: 'Doprava', returns: 'Vrácení a Refundace', warranty: 'Záruka', terms: 'Obchodní podmínky', safety: 'Bezpečnost', privacy: 'Ochrana soukromí' },
  sk: { shipping: 'Doprava', returns: 'Vrátenie a Refundácie', warranty: 'Záruka', terms: 'Obchodné podmienky', safety: 'Bezpečnosť', privacy: 'Ochrana súkromia' },
  hu: { shipping: 'Szállítás', returns: 'Visszaküldés és Visszatérítés', warranty: 'Garancia', terms: 'Értékesítési feltételek', safety: 'Biztonság', privacy: 'Adatvédelem' },
  ro: { shipping: 'Livrare', returns: 'Retur și Rambursare', warranty: 'Garanție', terms: 'Termeni de vânzare', safety: 'Siguranță', privacy: 'Confidențialitate' },
  bg: { shipping: 'Доставка', returns: 'Връщане и Възстановяване', warranty: 'Гаранция', terms: 'Условия за продажба', safety: 'Безопасност', privacy: 'Поверителност' },
  el: { shipping: 'Αποστολή', returns: 'Επιστροφές & Επιστροφή χρημάτων', warranty: 'Εγγύηση', terms: 'Όροι πώλησης', safety: 'Ασφάλεια', privacy: 'Απόρρητο' },
  hr: { shipping: 'Dostava', returns: 'Povrat i Povrat novca', warranty: 'Jamstvo', terms: 'Uvjeti prodaje', safety: 'Sigurnost', privacy: 'Privatnost' },
  sl: { shipping: 'Dostava', returns: 'Vračila in Povračila', warranty: 'Garancija', terms: 'Prodajni pogoji', safety: 'Varnost', privacy: 'Zasebnost' },
  lt: { shipping: 'Pristatymas', returns: 'Grąžinimas ir Pinigų grąžinimas', warranty: 'Garantija', terms: 'Pardavimo sąlygos', safety: 'Sauga', privacy: 'Privatumas' },
  lv: { shipping: 'Piegāde', returns: 'Atgriešana un Atmaksa', warranty: 'Garantija', terms: 'Pārdošanas noteikumi', safety: 'Drošība', privacy: 'Privātums' },
  et: { shipping: 'Tarne', returns: 'Tagastamine ja Tagasimaksed', warranty: 'Garantii', terms: 'Müügitingimused', safety: 'Ohutus', privacy: 'Privaatsus' },
  ru: { shipping: 'Доставка', returns: 'Возврат и Возмещение', warranty: 'Гарантия', terms: 'Условия продажи', safety: 'Безопасность', privacy: 'Конфиденциальность' },
  uk: { shipping: 'Доставка', returns: 'Повернення та Відшкодування', warranty: 'Гарантія', terms: 'Умови продажу', safety: 'Безпека', privacy: 'Конфіденційність' },
  fa: { shipping: 'ارسال', returns: 'بازگشت و استرداد', warranty: 'گارانتی', terms: 'شرایط فروش', safety: 'ایمنی', privacy: 'حریم خصوصی' },
  tr: { shipping: 'Kargo', returns: 'İade ve Geri Ödeme', warranty: 'Garanti', terms: 'Satış Koşulları', safety: 'Güvenlik', privacy: 'Gizlilik Politikası' },
}

export function getLocalizedPolicyLabel(lang: string, key: PolicyKey): string {
  const table = localizedPolicyLabels[lang] ?? localizedPolicyLabels.en
  return table[key]
}

export default function Footer({ affiliateEnabled = false }: { affiliateEnabled?: boolean }) {
  const { lang, t } = useI18n()
  const guide = getLocalizedGuide(lang)

  const localizedFooterGroupTitle = (key: 'products' | 'solutions' | 'company', fallback: string) => {
    if (lang === 'en') return fallback
    if (key === 'products') return t('nav.products', guide.lifepo4Europe)
    if (key === 'solutions') return localizedNavGroupLabel(lang, 'solutions', fallback)
    return localizedNavGroupLabel(lang, 'company', fallback)
  }

  return (
    <footer className="border-t border-white/5 bg-black py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto grid max-w-5xl justify-items-center gap-8 border-b border-white/10 pb-10 text-center md:grid-cols-3 md:text-left">
          {footerGroups.map((group) => (
            <nav key={group.key} aria-label={localizedFooterGroupTitle(group.key, group.title)} className="w-full max-w-56">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-400">
                {localizedFooterGroupTitle(group.key, group.title)}
              </p>
              <div className="mt-4 grid gap-2">
                {group.links.map(([label, path]) => {
                  const localizedItem = localizedNavItem(lang, label, path, '')
                  return (
                    <Link key={path} href={localizedPath(lang, path)} className="text-sm text-gray-400 transition-colors hover:text-white">
                      {localizedItem.label}
                    </Link>
                  )
                })}
              </div>
            </nav>
          ))}
        </div>

        <nav aria-label={t('footer.policies', 'Policies')} className="my-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {policyLinks.map(([key, path]) => (
            <Link key={path} href={localizedPath(lang, path)} className="text-xs text-gray-500 transition-colors hover:text-green-400">
              {getLocalizedPolicyLabel(lang, key)}
            </Link>
          ))}
          {affiliateEnabled && <AffiliateSettingsButton />}
        </nav>

        <div className="flex flex-col items-center justify-center gap-x-6 gap-y-2 sm:flex-row">
          <p className="text-center text-sm text-gray-400">
            {t('footer.copyright', '© {year} JKBMS Electronic Technology Co.,Ltd. All rights reserved.').replace('{year}', String(new Date().getFullYear()))}
          </p>
          <p className="whitespace-nowrap text-sm text-gray-400">
            {t('footer.tagline', 'Powering a Cleaner Future')}
          </p>
        </div>
        <p className="mt-3 text-center text-xs text-gray-600">
          JKESS is the official energy storage brand of JKBMS Electronic Technology Co.,Ltd.
        </p>
      </div>
    </footer>
  )
}
