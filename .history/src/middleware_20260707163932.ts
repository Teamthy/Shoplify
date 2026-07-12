import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_NAME = process.env.COOKIE_NAME ?? "teamart_session";

// ─── Public routes (no auth required) ────────────────────────────
const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/verify-otp",
];

const PUBLIC_PREFIXES = [
  "/(main)/",
  "/products",
  "/stores",
  "/creators",
  "/livestreams",
  "/categories",
  "/search",
  "/explore",
  "/feed",
  "/flash-sales",
  "/_next",
  "/favicon",
  "/icons",
  "/images",
  "/fonts",
  "/manifest",
  "/robots",
  "/sitemap",
  "/api/health",
  "/api/products",
  "/api/categories",
  "/api/stores",
  "/api/livestreams",
  "/api/search",
  "/api/feed",
  "/api/creators",
];

// ─── Role-protected route prefixes ────────────────────────────────
const SELLER_ROUTES = ["/seller"];
const CREATOR_ROUTES = ["/studio"];
const ADMIN_ROUTES = ["/admin"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email", "/verify-otp"];

function isPublicRoute(pathname: string): boolean {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  return PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some((route) => pathname.startsWith(route));
}

function isSellerRoute(pathname: string): boolean {
  return SELLER_ROUTES.some((route) => pathname.startsWith(route));
}

function isCreatorRoute(pathname: string): boolean {
  return CREATOR_ROUTES.some((route) => pathname.startsWith(route));
}

function isAdminRoute(pathname: string): boolean {
  return ADMIN_ROUTES.some((route) => pathname.startsWith(route));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(COOKIE_NAME)?.value;
  const isAuthenticated = !!sessionToken;

  // Allow public API routes
  if (pathname.startsWith("/api/webhooks")) {
    return NextResponse.next();
  }

  // Redirect authenticated users away from auth pages
  if (isAuthRoute(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Allow public routes
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // Require authentication for protected routes
  if (!isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Add session token to headers for server components
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-session-token", sessionToken ?? "");
  requestHeaders.set("x-pathname", pathname);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};