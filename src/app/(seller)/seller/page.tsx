'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Calendar, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatsCards }   from '@/components/features/seller/dashboard/stats-cards'
import { RevenueChart } from '@/components/features/seller/dashboard/revenue-chart'
import { RecentOrders } from '@/components/features/seller/dashboard/recent-orders'
import { TopProducts }  from '@/components/features/seller/dashboard/top-products'
import { QuickActions } from '@/components/features/seller/dashboard/quick-actions'
import { sellerApi }    from '@/lib/api/seller'
import { formatDate }   from '@/lib/utils/format'

const PERIOD_OPTIONS = [
  { label: 'Today',      value: 'today'  },
  { label: 'Last 7 days',value: '7d'     },
  { label: 'Last 30 days',value: '30d'   },
  { label: 'Last 90 days',value: '90d'   },
] as const

type Period = typeof PERIOD_OPTIONS[number]['value']

export default function SellerDashboardPage() {
  const [period, setPeriod] = useState<Period>('30d')

  const { data: stats, isLoading: statsLoading, refetch, isFetching } = useQuery({
    queryKey: ['seller', 'dashboard', 'stats', period],
    queryFn: () => sellerApi.getDashboardStats(period),
    staleTime: 5 * 60 * 1000,
  })

  const { data: revenueChart, isLoading: chartLoading } = useQuery({
    queryKey: ['seller', 'dashboard', 'revenue', period],
    queryFn: () => sellerApi.getRevenueChart(period),
    staleTime: 5 * 60 * 1000,
  })

  const { data: recentOrders, isLoading: ordersLoading } = useQuery({
    queryKey: ['seller', 'dashboard', 'recent-orders'],
    queryFn: () => sellerApi.getRecentOrders({ limit: 8 }),
    staleTime: 2 * 60 * 1000,
  })

  const { data: topProducts, isLoading: productsLoading } = useQuery({
    queryKey: ['seller', 'dashboard', 'top-products', period],
    queryFn: () => sellerApi.getTopProducts(period),
    staleTime: 5 * 60 * 1000,
  })

  return (
    <div className="space-y-6">

      {/* ── Page header ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            Dashboard
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {formatDate(new Date())} · Store overview
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Period selector */}
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {PERIOD_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPeriod(opt.value)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  period === opt.value
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Refresh */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* ── Stats cards ─────────────────────────────────────── */}
      <StatsCards
        data={stats?.data}
        isLoading={statsLoading}
        currency="USD"
      />

      {/* ── Revenue chart + Quick actions ────────────────────── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart
            data={revenueChart?.data}
            isLoading={chartLoading}
            currency="USD"
          />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      {/* ── Recent orders + Top products ─────────────────────── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentOrders
          orders={recentOrders?.data}
          isLoading={ordersLoading}
        />
        <TopProducts
          products={topProducts?.data}
          isLoading={productsLoading}
        />
      </div>

    </div>
  )
}
