import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Suspense } from 'react'
import PaidOrderEmailBridge from '@/components/PaidOrderEmailBridge'
import NavbarMegaMenuV2 from '@/components/NavbarMegaMenuV2'
import NavbarDockEffect from '@/components/NavbarDockEffect'
import Footer from '@/components/Footer'
import EcommerceAnalyticsTracker from '@/components/EcommerceAnalyticsTracker'
import CookieConsent from '@/components/CookieConsent'
import AffiliateLinkTracker from '@/components/AffiliateLinkTracker'
import { CartProvider } from '@/context/CartContext'
import { I18nProvider } from '@/i18n/client'
import { locales, isValidLocale, defaultLocale, localeMap } from '@/i18n/config'
import type { LangCode } from '@/i18n/config'
import { messageOverrides } from '@/i18n/message-overrides'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { companyProfile } from '@/lib/company-profile'
import {
  brandId,
  jkessBrand,
  jkessMerchantReturnPolicy,
  jkessOrganization,
  jsonLd,
  organizationId,
  websiteId,
} from '@/lib/structured-data'
import '../globals.css'
import '../performance.css'
import '../navbar-right-balance.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-EKD19QGSMC'
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || ''
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const bingSiteVerification = process.env.BING_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JKESS | BMS, Battery Kits and Energy Storage Systems',
    template: '%s',
  },
  description:
    'JKESS is the official energy storage brand of JKBMS Electronic Technology Co.,Ltd, supplying BMS hardware, battery kits, and configured commercial energy storage systems.',
  keywords: [
    'JKESS',
    'BMS',
    'battery storage',
    'energy storage',
    'battery enclosure kit',
    'high voltage BMS',
    'JKBMS',
  ],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'JKESS',
    url: siteUrl,
    title: 'JKESS | BMS, Battery Kits and Energy Storage Systems',
    description:
      'JKESS supplies battery management hardware, LiFePO4 battery enclosure kits, and configured commercial and industrial energy storage cabinet solutions.',
    images: [
      {
        url: absoluteUrl('/images/news-featured-energy-storage.jpg'),
        width: 1200,
        height: 630,
        alt: 'JKESS energy storage systems and battery management solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JKESS | BMS, Battery Kits and Energy Storage Systems',
    description:
      'Battery management hardware, LiFePO4 battery enclosure kits, and configured commercial energy storage solutions.',
    images: [absoluteUrl('/images/news-featured-energy-storage.jpg')],
  },
}

export const viewport: Viewport = {
  themeColor: '#22c55e',
}

const websiteJsonLd = {
  '@id': websiteId,
  '@type': 'WebSite',
  name: companyProfile.brandName,
  alternateName: ['JKESS Official Website', 'JKESS Energy Storage'],
  url: siteUrl,
  publisher: {
    '@id': organizationId,
  },
  about: {
    '@id': brandId,
  },
}

const siteJsonLdScript = jsonLd({
  '@context': 'https://schema.org',
  '@graph': [
    jkessOrganization,
    jkessBrand,
    jkessMerchantReturnPolicy,
    websiteJsonLd,
  ],
})

async function getMessages(locale: LangCode): Promise<Record<string, string>> {
  let messages: Record<string, string>

  try {
    messages = (await import(`../../../messages/${locale}.json`)).default
  } catch {
    messages = (await import(`../../../messages/${defaultLocale}.json`)).default
  }

  return {
    ...messages,
    ...(messageOverrides[locale] || {}),
  }
}

export function generateStaticParams() {
  return locales.map((l) => ({ lang: l.code }))
}

export default async function LangLayout(props: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await props.params
  const validLang: LangCode = isValidLocale(lang) ? lang : defaultLocale
  const localeDef = localeMap.get(validLang)!
  const messages = await getMessages(validLang)

  return (
    <html lang={validLang} dir={localeDef.dir} className={`${inter.variable} h-full antialiased`}>
      <head>
        {googleSiteVerification && (
          <meta name="google-site-verification" content={googleSiteVerification} />
        )}
        {bingSiteVerification && (
          <meta name="msvalidate.01" content={bingSiteVerification} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteJsonLdScript }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white">
        <PaidOrderEmailBridge />
        <I18nProvider lang={validLang} dir={localeDef.dir} messages={messages}>
          <CartProvider>
            <NavbarMegaMenuV2 />
            <NavbarDockEffect />
            <CookieConsent gaId={GA_ID} adsId={GOOGLE_ADS_ID} />
            {process.env.NEXT_PUBLIC_AFFILIATE_TRACKING_ENABLED === 'true' && (
              <Suspense fallback={null}>
                <AffiliateLinkTracker refersionPublicKey={process.env.REFERSION_PUBLIC_KEY || ''} />
              </Suspense>
            )}
            <EcommerceAnalyticsTracker />
            <main className="flex-1">{props.children}</main>
            <Footer affiliateEnabled={process.env.NEXT_PUBLIC_AFFILIATE_TRACKING_ENABLED === 'true'} />
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
