'use client'

import { DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react'
import { formatPrice } from '@/lib/utils/format'

interface RevenueSummaryProps {
  data?: {
    total_revenue:      number
    pending_settlement: number
    settled_amount:     number
    platform_fees:      number
    next_payout_date?:  string
    next_payout_amount: number
    currency:           string
  }
  isLoading?: boolean
}

export function RevenueSummary({ data, isLoading }: RevenueSummaryProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    )
  }

  const cards = [
    {
      label: 'Total Revenue',
      value: formatPrice(data.total_revenue, data.currency),
      sub:   'All time gross',
      icon:  DollarSign,
      color: 'text-emerald-600',
      bg:    'bg-emerald-50 dark:bg-emerald-950',
    },
    {
      label: 'Pending Settlement',
      value: formatPrice(data.pending_settlement, data.currency),
      sub:   'In hold period',
      icon:  Clock,
      color: 'text-orange-600',
      bg:    'bg-orange-50 dark:bg-orange-950',
    },
    {
      label: 'Total Settled',
      value: formatPrice(data.settled_amount, data.currency),
      sub:   'Paid out to date',
      icon:  CheckCircle,
      color: 'text-blue-600',
      bg:    'bg-blue-50 dark:bg-blue-950',
    },
    {
      label: 'Platform Fees',
      value: formatPrice(data.platform_fees, data.currency),
      sub:   'Total deducted',
      icon:  TrendingUp,
      color: 'text-neutral-600',
      bg:    'bg-neutral-100 dark:bg-neutral-800',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label}
              className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-neutral-500">{card.label}</p>
                  <p className="mt-1.5 text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    {card.value}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">{card.sub}</p>
                </div>
                <div className={`rounded-lg p-2.5 ${card.bg}`}>
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Next payout banner */}
      {data.next_payout_date && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 dark:border-emerald-800 dark:bg-emerald-950/30">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Next payout: {formatPrice(data.next_payout_amount, data.currency)}
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-500">
                Scheduled for {data.next_payout_date}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}