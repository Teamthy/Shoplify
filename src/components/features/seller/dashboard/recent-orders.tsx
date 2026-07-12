'use client'

import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, formatRelativeTime, formatOrderNumber } from '@/lib/utils/format'
import { ORDER_STATUS_CONFIG } from '@/lib/utils/constants'
import type { OrderStatus } from '@/types/order'
import { cn } from '@/lib/utils/cn'

interface RecentOrder {
  id: string
  order_number: string
  customer_name: string
  customer_avatar?: string
  status: OrderStatus
  total: number
  currency: string
  items_count: number
  created_at: string
}

interface RecentOrdersProps {
  orders?: RecentOrder[]
  isLoading?: boolean
}

function OrderRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-3">
      <div className="h-8 w-8 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
      <div className="flex-1 space-y-1.5">
        <div className="h-3.5 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        <div className="h-3 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
      </div>
      <div className="h-5 w-20 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
      <div className="h-4 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
    </div>
  )
}

export function RecentOrders({ orders, isLoading }: RecentOrdersProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Recent Orders
          </h3>
          <p className="text-xs text-neutral-500">Latest customer purchases</p>
        </div>
        <Button variant="ghost" size="sm" asChild className="text-xs">
          <Link href="/seller/orders">
            View all
            <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      {/* Orders */}
      <div className="divide-y divide-neutral-100 px-5 dark:divide-neutral-800">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <OrderRowSkeleton key={i} />)
        ) : !orders?.length ? (
          <div className="py-10 text-center">
            <p className="text-sm text-neutral-500">No orders yet</p>
            <p className="mt-1 text-xs text-neutral-400">Orders will appear here once customers start buying</p>
          </div>
        ) : (
          orders.map((order) => {
            const statusConfig = ORDER_STATUS_CONFIG[order.status] ?? {
              label: order.status,
              color: 'bg-neutral-100 text-neutral-700',
            }

            return (
              <div key={order.id} className="group flex items-center gap-4 py-3.5">
                {/* Avatar */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                  {order.customer_name.charAt(0).toUpperCase()}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {order.customer_name}
                    </p>
                    <span className="shrink-0 text-xs text-neutral-400">
                      {formatOrderNumber(order.id)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span>{order.items_count} item{order.items_count !== 1 ? 's' : ''}</span>
                    <span>·</span>
                    <span>{formatRelativeTime(order.created_at)}</span>
                  </div>
                </div>

                {/* Status */}
                <span className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium',
                  statusConfig.color
                )}>
                  {statusConfig.label}
                </span>

                {/* Amount + link */}
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatPrice(order.total, order.currency)}
                  </span>
                  <Link
                    href={`/seller/orders/${order.id}`}
                    className="opacity-0 transition group-hover:opacity-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600" />
                  </Link>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
