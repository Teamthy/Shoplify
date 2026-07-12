'use client'

import Link from 'next/link'
import { Eye, Package, Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatRelativeTime, formatOrderNumber } from '@/lib/utils/format'
import { ORDER_STATUS_CONFIG } from '@/lib/utils/constants'
import type { Order, OrderStatus } from '@/types/order'
import { useState } from 'react'

interface OrderTableProps {
  orders?:    Order[]
  isLoading?: boolean
  onFulfill?: (id: string) => void
}

function SkeletonRow() {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-800">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className="h-3.5 w-full max-w-[120px] animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </td>
      ))}
    </tr>
  )
}

export function OrderTable({ orders = [], isLoading, onFulfill }: OrderTableProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    setSelected(prev =>
      prev.size === orders.length ? new Set() : new Set(orders.map(o => o.id))
    )
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      {/* Bulk bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 border-b border-neutral-200 bg-brand-50 px-4 py-2.5 dark:border-neutral-700 dark:bg-brand-950">
          <span className="text-xs font-medium text-brand-700 dark:text-brand-300">
            {selected.size} selected
          </span>
          <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
            <Printer className="h-3.5 w-3.5" /> Print Labels
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs">
            Mark Shipped
          </Button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              <th className="px-4 py-3 text-left">
                <Checkbox
                  checked={selected.size === orders.length && orders.length > 0}
                  onCheckedChange={toggleAll}
                />
              </th>
              {['Order', 'Customer', 'Status', 'Items', 'Total', 'Date', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              Array.from({ length: 7 }).map((_, i) => <SkeletonRow key={i} />)
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center">
                  <Package className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                  <p className="text-sm font-medium text-neutral-500">No orders found</p>
                  <p className="mt-1 text-xs text-neutral-400">Orders will appear here when customers purchase</p>
                </td>
              </tr>
            ) : (
              orders.map(order => {
                const cfg = ORDER_STATUS_CONFIG[order.status as OrderStatus] ?? {
                  label: order.status, color: 'bg-neutral-100 text-neutral-600',
                }
                const needsFulfillment = ['confirmed', 'processing'].includes(order.status)

                return (
                  <tr
                    key={order.id}
                    className={cn(
                      'group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50',
                      selected.has(order.id) && 'bg-brand-50/50 dark:bg-brand-950/20'
                    )}
                  >
                    <td className="px-4 py-3.5">
                      <Checkbox
                        checked={selected.has(order.id)}
                        onCheckedChange={() => toggleSelect(order.id)}
                      />
                    </td>

                    {/* Order # */}
                    <td className="px-4 py-3.5">
                      <Link
                        href={`/seller/orders/${order.id}`}
                        className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
                      >
                        {formatOrderNumber(order.id)}
                      </Link>
                    </td>

                    {/* Customer */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-600 dark:bg-neutral-800">
                          {order.shipping_address?.first_name?.charAt(0) ?? '?'}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            {order.shipping_address?.first_name} {order.shipping_address?.last_name}
                          </p>
                          <p className="truncate text-xs text-neutral-400">
                            {order.shipping_address?.city}, {order.shipping_address?.country}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-medium', cfg.color)}>
                        {cfg.label}
                      </span>
                    </td>

                    {/* Items */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">
                        {order.items?.length ?? 0} item{(order.items?.length ?? 0) !== 1 ? 's' : ''}
                      </p>
                    </td>

                    {/* Total */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {formatPrice(order.total, order.currency)}
                      </p>
                      <p className="text-xs capitalize text-neutral-400">{order.payment_status}</p>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-500">
                        {formatRelativeTime(order.created_at)}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 opacity-0 transition group-hover:opacity-100">
                        <Button variant="ghost" size="icon" asChild className="h-7 w-7">
                          <Link href={`/seller/orders/${order.id}`}>
                            <Eye className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                        {needsFulfillment && (
                          <Button
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => onFulfill?.(order.id)}
                          >
                            Fulfill
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {!isLoading && orders.length > 0 && (
        <div className="border-t border-neutral-100 px-4 py-3 dark:border-neutral-800">
          <p className="text-xs text-neutral-500">{orders.length} orders</p>
        </div>
      )}
    </div>
  )
}