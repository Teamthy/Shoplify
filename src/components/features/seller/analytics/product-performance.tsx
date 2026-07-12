'use client'

import Link from 'next/link'
import Image from 'next/image'
import { TrendingUp, TrendingDown, Eye, ShoppingCart } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { formatPrice, formatCompactNumber, formatPercentage } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

interface ProductStat {
  id:             string
  title:          string
  image?:         string
  revenue:        number
  units_sold:     number
  views:          number
  conversion_rate: number
  change:         number
  currency:       string
}

interface ProductPerformanceProps {
  products?:  ProductStat[]
  chartData?: { name: string; revenue: number; units: number }[]
  isLoading?: boolean
  currency?:  string
}

export function ProductPerformance({
  products = [], chartData = [], isLoading, currency = 'USD',
}: ProductPerformanceProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 border-b border-neutral-100 px-5 py-4 dark:border-neutral-800">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
              <div className="h-4 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">

      {/* Revenue by product bar chart */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Top Products by Revenue
        </h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickLine={false} axisLine={false}
              tickFormatter={v => `$${formatCompactNumber(v)}`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickLine={false} axisLine={false} width={100} />
            <Tooltip
              formatter={(v: any) => [formatPrice(v, currency), 'Revenue']}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            />
            <Bar dataKey="revenue" fill="#f43f5e" radius={[0, 4, 4, 0]} maxBarSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Product table */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Product Performance</h3>
        </div>

        {/* Header */}
        <div className="grid grid-cols-12 border-b border-neutral-100 bg-neutral-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/50">
          <div className="col-span-4">Product</div>
          <div className="col-span-2 text-right">Revenue</div>
          <div className="col-span-2 text-right">Units</div>
          <div className="col-span-2 text-right">Views</div>
          <div className="col-span-2 text-right">Conv. Rate</div>
        </div>

        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {products.length === 0 ? (
            <div className="py-12 text-center text-sm text-neutral-500">No product data available</div>
          ) : (
            products.map((p, idx) => (
              <div key={p.id} className="group grid grid-cols-12 items-center px-5 py-3.5 transition hover:bg-neutral-50 dark:hover:bg-neutral-800/50">

                {/* Product */}
                <div className="col-span-4 flex items-center gap-3">
                  <span className="w-5 shrink-0 text-xs text-neutral-400">{idx + 1}</span>
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 dark:border-neutral-800">
                    {p.image
                      ? <Image src={p.image} alt={p.title} fill className="object-cover" />
                      : <div className="flex h-full w-full items-center justify-center">📦</div>
                    }
                  </div>
                  <Link href={`/seller/products/${p.id}`}
                    className="truncate text-sm font-medium text-neutral-900 hover:text-brand-600 dark:text-neutral-100">
                    {p.title}
                  </Link>
                </div>

                {/* Revenue */}
                <div className="col-span-2 text-right">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatPrice(p.revenue, p.currency)}
                  </p>
                  <div className={cn(
                    'flex items-center justify-end gap-0.5 text-xs',
                    p.change >= 0 ? 'text-emerald-600' : 'text-red-500'
                  )}>
                    {p.change >= 0
                      ? <TrendingUp className="h-3 w-3" />
                      : <TrendingDown className="h-3 w-3" />}
                    {Math.abs(p.change)}%
                  </div>
                </div>

                {/* Units */}
                <div className="col-span-2 text-right">
                  <p className="flex items-center justify-end gap-1 text-sm text-neutral-700 dark:text-neutral-300">
                    <ShoppingCart className="h-3 w-3 text-neutral-400" />
                    {formatCompactNumber(p.units_sold)}
                  </p>
                </div>

                {/* Views */}
                <div className="col-span-2 text-right">
                  <p className="flex items-center justify-end gap-1 text-sm text-neutral-700 dark:text-neutral-300">
                    <Eye className="h-3 w-3 text-neutral-400" />
                    {formatCompactNumber(p.views)}
                  </p>
                </div>

                {/* Conversion */}
                <div className="col-span-2 text-right">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {formatPercentage(p.conversion_rate)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}