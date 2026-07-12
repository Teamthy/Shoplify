'use client'

import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { formatPrice, formatCompactNumber } from '@/lib/utils/format'

interface SalesDataPoint {
  date:    string
  revenue: number
  orders:  number
  refunds: number
}

interface SalesOverviewProps {
  data?:      SalesDataPoint[]
  isLoading?: boolean
  currency?:  string
}

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-3 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
      <p className="mb-2 text-xs font-medium text-neutral-500">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="capitalize text-neutral-500">{entry.name}:</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {entry.name === 'orders'
              ? formatCompactNumber(entry.value)
              : formatPrice(entry.value, currency)}
          </span>
        </div>
      ))}
    </div>
  )
}

export function SalesOverview({ data = [], isLoading, currency = 'USD' }: SalesOverviewProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[280, 220].map((h, i) => (
          <div key={i} className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="mb-4 h-5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
            <div className={`h-${h === 280 ? '64' : '52'} animate-pulse rounded bg-neutral-100 dark:bg-neutral-800`} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">

      {/* Revenue + Refunds area chart */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Revenue vs Refunds</h3>
          <p className="text-xs text-neutral-500">Daily breakdown for selected period</p>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="refGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickLine={false} axisLine={false}
              tickFormatter={v => `$${formatCompactNumber(v)}`}
            />
            <Tooltip content={<CustomTooltip currency={currency} />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2}
              fill="url(#revGrad)" dot={false} activeDot={{ r: 4 }} />
            <Area type="monotone" dataKey="refunds" stroke="#ef4444" strokeWidth={2}
              fill="url(#refGrad)" dot={false} activeDot={{ r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Orders bar chart */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Order Volume</h3>
          <p className="text-xs text-neutral-500">Number of orders per day</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false}
              tickFormatter={v => formatCompactNumber(v)} />
            <Tooltip content={<CustomTooltip currency={currency} />} />
            <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}