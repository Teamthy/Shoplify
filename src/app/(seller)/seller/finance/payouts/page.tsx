'use client'

import { useQuery }  from '@tanstack/react-query'
import { Download, CreditCard } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatDate } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

export default function PayoutsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'finance', 'payouts'],
    queryFn:  () => sellerApi.getPayouts(),
    staleTime: 5 * 60 * 1000,
  })

  const payouts = data?.data ?? []

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Payouts</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Bank transfer history</p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
                {['Date', 'Amount', 'Bank Account', 'Status', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-3.5 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : payouts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <CreditCard className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
                    <p className="text-sm text-neutral-500">No payouts yet</p>
                  </td>
                </tr>
              ) : (
                payouts.map((p: any) => (
                  <tr key={p.id}
                    className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">{formatDate(p.created_at)}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {formatPrice(p.amount, p.currency)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-500">
                        {p.bank_name} ···{p.last_four}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                        p.status === 'paid' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400'
                      )}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100">
                        <Download className="h-3.5 w-3.5" />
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