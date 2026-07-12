import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ─── Route Classifications ────────────────────────────────────────────────────

const AUTH_ROUTES       = ['/login', '/register']
const PROTECTED_ROUTES  = ['/account', '/checkout', '/wishlist', '/notifications', '/following']
const SELLER_ROUTES     = ['/seller']
const CREATOR_ROUTES    = ['/studio']
const ADMIN_ROUTES      = ['/admin']
const ONBOARDING_ROUTES = ['/onboarding']

// ─── Helper ───────────────────────────────────────────────────────────────────

function matchesAny(pathname: string, routes: string[]): boolean {
  return routes.some((r) => pathname === r || pathname.startsWith(r + '/'))
}

// ─── Middleware ───────────────────────────────────────────────────────────────

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const token          = request.cookies.get('refresh_token')?.value
  const userRole       = request.cookies.get('user_role')?.value
  const onboardingDone = request.cookies.get('onboarding_complete')?.value === 'true'
  const isAuth         = !!token

  // 1. Already logged in → redirect away from auth pages
  if (matchesAny(pathname, AUTH_ROUTES) && isAuth) {
    const dest = roleDashboard(userRole)
    return NextResponse.redirect(new URL(dest, request.url))
  }

  // 2. Protected customer pages
  if (matchesAny(pathname, PROTECTED_ROUTES) && !isAuth) {
    const url = new URL('/login', request.url)
    url.searchParams.set('redirect', pathname)
    return NextResponse.redirect(url)
  }

  // 3. Seller pages
  if (matchesAny(pathname, SELLER_ROUTES)) {
    if (!isAuth) {
      const url = new URL('/login', request.url)
      url.searchParams.set('redirect', pathname)
      return NextResponse.redirect(url)
    }
    if (!['merchant', 'admin', 'super_admin'].includes(userRole ?? '')) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  // 4. Creator pages
  if (matchesAny(pathname, CREATOR_ROUTES)) {
    if (!isAuth) {
      const url = new URL('/login', request.url)
      url.searchParams.set('redirect', pathname)
      return NextResponse.redirect(url)
    }
    if (!['creator', 'admin', 'super_admin'].includes(userRole ?? '')) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  // 5. Admin pages
  if (matchesAny(pathname, ADMIN_ROUTES)) {
    if (!isAuth) {
      const url = new URL('/login', request.url)
      url.searchParams.set('redirect', pathname)
      return NextResponse.redirect(url)
    }
    if (!['admin', 'super_admin'].includes(userRole ?? '')) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  // 6. Onboarding enforcement
  if (
    isAuth &&
    !onboardingDone &&
    !matchesAny(pathname, ONBOARDING_ROUTES) &&
    !matchesAny(pathname, AUTH_ROUTES) &&
    !pathname.startsWith('/api')
  ) {
    const dest = onboardingRoute(userRole)
    if (dest) return NextResponse.redirect(new URL(dest, request.url))
  }

  // 7. Security headers on all responses
  const response = NextResponse.next()
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  return response
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function roleDashboard(role?: string): string {
  switch (role) {
    case 'merchant':    return '/seller'
    case 'creator':     return '/studio'
    case 'admin':
    case 'super_admin': return '/admin'
    default:            return '/'
  }
}

function onboardingRoute(role?: string): string | null {
  switch (role) {
    case 'merchant': return '/onboarding/merchant'
    case 'creator':  return '/onboarding/creator'
    case 'customer': return '/onboarding/customer'
    default:         return null
  }
}

// ─── Matcher ──────────────────────────────────────────────────────────────────

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons|images|fonts|manifest.json|robots.txt|sitemap.xml).*)',
  ],
}
