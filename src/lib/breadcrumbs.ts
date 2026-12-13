import { getNonBrandLandingPage, type NonBrandLandingPage } from '@/lib/non-brand-pages'
import { canonicalSeoPath, nonBrandPageIndexableSeoLocales } from '@/lib/seo'
import { absoluteUrl, siteUrl } from '@/lib/site'

const virtualParentHubs: Readonly<Record<string, { name: string; path: string }>> = {
  applications: { name: 'Commercial Energy Storage', path: '/commercial-energy-storage' },
  solutions: { name: 'Commercial Energy Storage', path: '/commercial-energy-storage' },
  guides: { name: 'Technical Guides', path: '/news' },
  'quote-preparation': { name: 'Shipping Quote', path: '/shipping-quote' },
}

function breadcrumbName(segment: string) {
  if (segment === 'europe') return 'Europe'
  return segment
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function resolveNonBrandBreadcrumbItems(page: NonBrandLandingPage, lang: string) {
  const segments = page.path.split('/')
  const pageLocales = nonBrandPageIndexableSeoLocales(page.path)
  const items = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
  ]

  segments.forEach((segment, index) => {
    const rawSubPath = segments.slice(0, index + 1).join('/')
    const isCurrentPage = index === segments.length - 1
    const matchingPage = getNonBrandLandingPage(rawSubPath)
    const virtualHub = !isCurrentPage && !matchingPage ? virtualParentHubs[rawSubPath] : undefined
    const targetPath = virtualHub ? virtualHub.path : `/${rawSubPath}`
    const targetLocales = isCurrentPage
      ? pageLocales
      : matchingPage
        ? nonBrandPageIndexableSeoLocales(matchingPage.path)
        : undefined

    items.push({
      '@type': 'ListItem',
      position: index + 2,
      name: isCurrentPage
        ? page.title
        : matchingPage?.title || virtualHub?.name || breadcrumbName(segment),
      item: absoluteUrl(canonicalSeoPath(lang, targetPath, targetLocales)),
    })
  })

  return items
}
