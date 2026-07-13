'use client'

import { useState }  from 'react'
import Link          from 'next/link'
import { useQuery }  from '@tanstack/react-query'
import { RotateCcw, Eye } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatDate, formatPrice, formatRelativeTime } from '@/lib/utils/format'
import { cn }        from '@/lib/utils/cn'

const STATUS_STYLES: Record<string, string> = {
  requested:  'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  approved:   'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  rejected:   'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
  received:   'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400',
  refunded:   'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
}

const STATUS_TABS = ['all', 'requested', 'approved', 'rejected', 'received', 'refunded']

export default function SellerReturnsPage() {
  const [status, setStatus] = useState('all')

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'returns', status],
    queryFn:  () => sellerApi.getReturns({ status: status === 'all' ? undefined : status }),
    staleTime: 60 * 1000,
  })

  const returns = data?.data ?? []

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Returns</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Manage customer return requests</p>
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-1.5">
        {STATUS_TABS.map(s => (
          <button key={s} onClick={() => setStatus(s)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium capitalize transition-all',
              status === s
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'border border-neutral-200 text-neutral-600 hover:border-neutral-300 dark:border-neutral-700 dark:text-neutral-400'
            )}>
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
                {['Order', 'Customer', 'Reason', 'Resolution', 'Status', 'Date', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800">
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-3.5 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : returns.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <RotateCcw className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                    <p className="text-sm text-neutral-500">No return requests</p>
                  </td>
                </tr>
              ) : (
                returns.map((ret: any) => (
                  <tr key={ret.id}
                    className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">
                    <td className="px-4 py-3.5">
                      <Link href={`/seller/orders/${ret.order_id}`}
                        className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                        #{ret.order_id?.slice(-6).toUpperCase()}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">
                        {ret.customer_name}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm capitalize text-neutral-600 dark:text-neutral-400">
                        {ret.reason?.replace(/_/g, ' ')}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm capitalize text-neutral-600 dark:text-neutral-400">
                        {ret.resolution}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                        STATUS_STYLES[ret.status] ?? STATUS_STYLES.requested
                      )}>
                        {ret.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-500">{formatRelativeTime(ret.created_at)}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Button variant="ghost" size="icon" asChild
                        className="h-7 w-7 opacity-0 group-hover:opacity-100">
                        <Link href={`/seller/returns/${ret.id}`}>
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}