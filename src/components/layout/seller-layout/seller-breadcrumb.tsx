'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

// ─── Label map ────────────────────────────────────────────────────────────────

const SEGMENT_LABELS: Record<string, string> = {
  seller:        'Seller Center',
  products:      'Products',
  new:           'New',
  orders:        'Orders',
  fulfill:       'Fulfill',
  return:        'Return',
  inventory:     'Inventory',
  customers:     'Customers',
  analytics:     'Analytics',
  sales:         'Sales',
  traffic:       'Traffic',
  marketing:     'Marketing',
  coupons:       'Coupons',
  campaigns:     'Campaigns',
  'flash-sales': 'Flash Sales',
  affiliates:    'Affiliates',
  invitations:   'Invitations',
  livestream:    'Livestream',
  schedule:      'Schedule',
  shipping:      'Shipping',
  zones:         'Zones',
  carriers:      'Carriers',
  warehouses:    'Warehouses',
  returns:       'Returns',
  finance:       'Finance',
  settlements:   'Settlements',
  payouts:       'Payouts',
  invoices:      'Invoices',
  support:       'Support',
  tickets:       'Tickets',
  settings:      'Settings',
  store:         'Store',
  payments:      'Payments',
  notifications: 'Notifications',
  team:          'Team',
  variants:      'Variants',
  gallery:       'Gallery',
}

function getLabel(segment: string): string {
  // Dynamic segment (UUID or slug) → shorten it
  if (segment.match(/^[0-9a-f-]{36}$/i)) return 'Detail'
  if (segment.startsWith('[')) return 'Detail'
  return SEGMENT_LABELS[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1)
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

export function SellerBreadcrumb() {
  const pathname = usePathname()

  // Remove leading slash, split, filter empty
  const segments = pathname.replace(/^\//, '').split('/').filter(Boolean)

  // Build cumulative href for each segment
  const crumbs = segments.map((seg, i) => ({
    label: getLabel(seg),
    href:  '/' + segments.slice(0, i + 1).join('/'),
    isLast: i === segments.length - 1,
  }))

  if (crumbs.length <= 1) return null

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm">
      <Link
        href="/seller"
        className="flex items-center text-neutral-400 transition hover:text-neutral-700 dark:hover:text-neutral-300"
        aria-label="Dashboard"
      >
        <Home className="h-3.5 w-3.5" />
      </Link>

      {crumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5 text-neutral-300 dark:text-neutral-600" />
          {crumb.isLast ? (
            <span className="font-medium text-neutral-900 dark:text-neutral-100">
              {crumb.label}
            </span>
          ) : (
            <Link
              href={crumb.href}
              className={cn(
                'text-neutral-500 transition hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300'
              )}
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  )
}
