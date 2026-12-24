import { DownloadsPageClient } from './client'
import { getCorePageCopy } from '@/lib/core-page-metadata'
import { buildPageMetadata, coreLocalizedSeoLocales, localizedSeoPath } from '@/lib/seo'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { downloadFiles } from '@/lib/downloads'
import { jsonLd, organizationId } from '@/lib/structured-data'
import { faqJsonLd, pageFaqs } from '@/lib/page-faqs'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const copy = await getCorePageCopy(lang, 'downloads')
  return buildPageMetadata({
    lang,
    path: '/downloads',
    title: copy.title,
    description: copy.description,
    keywords: [
      'JKESS downloads',
      'JKESS battery box manual',
      'JKLU010D JKLU015D JKLU020D datasheet',
      'JKLR010D JKLR015D JKLR020D datasheet',
      'JKESS 1000V high voltage ESS manual',
      'HV-BC150 HV-BC250 HV-B6U datasheet',
      'BCU-B3 BMU-H5-16 specification',
      '6U battery kit specification',
      'CCS laminated busbar battery kit',
      'ESS technical documents',
    ],
    image: '/images/og/og-battery-enclosures.jpg',
    indexableLocales: coreLocalizedSeoLocales,
  })
}

function downloadsJsonLd(lang: string) {
  const pageUrl = absoluteUrl(localizedSeoPath(lang, '/downloads'))

  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'JKESS Battery Box Manual and Technical Downloads',
        description:
          'Download JKESS battery box manuals, 6U battery kit specifications, roller enclosure documents, BMS and BMU resources, and LCD manuals.',
        url: pageUrl,
        publisher: { '@id': organizationId },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: downloadFiles.map((file, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: absoluteUrl(file.url),
            item: {
              '@type': 'DigitalDocument',
              name: file.name,
              url: absoluteUrl(file.url),
              fileFormat: file.url.endsWith('.docx')
                ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                : 'application/pdf',
              about: file.category,
              description: file.description || `${file.category} technical document from JKESS.`,
              dateModified: file.updated || '2026-06-30',
              publisher: { '@id': organizationId },
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Downloads', item: pageUrl },
        ],
      },
      faqJsonLd(pageFaqs.downloads),
    ],
  })
}

export default async function DownloadsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: downloadsJsonLd(lang) }}
      />
      <DownloadsPageClient />
    </>
  )
}
