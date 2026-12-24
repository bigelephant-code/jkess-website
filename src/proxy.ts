import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isValidLocale } from '@/i18n/config'
import { REQUEST_LOCALE_HEADER } from '@/lib/request-locale'

const PUBLIC_PATHS = [
  '/_next',
  '/images',
  '/videos',
  '/favicon',
  '/api',
  '/sanity',
  '/studio',
  '/robots.txt',
  '/sitemap.xml',
  '/indexnow-key.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/merchant-feed.xml',
  '/merchant-feed-de.xml',
  '/merchant-feed-nl.xml',
  '/merchant-feed-fr.xml',
  '/merchant-feed-es.xml',
  '/merchant-feed-it.xml',
  '/merchant-feed-pl.xml',
  '/manifest.webmanifest',
  '/apple-touch-icon.png',
  '/icon-',
  '/quotation',
]

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname.startsWith(p))
}

// Manual PDFs and datasheets are static files under /downloads/, while
// /downloads itself is the browsable page and must keep going through routing.
const STATIC_DOWNLOAD = /^\/downloads\/.+\.[a-z0-9]+$/i

function requestHeadersWithLocale(request: NextRequest, locale: string) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(REQUEST_LOCALE_HEADER, locale)
  return requestHeaders
}

function setLocaleResponseHeaders(
  response: NextResponse,
  locale: string
) {
  response.headers.set('Content-Language', locale)
  return response
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (isPublicPath(pathname) || STATIC_DOWNLOAD.test(pathname)) {
    return NextResponse.next()
  }

  const pathSegments = pathname.split('/').filter(Boolean)
  const firstSegment = pathSegments[0]?.toLowerCase()

  if (firstSegment === defaultLocale) {
    const redirectUrl = new URL(request.nextUrl)
    redirectUrl.pathname = pathname.slice(pathSegments[0].length + 1) || '/'
    return setLocaleResponseHeaders(NextResponse.redirect(redirectUrl, 308), defaultLocale)
  }

  if (firstSegment && isValidLocale(firstSegment)) {
    const response = NextResponse.next({
      request: {
        headers: requestHeadersWithLocale(request, firstSegment),
      },
    })
    return setLocaleResponseHeaders(response, firstSegment)
  }

  const rewriteUrl = new URL(request.nextUrl)
  rewriteUrl.pathname = `/en${pathname === '/' ? '' : pathname}`
  const response = NextResponse.rewrite(rewriteUrl, {
    request: {
      headers: requestHeadersWithLocale(request, defaultLocale),
    },
  })
  return setLocaleResponseHeaders(response, defaultLocale)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images/).*)',
  ],
}
