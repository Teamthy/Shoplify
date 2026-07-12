// ─── All Platform Routes ──────────────────────────────────────────────────────

export const ROUTES = {
  // Root
  HOME: '/',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verify-email',
  VERIFY_OTP: '/verify-otp',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Main Customer
  FEED: '/feed',
  EXPLORE: '/explore',
  SEARCH: '/search',
  CATEGORIES: '/categories',
  CATEGORY: (slug: string) => `/categories/${slug}`,
  PRODUCTS: '/products',
  PRODUCT: (slug: string) => `/products/${slug}`,
  PRODUCT_REVIEWS: (slug: string) => `/products/${slug}/reviews`,
  STORES: '/stores',
  STORE: (slug: string) => `/stores/${slug}`,
  STORE_PRODUCTS: (slug: string) => `/stores/${slug}/products`,
  STORE_REVIEWS: (slug: string) => `/stores/${slug}/reviews`,
  CREATORS: '/creators',
  CREATOR: (username: string) => `/creators/${username}`,
  CREATOR_VIDEOS: (username: string) => `/creators/${username}/videos`,
  CREATOR_PRODUCTS: (username: string) => `/creators/${username}/products`,
  LIVESTREAMS: '/livestreams',
  LIVESTREAM: (id: string) => `/livestreams/${id}`,
  CART: '/cart',
  WISHLIST: '/wishlist',
  FLASH_SALES: '/flash-sales',
  NOTIFICATIONS: '/notifications',

  // Checkout
  CHECKOUT: '/checkout',
  CHECKOUT_ADDRESS: '/checkout/address',
  CHECKOUT_SHIPPING: '/checkout/shipping',
  CHECKOUT_PAYMENT: '/checkout/payment',
  CHECKOUT_REVIEW: '/checkout/review',
  CHECKOUT_CONFIRMATION: (orderId?: string) =>
    orderId ? `/checkout/confirmation?orderId=${orderId}` : '/checkout/confirmation',

  // Account
  ACCOUNT: '/account',
  ACCOUNT_PROFILE: '/account/profile',
  ACCOUNT_ORDERS: '/account/orders',
  ACCOUNT_ORDER: (id: string) => `/account/orders/${id}`,
  ACCOUNT_ORDER_TRACK: (id: string) => `/account/orders/${id}/track`,
  ACCOUNT_ORDER_RETURN: (id: string) => `/account/orders/${id}/return`,
  ACCOUNT_ADDRESSES: '/account/addresses',
  ACCOUNT_ADDRESS: (id: string) => `/account/addresses/${id}`,
  ACCOUNT_PAYMENTS: '/account/payments',
  ACCOUNT_WALLET: '/account/wallet',
  ACCOUNT_REVIEWS: '/account/reviews',
  ACCOUNT_MESSAGES: '/account/messages',
  ACCOUNT_CONVERSATION: (id: string) => `/account/messages/${id}`,
  ACCOUNT_DEVICES: '/account/devices',
  ACCOUNT_SECURITY: '/account/security',
  ACCOUNT_NOTIFICATION_PREFS: '/account/notifications',
  ACCOUNT_SETTINGS: '/account/settings',
  FOLLOWING: '/following',
  FOLLOWING_CREATORS: '/following/creators',
  FOLLOWING_STORES: '/following/stores',

  // Onboarding
  ONBOARDING_CUSTOMER: '/onboarding/customer',
  ONBOARDING_CUSTOMER_COMPLETE: '/onboarding/customer/complete',
  ONBOARDING_MERCHANT: '/onboarding/merchant',
  ONBOARDING_MERCHANT_BUSINESS: '/onboarding/merchant/business-info',
  ONBOARDING_MERCHANT_STORE: '/onboarding/merchant/store-setup',
  ONBOARDING_MERCHANT_KYC: '/onboarding/merchant/kyc',
  ONBOARDING_MERCHANT_BANK: '/onboarding/merchant/bank-account',
  ONBOARDING_MERCHANT_TAX: '/onboarding/merchant/tax-info',
  ONBOARDING_MERCHANT_COMPLETE: '/onboarding/merchant/complete',
  ONBOARDING_CREATOR: '/onboarding/creator',
  ONBOARDING_CREATOR_PROFILE: '/onboarding/creator/profile-setup',
  ONBOARDING_CREATOR_VERIFY: '/onboarding/creator/verification',
  ONBOARDING_CREATOR_COMPLETE: '/onboarding/creator/complete',

  // Seller Center
  SELLER: '/seller',
  SELLER_PRODUCTS: '/seller/products',
  SELLER_PRODUCT_NEW: '/seller/products/new',
  SELLER_PRODUCT: (id: string) => `/seller/products/${id}`,
  SELLER_PRODUCT_VARIANTS: (id: string) => `/seller/products/${id}/variants`,
  SELLER_PRODUCT_GALLERY: (id: string) => `/seller/products/${id}/gallery`,
  SELLER_ORDERS: '/seller/orders',
  SELLER_ORDER: (id: string) => `/seller/orders/${id}`,
  SELLER_ORDER_FULFILL: (id: string) => `/seller/orders/${id}/fulfill`,
  SELLER_ORDER_RETURN: (id: string) => `/seller/orders/${id}/return`,
  SELLER_INVENTORY: '/seller/inventory',
  SELLER_CUSTOMERS: '/seller/customers',
  SELLER_CUSTOMER: (id: string) => `/seller/customers/${id}`,
  SELLER_ANALYTICS: '/seller/analytics',
  SELLER_ANALYTICS_SALES: '/seller/analytics/sales',
  SELLER_ANALYTICS_PRODUCTS: '/seller/analytics/products',
  SELLER_ANALYTICS_CUSTOMERS: '/seller/analytics/customers',
  SELLER_ANALYTICS_TRAFFIC: '/seller/analytics/traffic',
  SELLER_MARKETING: '/seller/marketing',
  SELLER_COUPONS: '/seller/marketing/coupons',
  SELLER_COUPON_NEW: '/seller/marketing/coupons/new',
  SELLER_COUPON: (id: string) => `/seller/marketing/coupons/${id}`,
  SELLER_CAMPAIGNS: '/seller/marketing/campaigns',
  SELLER_CAMPAIGN_NEW: '/seller/marketing/campaigns/new',
  SELLER_CAMPAIGN: (id: string) => `/seller/marketing/campaigns/${id}`,
  SELLER_FLASH_SALES: '/seller/marketing/flash-sales',
  SELLER_FLASH_SALE_NEW: '/seller/marketing/flash-sales/new',
  SELLER_AFFILIATES: '/seller/affiliates',
  SELLER_AFFILIATE_INVITATIONS: '/seller/affiliates/invitations',
  SELLER_AFFILIATE: (creatorId: string) => `/seller/affiliates/${creatorId}`,
  SELLER_LIVESTREAM: '/seller/livestream',
  SELLER_LIVESTREAM_SCHEDULE: '/seller/livestream/schedule',
  SELLER_LIVESTREAM_DETAIL: (id: string) => `/seller/livestream/${id}`,
  SELLER_SHIPPING: '/seller/shipping',
  SELLER_SHIPPING_ZONES: '/seller/shipping/zones',
  SELLER_SHIPPING_CARRIERS: '/seller/shipping/carriers',
  SELLER_SHIPPING_WAREHOUSES: '/seller/shipping/warehouses',
  SELLER_RETURNS: '/seller/returns',
  SELLER_RETURN: (id: string) => `/seller/returns/${id}`,
  SELLER_FINANCE: '/seller/finance',
  SELLER_SETTLEMENTS: '/seller/finance/settlements',
  SELLER_PAYOUTS: '/seller/finance/payouts',
  SELLER_INVOICES: '/seller/finance/invoices',
  SELLER_SUPPORT: '/seller/support',
  SELLER_TICKETS: '/seller/support/tickets',
  SELLER_TICKET: (id: string) => `/seller/support/tickets/${id}`,
  SELLER_SETTINGS: '/seller/settings',
  SELLER_SETTINGS_STORE: '/seller/settings/store',
  SELLER_SETTINGS_PAYMENTS: '/seller/settings/payments',
  SELLER_SETTINGS_NOTIFICATIONS: '/seller/settings/notifications',
  SELLER_SETTINGS_TEAM: '/seller/settings/team',

  // Creator Studio
  STUDIO: '/studio',
  STUDIO_LIVESTREAM: '/studio/livestream',
  STUDIO_GO_LIVE: '/studio/livestream/go-live',
  STUDIO_SCHEDULE: '/studio/livestream/schedule',
  STUDIO_LIVESTREAM_DETAIL: (id: string) => `/studio/livestream/${id}`,
  STUDIO_LIVESTREAM_ANALYTICS: (id: string) => `/studio/livestream/${id}/analytics`,
  STUDIO_PRODUCTS: '/studio/products',
  STUDIO_PRODUCTS_BROWSE: '/studio/products/browse',
  STUDIO_CAMPAIGNS: '/studio/campaigns',
  STUDIO_CAMPAIGN: (id: string) => `/studio/campaigns/${id}`,
  STUDIO_EARNINGS: '/studio/earnings',
  STUDIO_COMMISSIONS: '/studio/earnings/commissions',
  STUDIO_PAYOUTS: '/studio/earnings/payouts',
  STUDIO_ANALYTICS: '/studio/analytics',
  STUDIO_ANALYTICS_CONTENT: '/studio/analytics/content',
  STUDIO_ANALYTICS_AUDIENCE: '/studio/analytics/audience',
  STUDIO_ANALYTICS_ENGAGEMENT: '/studio/analytics/engagement',
  STUDIO_VIDEOS: '/studio/videos',
  STUDIO_VIDEO_UPLOAD: '/studio/videos/upload',
  STUDIO_VIDEO: (id: string) => `/studio/videos/${id}`,
  STUDIO_FOLLOWERS: '/studio/followers',
  STUDIO_COMMENTS: '/studio/comments',
  STUDIO_MODERATION: '/studio/moderation',
  STUDIO_SETTINGS: '/studio/settings',
  STUDIO_SETTINGS_PROFILE: '/studio/settings/profile',
  STUDIO_SETTINGS_NOTIFICATIONS: '/studio/settings/notifications',

  // Admin Panel
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_USER: (id: string) => `/admin/users/${id}`,
  ADMIN_MERCHANTS: '/admin/merchants',
  ADMIN_MERCHANTS_PENDING: '/admin/merchants/pending',
  ADMIN_MERCHANT: (id: string) => `/admin/merchants/${id}`,
  ADMIN_STORES: '/admin/stores',
  ADMIN_STORE: (id: string) => `/admin/stores/${id}`,
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_PRODUCT: (id: string) => `/admin/products/${id}`,
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_ORDER: (id: string) => `/admin/orders/${id}`,
  ADMIN_CREATORS: '/admin/creators',
  ADMIN_CREATOR: (id: string) => `/admin/creators/${id}`,
  ADMIN_LIVESTREAMS: '/admin/livestreams',
  ADMIN_LIVESTREAM: (id: string) => `/admin/livestreams/${id}`,
  ADMIN_PAYMENTS: '/admin/payments',
  ADMIN_TRANSACTIONS: '/admin/payments/transactions',
  ADMIN_SETTLEMENTS: '/admin/payments/settlements',
  ADMIN_RETURNS: '/admin/returns',
  ADMIN_RETURN: (id: string) => `/admin/returns/${id}`,
  ADMIN_REVIEWS: '/admin/reviews',
  ADMIN_REVIEWS_MODERATION: '/admin/reviews/moderation',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_REPORTS_SALES: '/admin/reports/sales',
  ADMIN_REPORTS_REVENUE: '/admin/reports/revenue',
  ADMIN_REPORTS_PLATFORM: '/admin/reports/platform',
  ADMIN_FRAUD: '/admin/fraud',
  ADMIN_FRAUD_DETAIL: (id: string) => `/admin/fraud/${id}`,
  ADMIN_MODERATION: '/admin/moderation',
  ADMIN_MODERATION_CONTENT: '/admin/moderation/content',
  ADMIN_MODERATION_REPORTS: '/admin/moderation/reports',
  ADMIN_CATEGORIES: '/admin/categories',
  ADMIN_CATEGORY: (id: string) => `/admin/categories/${id}`,
  ADMIN_TENANTS: '/admin/tenants',
  ADMIN_TENANT: (id: string) => `/admin/tenants/${id}`,
  ADMIN_ANALYTICS: '/admin/analytics',
  ADMIN_AUDIT_LOGS: '/admin/audit-logs',
  ADMIN_SETTINGS: '/admin/settings',
  ADMIN_SETTINGS_PLATFORM: '/admin/settings/platform',
  ADMIN_SETTINGS_PAYMENTS: '/admin/settings/payments',
  ADMIN_SETTINGS_SHIPPING: '/admin/settings/shipping',
  ADMIN_SETTINGS_NOTIFICATIONS: '/admin/settings/notifications',
  ADMIN_SETTINGS_TEAM: '/admin/settings/team',
} as const

// ─── Route Guard Helpers ──────────────────────────────────────────────────────

export const PUBLIC_ROUTES = [
  '/', '/login', '/register', '/verify-email', '/verify-otp',
  '/forgot-password', '/reset-password', '/feed', '/explore',
  '/products', '/stores', '/creators', '/livestreams',
  '/categories', '/flash-sales', '/search',
] as const

export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )
}

export function isAuthRoute(pathname: string): boolean {
  return ['/login', '/register'].some((r) => pathname.startsWith(r))
}

export function isSellerRoute(pathname: string): boolean {
  return pathname.startsWith('/seller')
}

export function isCreatorRoute(pathname: string): boolean {
  return pathname.startsWith('/studio')
}

export function isAdminRoute(pathname: string): boolean {
  return pathname.startsWith('/admin')
}

export function isOnboardingRoute(pathname: string): boolean {
  return pathname.startsWith('/onboarding')
}

export function getOnboardingRoute(role: string): string {
  switch (role) {
    case 'merchant': return ROUTES.ONBOARDING_MERCHANT
    case 'creator':  return ROUTES.ONBOARDING_CREATOR
    default:         return ROUTES.ONBOARDING_CUSTOMER
  }
}

export function getAfterLoginRoute(role: string): string {
  switch (role) {
    case 'merchant':   return ROUTES.SELLER
    case 'creator':    return ROUTES.STUDIO
    case 'admin':      return ROUTES.ADMIN
    case 'super_admin': return ROUTES.ADMIN
    default:           return ROUTES.HOME
  }
}
