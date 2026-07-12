'use client'

import { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatCompactNumber } from '@/lib/utils/format'

interface RevenueDataPoint {
  date: string
  revenue: number
  orders: number
}

interface RevenueChartProps {
  data?: RevenueDataPoint[]
  isLoading?: boolean
  currency?: string
}

const PERIODS = [
  { label: '7D',  value: '7d'  },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
  { label: '1Y',  value: '1y'  },
] as const

type Period = typeof PERIODS[number]['value']

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-3 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
      <p className="mb-2 text-xs font-medium text-neutral-500">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-neutral-600 dark:text-neutral-400 capitalize">{entry.name}:</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {entry.name === 'revenue'
              ? formatPrice(entry.value, currency)
              : formatCompactNumber(entry.value)
            }
          </span>
        </div>
      ))}
    </div>
  )
}

export function RevenueChart({ data = [], isLoading, currency = 'USD' }: RevenueChartProps) {
  const [period, setPeriod] = useState<Period>('30d')
  const [metric, setMetric] = useState<'revenue' | 'orders'>('revenue')

  if (isLoading) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-6 flex items-center justify-between">
          <div className="h-5 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
          <div className="h-8 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </div>
        <div className="h-64 animate-pulse rounded bg-neutral-100 dark:bg-neutral-800" />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Revenue Overview
          </h3>
          <p className="text-xs text-neutral-500">Track your store performance</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Metric toggle */}
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {(['revenue', 'orders'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={cn(
                  'rounded-md px-3 py-1 text-xs font-medium transition-all',
                  metric === m
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>

          {/* Period toggle */}
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {PERIODS.map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriod(p.value)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition-all',
                  period === p.value
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ordersGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" strokeOpacity={0.8} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => metric === 'revenue' ? `$${formatCompactNumber(v)}` : formatCompactNumber(v)}
          />
          <Tooltip content={<CustomTooltip currency={currency} />} />
          <Area
            type="monotone"
            dataKey={metric}
            stroke={metric === 'revenue' ? '#f43f5e' : 
$root = "C:\Users\USER\Desktop\PROJECTS\SHOPLIFY"
$file = "$root\src\components\features\seller\dashboard\revenue-chart.tsx"

$content = @'
'use client'

import { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatCompactNumber } from '@/lib/utils/format'

interface RevenueDataPoint {
  date: string
  revenue: number
  orders: number
}

interface RevenueChartProps {
  data?: RevenueDataPoint[]
  isLoading?: boolean
  currency?: string
}

const PERIODS = [
  { label: '7D',  value: '7d'  },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
  { label: '1Y',  value: '1y'  },
] as const

type Period = typeof PERIODS[number]['value']

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-3 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
      <p className="mb-2 text-xs font-medium text-neutral-500">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-neutral-600 dark:text-neutral-400 capitalize">{entry.name}:</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {entry.name === 'revenue'
              ? formatPrice(entry.value, currency)
              : formatCompactNumber(entry.value)
            }
          </span>
        </div>
      ))}
    </div>
  )
}

export function RevenueChart({ data = [], isLoading, currency = 'USD' }: RevenueChartProps) {
  const [period, setPeriod] = useState<Period>('30d')
  const [metric, setMetric] = useState<'revenue' | 'orders'>('revenue')

  if (isLoading) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-6 flex items-center justify-between">
          <div className="h-5 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
          <div className="h-8 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </div>
        <div className="h-64 animate-pulse rounded bg-neutral-100 dark:bg-neutral-800" />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Revenue Overview
          </h3>
          <p className="text-xs text-neutral-500">Track your store performance</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Metric toggle */}
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {(['revenue', 'orders'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={cn(
                  'rounded-md px-3 py-1 text-xs font-medium transition-all',
                  metric === m
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>

          {/* Period toggle */}
          <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
            {PERIODS.map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriod(p.value)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition-all',
                  period === p.value
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ordersGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" strokeOpacity={0.8} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => metric === 'revenue' ? `$${formatCompactNumber(v)}` : formatCompactNumber(v)}
          />
          <Tooltip content={<CustomTooltip currency={currency} />} />
          <Area
            type="monotone"
            dataKey={metric}
            stroke={metric === 'revenue' ? '#f43f5e' : '#3b82f6'}
            strokeWidth={2}
            fill={metric === 'revenue' ? 'url(#revenueGrad)' : 'url(#ordersGrad)'}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
