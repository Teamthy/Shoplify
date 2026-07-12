'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { BarChart3, ShoppingBag, Users, Globe, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatsCards }        from '@/components/features/seller/dashboard/stats-cards'
import { SalesOverview }     from '@/components/features/seller/analytics/sales-overview'
import { sellerApi }         from '@/lib/api/seller'
import { cn }                from '@/lib/utils/cn'

const PERIODS = [
  { label: '7 days',  value: '7d'  },
  { label: '30 days', value: '30d' },
  { label: '90 days', value: '90d' },
  { label: '1 year',  value: '1y'  },
] as const

const SUB_PAGES = [
  { label: 'Sales',     href: '/seller/analytics/sales',     icon: BarChart3   },
  { label: 'Products',  href: '/seller/analytics/products',  icon: ShoppingBag },
  { label: 'Customers', href: '/seller/analytics/customers', icon: Users       },
  { label: 'Traffic',   href: '/seller/analytics/traffic',   icon: Globe       },
]

type Period = typeof PERIODS[number]['value']

export default function SellerAnalyticsPage() {
  const [period, setPeriod] = useState<Period>('30d')

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['seller', 'analytics', 'stats', period],
    queryFn:  () => sellerApi.getDashboardStats(period),
    staleTime: 5 * 60 * 1000,
  })

  const { data: salesData, isLoading: salesLoading } = useQuery({
    queryKey: ['seller', 'analytics', 'sales', period],
    queryFn:  () => sellerApi.getSalesChart(period),
    staleTime: 5 * 60 * 1000,
  })

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Analytics</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Deep-dive into your store performance</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {PERIODS.map(p => (
              <button key={p.value} onClick={() => setPeriod(p.value)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-all',
                  period === p.value
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}>
                {p.label}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export
          </Button>
        </div>
      </div>

      {/* Sub-page nav */}
      <div className="flex flex-wrap gap-2">
        {SUB_PAGES.map(page => {
          const Icon = page.icon
          return (
            <Link key={page.href} href={page.href}
              className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
              <Icon className="h-4 w-4" />
              {page.label}
            </Link>
          )
        })}
      </div>

      {/* KPI Stats */}
      <StatsCards data={stats?.data} isLoading={statsLoading} currency="USD" />

      {/* Sales overview charts */}
      <SalesOverview data={salesData?.data} isLoading={salesLoading} currency="USD" />
    </div>
  )
}