import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const response = NextResponse.redirect(new URL('/contact', request.url), 307)
  response.headers.set('Cache-Control', 'no-store, max-age=0')
  return response
}
