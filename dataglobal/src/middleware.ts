// src/middleware.ts
import { auth } from '@/auth'
import createMiddleware from 'next-intl/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const intlMiddleware = createMiddleware({
  locales: ['pt', 'en', 'es'],
  defaultLocale: 'pt',
})

export default auth((req: NextRequest & { auth: any }) => {
  const { pathname } = req.nextUrl

  if (pathname.startsWith('/admin')) {
    const isLoginPage = pathname === '/admin/login'

    if (!req.auth && !isLoginPage) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
    if (req.auth && isLoginPage) {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
    return NextResponse.next()
  }

  return intlMiddleware(req)
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
