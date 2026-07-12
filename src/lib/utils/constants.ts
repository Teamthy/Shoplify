// ─── App ──────────────────────────────────────────────────────────────────────

export const APP_NAME = 'Teamart'
export const APP_DESCRIPTION = 'AI-native social commerce platform for creators, merchants, and shoppers'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'
export const API_VERSION = 'v1'
export const API_BASE = `${API_URL}/api/${API_VERSION}`

// ─── Pagination ───────────────────────────────────────────────────────────────

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  FEED_LIMIT: 10,
  SEARCH_LIMIT: 20,
  AUTOCOMPLETE_LIMIT: 5,
  CART_SYNC_DEBOUNCE: 1000,
} as const

// ─── Cache TTL (milliseconds) ─────────────────────────────────────────────────

export const CACHE_TTL = {
  PRODUCTS: 2 * 60 * 1000,
  PRODUCT_DETAIL: 5 * 60 * 1000,
  CATEGORIES: 60 * 60 * 1000,
  TRENDING: 30 * 60 * 1000,
  SEARCH: 5 * 60 * 1000,
  RECOMMENDATIONS: 30 * 60 * 1000,
  FEED: 30 * 1000,
  STORE: 5 * 60 * 1000,
  CREATOR: 5 * 60 * 1000,
  LIVESTREAM: 10 * 1000,
  NOTIFICATIONS: 60 * 1000,
  USER: 5 * 60 * 1000,
} as const

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const AUTH = {
  ACCESS_TOKEN_EXPIRY: 15 * 60,
  REFRESH_TOKEN_EXPIRY: 30 * 24 * 60 * 60,
  OTP_EXPIRY: 10 * 60,
  OTP_LENGTH: 6,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60,
  RESET_TOKEN_EXPIRY: 15 * 60,
  MAX_SESSIONS: 10,
  REFRESH_BEFORE_EXPIRY: 2 * 60,
} as const

// ─── Product ──────────────────────────────────────────────────────────────────

export const PRODUCT = {
  MAX_IMAGES: 20,
  MAX_VARIANTS: 100,
  MAX_OPTION_TYPES: 3,
  MAX_TAGS: 20,
  MAX_SPECIFICATIONS: 50,
  MAX_TITLE_LENGTH: 500,
  MAX_DESCRIPTION_LENGTH: 10000,
  MAX_IMAGE_SIZE_MB: 10,
  MAX_VIDEO_SIZE_MB: 100,
  LOW_STOCK_THRESHOLD: 10,
  SUPPORTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  SUPPORTED_VIDEO_TYPES: ['video/mp4', 'video/quicktime'],
} as const

// ─── Checkout ─────────────────────────────────────────────────────────────────

export const CHECKOUT = {
  STEPS: ['address', 'shipping', 'payment', 'review', 'confirmation'] as const,
  PLATFORM_FEE_RATE: 0.03,
  AFFILIATE_FEE_RATE: 0.01,
  LIVESTREAM_FEE_RATE: 0.02,
  MIN_ORDER_AMOUNT: 1,
  SESSION_TIMEOUT: 30 * 60 * 1000,
} as const

// ─── Payment ──────────────────────────────────────────────────────────────────

export const PAYMENT = {
  PROVIDERS: ['stripe', 'flutterwave', 'paystack', 'wallet'] as const,
  SETTLEMENT_HOLD_DAYS: 7,
  MIN_PAYOUT_AMOUNT: 10,
  MAX_WALLET_TOP_UP: 10000,
  GIFT_CREATOR_CUT: 0.70,
  GIFT_PLATFORM_CUT: 0.30,
} as const

// ─── Livestream ───────────────────────────────────────────────────────────────

export const LIVESTREAM = {
  MAX_CHAT_MESSAGE_LENGTH: 200,
  CHAT_RATE_LIMIT: 5,
  CHAT_RATE_WINDOW: 10 * 1000,
  MAX_PINNED_PRODUCTS: 1,
  MAX_CAROUSEL_PRODUCTS: 20,
  HLS_SEGMENT_DURATION: 2,
  TARGET_LATENCY_MS: 3000,
  VIEWER_COUNT_UPDATE_INTERVAL: 5000,
  RECONNECT_TIMEOUT: 5000,
  REPLAY_PROCESSING_TIME: 30 * 60 * 1000,
} as const

// ─── Search ───────────────────────────────────────────────────────────────────

export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
  DEBOUNCE_MS: 300,
  AUTOCOMPLETE_LIMIT: 5,
  RECENT_SEARCHES_LIMIT: 10,
  TRENDING_SEARCHES_LIMIT: 8,
  CACHE_TTL: 5 * 60 * 1000,
} as const

// ─── Upload ───────────────────────────────────────────────────────────────────

export const UPLOAD = {
  MAX_IMAGE_SIZE: 10 * 1024 * 1024,
  MAX_VIDEO_SIZE: 100 * 1024 * 1024,
  MAX_DOCUMENT_SIZE: 5 * 1024 * 1024,
  ACCEPTED_IMAGES: 'image/jpeg,image/png,image/webp',
  ACCEPTED_VIDEOS: 'video/mp4,video/quicktime',
  ACCEPTED_DOCUMENTS: 'application/pdf',
  IMAGE_SIZES: [200, 400, 800, 1200],
} as const

// ─── Review ───────────────────────────────────────────────────────────────────

export const REVIEW = {
  MIN_RATING: 1,
  MAX_RATING: 5,
  MAX_TITLE_LENGTH: 255,
  MAX_BODY_LENGTH: 5000,
  MAX_MEDIA: 10,
  REVIEW_WINDOW_DAYS: 60,
} as const

// ─── Affiliate ────────────────────────────────────────────────────────────────

export const AFFILIATE = {
  MIN_COMMISSION_RATE: 1,
  MAX_COMMISSION_RATE: 50,
  DEFAULT_COMMISSION_RATE: 10,
  LINK_PREFIX: '/a/',
  COOKIE_DURATION_DAYS: 30,
} as const

// ─── Notification ─────────────────────────────────────────────────────────────

export const NOTIFICATION = {
  TYPES: [
    'order_update',
    'new_message',
    'livestream_start',
    'promotion',
    'review_request',
    'return_update',
    'payment',
    'system',
    'affiliate',
  ] as const,
  MAX_UNREAD_BADGE: 99,
  POLL_INTERVAL: 60 * 1000,
} as const

// ─── WebSocket Events ─────────────────────────────────────────────────────────

export const WS_EVENTS = {
  VIEWER_JOIN: 'livestream:viewer_join',
  VIEWER_LEAVE: 'livestream:viewer_leave',
  CHAT_MESSAGE: 'livestream:chat_message',
  REACTION: 'livestream:reaction',
  PRODUCT_PINNED: 'livestream:product_pinned',
  PRODUCT_UNPINNED: 'livestream:product_unpinned',
  GIFT_SENT: 'livestream:gift_sent',
  PURCHASE_NOTIFICATION: 'livestream:purchase',
  STREAM_ENDED: 'livestream:ended',
  VIEWER_COUNT: 'livestream:viewer_count',
  NEW_NOTIFICATION: 'notification:new',
  NOTIFICATION_READ: 'notification:read',
  ORDER_STATUS_CHANGED: 'order:status_changed',
  NEW_MESSAGE: 'message:new',
  MESSAGE_READ: 'message:read',
  TYPING_START: 'message:typing_start',
  TYPING_STOP: 'message:typing_stop',
  CART_UPDATED: 'cart:updated',
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'error',
  PING: 'ping',
  PONG: 'pong',
} as const

// ─── HTTP Status ──────────────────────────────────────────────────────────────

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const

// ─── Error Codes ──────────────────────────────────────────────────────────────

export const ERROR_CODES = {
  AUTH_INVALID_CREDENTIALS: 'AUTH_001',
  AUTH_TOKEN_EXPIRED: 'AUTH_002',
  AUTH_MFA_REQUIRED: 'AUTH_003',
  AUTH_EMAIL_NOT_VERIFIED: 'AUTH_004',
  AUTH_ACCOUNT_LOCKED: 'AUTH_005',
  AUTH_ACCOUNT_SUSPENDED: 'AUTH_006',
  PRODUCT_NOT_FOUND: 'PRODUCT_001',
  PRODUCT_OUT_OF_STOCK: 'PRODUCT_002',
  PRODUCT_INSUFFICIENT_STOCK: 'PRODUCT_003',
  ORDER_NOT_FOUND: 'ORDER_001',
  ORDER_CANNOT_CANCEL: 'ORDER_002',
  ORDER_ALREADY_CANCELLED: 'ORDER_003',
  PAYMENT_FAILED: 'PAYMENT_001',
  PAYMENT_INVALID_METHOD: 'PAYMENT_002',
  PAYMENT_INSUFFICIENT_BALANCE: 'PAYMENT_003',
  CART_ITEM_NOT_FOUND: 'CART_001',
  CART_PRODUCT_UNAVAILABLE: 'CART_002',
  VALIDATION_ERROR: 'VALIDATION_001',
  NOT_FOUND: 'NOT_FOUND_001',
  FORBIDDEN: 'FORBIDDEN_001',
  RATE_LIMITED: 'RATE_LIMIT_001',
  SERVER_ERROR: 'SERVER_001',
} as const

// ─── Order Status Config ──────────────────────────────────────────────────────

export const ORDER_STATUS_CONFIG = {
  pending:           { label: 'Pending',           color: 'bg-yellow-100 text-yellow-800',  description: 'Awaiting payment' },
  payment_pending:   { label: 'Payment Pending',   color: 'bg-orange-100 text-orange-800',  description: 'Payment processing' },
  confirmed:         { label: 'Confirmed',         color: 'bg-blue-100 text-blue-800',      description: 'Payment confirmed' },
  processing:        { label: 'Processing',        color: 'bg-blue-100 text-blue-800',      description: 'Being prepared' },
  packed:            { label: 'Packed',            color: 'bg-purple-100 text-purple-800',  description: 'Packed and ready' },
  ready_to_ship:     { label: 'Ready to Ship',     color: 'bg-purple-100 text-purple-800',  description: 'Awaiting carrier' },
  shipped:           { label: 'Shipped',           color: 'bg-indigo-100 text-indigo-800',  description: 'On its way' },
  out_for_delivery:  { label: 'Out for Delivery',  color: 'bg-indigo-100 text-indigo-800',  description: 'With driver' },
  delivered:         { label: 'Delivered',         color: 'bg-green-100 text-green-800',    description: 'Successfully delivered' },
  cancelled:         { label: 'Cancelled',         color: 'bg-red-100 text-red-800',        description: 'Order cancelled' },
  return_requested:  { label: 'Return Requested',  color: 'bg-orange-100 text-orange-800',  description: 'Return submitted' },
  return_approved:   { label: 'Return Approved',   color: 'bg-blue-100 text-blue-800',      description: 'Return approved' },
  return_rejected:   { label: 'Return Rejected',   color: 'bg-red-100 text-red-800',        description: 'Return rejected' },
  return_received:   { label: 'Return Received',   color: 'bg-purple-100 text-purple-800',  description: 'Item received' },
  refund_pending:    { label: 'Refund Pending',    color: 'bg-yellow-100 text-yellow-800',  description: 'Refund processing' },
  refunded:          { label: 'Refunded',          color: 'bg-green-100 text-green-800',    description: 'Refund complete' },
  disputed:          { label: 'Disputed',          color: 'bg-red-100 text-red-800',        description: 'Under dispute' },
} as const

// ─── Sort Options ─────────────────────────────────────────────────────────────

export const SORT_OPTIONS = [
  { label: 'Relevance',          value: 'relevance' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Highest Rated',      value: 'rating' },
  { label: 'Newest',             value: 'newest' },
  { label: 'Best Selling',       value: 'bestselling' },
] as const

// ─── Currencies ───────────────────────────────────────────────────────────────

export const CURRENCIES = [
  { code: 'USD', symbol: '$',   name: 'US Dollar' },
  { code: 'EUR', symbol: '€',   name: 'Euro' },
  { code: 'GBP', symbol: '£',   name: 'British Pound' },
  { code: 'NGN', symbol: '₦',   name: 'Nigerian Naira' },
  { code: 'GHS', symbol: '₵',   name: 'Ghanaian Cedi' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'ZAR', symbol: 'R',   name: 'South African Rand' },
] as const

// ─── Social Platforms ─────────────────────────────────────────────────────────

export const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram', baseUrl: 'https://instagram.com/' },
  { key: 'tiktok',    label: 'TikTok',    baseUrl: 'https://tiktok.com/@' },
  { key: 'youtube',   label: 'YouTube',   baseUrl: 'https://youtube.com/@' },
  { key: 'twitter',   label: 'Twitter/X', baseUrl: 'https://x.com/' },
  { key: 'facebook',  label: 'Facebook',  baseUrl: 'https://facebook.com/' },
] as const

// ─── Return Reasons ───────────────────────────────────────────────────────────

export const RETURN_REASONS = [
  { value: 'defective',          label: 'Item is defective or damaged' },
  { value: 'wrong_item',         label: 'Wrong item received' },
  { value: 'changed_mind',       label: 'Changed my mind' },
  { value: 'not_as_described',   label: 'Not as described' },
  { value: 'damaged_in_transit', label: 'Damaged in transit' },
  { value: 'missing_parts',      label: 'Missing parts or accessories' },
  { value: 'other',              label: 'Other reason' },
] as const

// ─── Livestream Reactions ─────────────────────────────────────────────────────

export const LIVESTREAM_REACTIONS = ['❤️', '😂', '😮', '🔥', '👏', '💯'] as const

// ─── Gift Types ───────────────────────────────────────────────────────────────

export const GIFT_TYPES = [
  { id: 'rose',    name: 'Rose',    value: 1,   emoji: '🌹' },
  { id: 'heart',   name: 'Heart',   value: 5,   emoji: '💝' },
  { id: 'crown',   name: 'Crown',   value: 10,  emoji: '👑' },
  { id: 'diamond', name: 'Diamond', value: 50,  emoji: '💎' },
  { id: 'rocket',  name: 'Rocket',  value: 100, emoji: '🚀' },
  { id: 'trophy',  name: 'Trophy',  value: 500, emoji: '🏆' },
] as const

// ─── Query Keys ───────────────────────────────────────────────────────────────

export const QUERY_KEYS = {
  PRODUCTS:          'products',
  PRODUCT:           'product',
  FEED:              'feed',
  STORES:            'stores',
  STORE:             'store',
  CREATORS:          'creators',
  CREATOR:           'creator',
  LIVESTREAMS:       'livestreams',
  LIVESTREAM:        'livestream',
  ORDERS:            'orders',
  ORDER:             'order',
  CART:              'cart',
  WISHLIST:          'wishlist',
  NOTIFICATIONS:     'notifications',
  MESSAGES:          'messages',
  CONVERSATION:      'conversation',
  REVIEWS:           'reviews',
  SEARCH:            'search',
  CATEGORIES:        'categories',
  RECOMMENDATIONS:   'recommendations',
  ANALYTICS:         'analytics',
  USER:              'user',
  ADDRESSES:         'addresses',
  PAYMENT_METHODS:   'payment_methods',
  WALLET:            'wallet',
  SETTLEMENTS:       'settlements',
  COMMISSIONS:       'commissions',
  CAMPAIGNS:         'campaigns',
  COUPONS:           'coupons',
  INVENTORY:         'inventory',
} as const
