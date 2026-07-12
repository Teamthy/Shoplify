'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ProductPerformance } from '@/components/features/seller/analytics/product-performance'
import { sellerApi }          from '@/lib/api/seller'
import { cn }                 from '@/lib/utils/cn'

const PERIODS = ['7d','30d','90d','1y'] as const
type Period   = typeof PERIODS[number]

export default function ProductsAnalyticsPage() {
  const [period, setPeriod] = useState<Period>('30d')
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'analytics', 'products', period],
    queryFn:  () => sellerApi.getProductAnalytics(period),
    staleTime: 5 * 60 * 1000,
  })
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Product Analytics</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Performance metrics for your catalog</p>
        </div>
        <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
          {PERIODS.map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={cn('rounded-md px-3 py-1.5 text-xs font-medium transition-all',
                period === p ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'text-neutral-500 hover:text-neutral-700')}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <ProductPerformance
        products={data?.data?.products}
        chartData={data?.data?.chart}
        isLoading={isLoading}
        currency="USD"
      />
    </div>
  )
}