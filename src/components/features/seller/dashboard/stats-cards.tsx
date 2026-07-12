'use client'

import { ArrowUpRight, ArrowDownRight, ShoppingBag, DollarSign, Users, TrendingUp, Package, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatCompactNumber, formatPercentage } from '@/lib/utils/format'

interface StatCard {
  label: string
  value: string
  change: number
  changeLabel: string
  icon: React.ElementType
  iconColor: string
  iconBg: string
}

interface StatsCardsProps {
  data?: {
    gmv: number
    gmv_change: number
    orders: number
    orders_change: number
    customers: number
    customers_change: number
    conversion_rate: number
    conversion_change: number
    avg_order_value: number
    aov_change: number
    pending_orders: number
    returns: number
    returns_change: number
  }
  isLoading?: boolean
  currency?: string
}

function StatCardSkeleton() {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-3.5 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
          <div className="h-7 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
          <div className="h-3 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </div>
        <div className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
      </div>
    </div>
  )
}

function StatCardItem({ card }: { card: StatCard }) {
  const isPositive = card.change >= 0
  const Icon = card.icon

  return (
    <div className="group rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            {card.label}
          </p>
          <p className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            {card.value}
          </p>
          <div className="flex items-center gap-1.5">
            <span className={cn(
              'flex items-center gap-0.5 text-xs font-medium',
              isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
            )}>
              {isPositive
                ? <ArrowUpRight className="h-3.5 w-3.5" />
                : <ArrowDownRight className="h-3.5 w-3.5" />
              }
              {formatPercentage(Math.abs(card.change))}
            </span>
            <span className="text-xs text-neutral-400">{card.changeLabel}</span>
          </div>
        </div>
        <div className={cn('rounded-lg p-2.5', card.iconBg)}>
          <Icon className={cn('h-5 w-5', card.iconColor)} />
        </div>
      </div>
    </div>
  )
}

export function StatsCards({ data, isLoading, currency = 'USD' }: StatsCardsProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
    )
  }

  const cards: StatCard[] = [
    {
      label: 'Total Revenue',
      value: formatPrice(data.gmv, currency),
      change: data.gmv_change,
      changeLabel: 'vs last period',
      icon: DollarSign,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      iconBg: 'bg-emerald-50 dark:bg-emerald-950',
    },
    {
      label: 'Total Orders',
      value: formatCompactNumber(data.orders),
      change: data.orders_change,
      changeLabel: 'vs last period',
      icon: ShoppingBag,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      label: 'Avg Order Value',
      value: formatPrice(data.avg_order_value, currency),
      change: data.aov_change,
      changeLabel: 'vs last period',
      icon: TrendingUp,
      iconColor: 'text-purple-600 dark:text-purple-400',
      iconBg: 'bg-purple-50 dark:bg-purple-950',
    },
    {
      label: 'Customers',
      value: formatCompactNumber(data.customers),
      change: data.customers_change,
      changeLabel: 'vs last period',
      icon: Users,
      iconColor: 'text-orange-600 dark:text-orange-400',
      iconBg: 'bg-orange-50 dark:bg-orange-950',
    },
    {
      label: 'Conversion Rate',
      value: formatPercentage(data.conversion_rate),
      change: data.conversion_change,
      changeLabel: 'vs last period',
      icon: TrendingUp,
      iconColor: 'text-cyan-600 dark:text-cyan-400',
      iconBg: 'bg-cyan-50 dark:bg-cyan-950',
    },
    {
      label: 'Pending Orders',
      value: formatCompactNumber(data.pending_orders),
      change: 0,
      changeLabel: 'need attention',
      icon: Package,
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      iconBg: 'bg-yellow-50 dark:bg-yellow-950',
    },
    {
      label: 'Return Requests',
      value: formatCompactNumber(data.returns),
      change: data.returns_change,
      changeLabel: 'vs last period',
      icon: RotateCcw,
      iconColor: 'text-red-600 dark:text-red-400',
      iconBg: 'bg-red-50 dark:bg-red-950',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCardItem key={card.label} card={card} />
      ))}
    </div>
  )
}
