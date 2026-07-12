'use client'

import { Download, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn }     from '@/lib/utils/cn'
import { formatPrice, formatDate } from '@/lib/utils/format'

interface Settlement {
  id:           string
  period_start: string
  period_end:   string
  gross_amount: number
  platform_fee: number
  refund_amount:number
  net_amount:   number
  currency:     string
  status:       'pending' | 'processing' | 'paid'
  paid_at?:     string
}

interface SettlementTableProps {
  settlements?: Settlement[]
  isLoading?:   boolean
}

const STATUS_STYLES = {
  pending:    'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  processing: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  paid:       'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
}

export function SettlementTable({ settlements = [], isLoading }: SettlementTableProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Settlements</h3>
        <p className="text-xs text-neutral-500">Platform disbursements per period</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              {['Period', 'Gross', 'Platform Fee', 'Refunds', 'Net Amount', 'Status', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {h}
                </th>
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
            ) : settlements.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center">
                  <FileText className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
                  <p className="text-sm text-neutral-500">No settlements yet</p>
                </td>
              </tr>
            ) : (
              settlements.map(s => (
                <tr key={s.id}
                  className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {formatDate(s.period_start)} — {formatDate(s.period_end)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      {formatPrice(s.gross_amount, s.currency)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-red-500">
                      -{formatPrice(s.platform_fee, s.currency)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-orange-500">
                      -{formatPrice(s.refund_amount, s.currency)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                      {formatPrice(s.net_amount, s.currency)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn(
                      'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                      STATUS_STYLES[s.status]
                    )}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Button variant="ghost" size="icon"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100"
                      title="Download statement">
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
  )
}