'use client'

import Link from 'next/link'
import { Plus, Pencil, Trash2, Copy, MoreHorizontal, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn }            from '@/lib/utils/cn'
import { formatDate, formatPrice } from '@/lib/utils/format'

interface Coupon {
  id:          string
  code:        string
  description?: string
  type:        string
  value:       number
  used_count:  number
  usage_limit?: number
  is_active:   boolean
  expires_at?: string
  created_at:  string
}

interface CouponTableProps {
  coupons?:   Coupon[]
  isLoading?: boolean
  onDelete?:  (id: string) => void
  onToggle?:  (id: string, active: boolean) => void
}

const TYPE_LABELS: Record<string, string> = {
  percentage:   '% Off',
  fixed_amount: '$ Off',
  free_shipping:'Free Ship',
  buy_x_get_y:  'BXGY',
}

function SkeletonRow() {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-800">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3.5 w-full max-w-[100px] animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </td>
      ))}
    </tr>
  )
}

export function CouponTable({ coupons = [], isLoading, onDelete, onToggle }: CouponTableProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <p className="text-sm text-neutral-500">{coupons.length} coupon{coupons.length !== 1 ? 's' : ''}</p>
        <Button asChild size="sm" className="gap-1.5">
          <Link href="/seller/marketing/coupons/new">
            <Plus className="h-3.5 w-3.5" /> Create Coupon
          </Link>
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              {['Code', 'Type', 'Value', 'Usage', 'Status', 'Expires', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : coupons.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center">
                  <Tag className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                  <p className="text-sm text-neutral-500">No coupons yet</p>
                  <Button asChild size="sm" className="mt-3">
                    <Link href="/seller/marketing/coupons/new">Create your first coupon</Link>
                  </Button>
                </td>
              </tr>
            ) : (
              coupons.map(coupon => {
                const usageDisplay = coupon.usage_limit
                  ? `${coupon.used_count} / ${coupon.usage_limit}`
                  : `${coupon.used_count} uses`

                const usagePct = coupon.usage_limit
                  ? (coupon.used_count / coupon.usage_limit) * 100
                  : 0

                const isExpired = coupon.expires_at && new Date(coupon.expires_at) < new Date()

                return (
                  <tr key={coupon.id}
                    className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">

                    {/* Code */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-dashed border-neutral-300 bg-neutral-50 px-2 py-0.5 font-mono text-sm font-semibold tracking-wider text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                          {coupon.code}
                        </span>
                        <button
                          onClick={() => navigator.clipboard.writeText(coupon.code)}
                          className="opacity-0 group-hover:opacity-100 transition"
                          title="Copy code"
                        >
                          <Copy className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600" />
                        </button>
                      </div>
                      {coupon.description && (
                        <p className="mt-0.5 text-xs text-neutral-400">{coupon.description}</p>
                      )}
                    </td>

                    {/* Type */}
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                        {TYPE_LABELS[coupon.type] ?? coupon.type}
                      </span>
                    </td>

                    {/* Value */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {coupon.type === 'percentage'
                          ? `${coupon.value}%`
                          : coupon.type === 'free_shipping'
                          ? 'Free'
                          : formatPrice(coupon.value, 'USD')}
                      </p>
                    </td>

                    {/* Usage */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">{usageDisplay}</p>
                      {coupon.usage_limit && (
                        <div className="mt-1 h-1 w-20 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                          <div
                            className={cn('h-full rounded-full', usagePct >= 90 ? 'bg-red-500' : 'bg-brand-500')}
                            style={{ width: `${Math.min(usagePct, 100)}%` }}
                          />
                        </div>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-medium',
                        isExpired ? 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800'
                          : coupon.is_active ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800'
                      )}>
                        {isExpired ? 'Expired' : coupon.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    {/* Expires */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-500">
                        {coupon.expires_at ? formatDate(coupon.expires_at) : '—'}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem asChild>
                            <Link href={`/seller/marketing/coupons/${coupon.id}`}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onToggle?.(coupon.id, !coupon.is_active)}>
                            {coupon.is_active ? '⏸ Deactivate' : '▶ Activate'}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete?.(coupon.id)}
                            className="text-red-600 focus:text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}