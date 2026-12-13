import { getCorePageCopy } from '@/lib/core-page-metadata'
import { buildPageMetadata, coreLocalizedSeoLocales, localizedSeoPath } from '@/lib/seo'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { jkessOrganization, jsonLd, organizationId } from '@/lib/structured-data'
import { faqJsonLd, pageFaqs } from '@/lib/page-faqs'
import ContactPageClient from './client'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const copy = await getCorePageCopy(lang, 'contact')
  return buildPageMetadata({
    lang,
    path: '/contact',
    title: copy.title,
    description: copy.description,
    keywords: [
      'contact JKESS',
      'energy storage inquiry',
      'battery kit supplier',
      'BMS supplier China',
      'commercial ESS quote',
    ],
    image: '/images/contact-banner-bg.webp',
    indexableLocales: coreLocalizedSeoLocales,
  })
}

function contactJsonLd(lang: string) {
  const contactUrl = absoluteUrl(localizedSeoPath(lang, '/contact'))

  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact JKESS',
        description:
          'Contact JKESS for battery kit, BMS, high voltage kit, and commercial energy storage cabinet project inquiries.',
        url: contactUrl,
        mainEntity: {
          '@id': organizationId,
        },
      },
      jkessOrganization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: contactUrl },
        ],
      },
      faqJsonLd(pageFaqs.contact),
    ],
  })
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: contactJsonLd(lang) }}
      />
      <ContactPageClient />
    </>
  )
}
