'use client'

import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { Users, UserCheck, UserPlus, Repeat } from 'lucide-react'
import { formatCompactNumber, formatPrice, formatPercentage } from '@/lib/utils/format'

interface CustomerInsightsProps {
  data?: {
    total_customers:    number
    new_customers:      number
    returning_customers: number
    repeat_rate:        number
    avg_lifetime_value: number
    top_locations:      { country: string; count: number; percentage: number }[]
    acquisition:        { source: string; count: number }[]
    segments:           { name: string; value: number; color: string }[]
  }
  isLoading?: boolean
  currency?:  string
}

const COLORS = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6']

export function CustomerInsights({ data, isLoading, currency = 'USD' }: CustomerInsightsProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    )
  }

  const kpis = [
    { label: 'Total Customers',  value: formatCompactNumber(data.total_customers),    icon: Users,      color: 'text-blue-600',   bg: 'bg-blue-50 dark:bg-blue-950'    },
    { label: 'New This Period',  value: formatCompactNumber(data.new_customers),       icon: UserPlus,   color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950' },
    { label: 'Returning',        value: formatCompactNumber(data.returning_customers), icon: Repeat,     color: 'text-purple-600',  bg: 'bg-purple-50 dark:bg-purple-950'  },
    { label: 'Avg Lifetime Value',value: formatPrice(data.avg_lifetime_value, currency), icon: UserCheck, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950'  },
  ]

  return (
    <div className="space-y-4">

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map(k => {
          const Icon = k.icon
          return (
            <div key={k.label} className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-neutral-500">{k.label}</p>
                  <p className="mt-1 text-xl font-bold text-neutral-900 dark:text-neutral-100">{k.value}</p>
                </div>
                <div className={`rounded-lg p-2 ${k.bg}`}>
                  <Icon className={`h-4 w-4 ${k.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

        {/* New vs Returning pie */}
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            New vs Returning Customers
          </h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={data.segments} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                  paddingAngle={3} dataKey="value">
                  {data.segments.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [formatCompactNumber(v), '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {data.segments.map((seg, i) => (
                <div key={seg.name} className="flex items-center gap-2 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-neutral-600 dark:text-neutral-400">{seg.name}</span>
                  <span className="ml-auto font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatCompactNumber(seg.value)}
                  </span>
                </div>
              ))}
              <div className="mt-3 border-t border-neutral-100 pt-2 dark:border-neutral-800">
                <p className="text-xs text-neutral-500">
                  Repeat rate: <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatPercentage(data.repeat_rate)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Top locations */}
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Top Locations
          </h3>
          <div className="space-y-3">
            {data.top_locations.map((loc, i) => (
              <div key={loc.country}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">{loc.country}</span>
                  <span className="text-neutral-500">{formatCompactNumber(loc.count)} · {formatPercentage(loc.percentage)}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all"
                    style={{ width: `${loc.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acquisition sources */}
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-2">
          <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Customer Acquisition Sources
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.acquisition} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="source" tick={{ fontSize: 12, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickLine={false} axisLine={false}
                tickFormatter={v => formatCompactNumber(v)} />
              <Tooltip
                formatter={(v: any) => [formatCompactNumber(v), 'Customers']}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}