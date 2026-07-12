'use client'

import {
  PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Globe, Smartphone, Monitor, Tablet } from 'lucide-react'
import { formatCompactNumber, formatPercentage } from '@/lib/utils/format'

interface TrafficSourcesProps {
  data?: {
    sources:  { name: string; sessions: number; percentage: number; color: string }[]
    devices:  { type: string; percentage: number }[]
    sessions: { date: string; sessions: number; pageviews: number }[]
    top_pages: { path: string; views: number; bounce_rate: number }[]
  }
  isLoading?: boolean
}

const SOURCE_COLORS = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

const DeviceIcon = ({ type }: { type: string }) => {
  if (type === 'mobile')  return <Smartphone className="h-4 w-4" />
  if (type === 'tablet')  return <Tablet className="h-4 w-4" />
  return <Monitor className="h-4 w-4" />
}

export function TrafficSources({ data, isLoading }: TrafficSourcesProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">

      {/* Sessions line chart */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Sessions & Page Views
        </h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data.sessions} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false}
              tickFormatter={v => formatCompactNumber(v)} />
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              formatter={(v: any, name: string) => [formatCompactNumber(v), name]}
            />
            <Line type="monotone" dataKey="sessions" stroke="#3b82f6" strokeWidth={2}
              dot={false} activeDot={{ r: 4 }} name="Sessions" />
            <Line type="monotone" dataKey="pageviews" stroke="#10b981" strokeWidth={2}
              dot={false} activeDot={{ r: 4 }} name="Page Views" strokeDasharray="4 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

        {/* Traffic sources pie */}
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Traffic Sources
          </h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={data.sources} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                  paddingAngle={2} dataKey="sessions">
                  {data.sources.map((_, i) => (
                    <Cell key={i} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {data.sources.map((src, i) => (
                <div key={src.name} className="flex items-center gap-2 text-xs">
                  <span className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: SOURCE_COLORS[i % SOURCE_COLORS.length] }} />
                  <span className="flex-1 truncate text-neutral-600 dark:text-neutral-400">{src.name}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatPercentage(src.percentage)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Device breakdown */}
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Device Breakdown
          </h3>
          <div className="space-y-4">
            {data.devices.map((device, i) => (
              <div key={device.type}>
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    <DeviceIcon type={device.type} />
                    <span className="capitalize">{device.type}</span>
                  </div>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {formatPercentage(device.percentage)}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${device.percentage}%`,
                      backgroundColor: SOURCE_COLORS[i % SOURCE_COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top pages */}
        <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-2">
          <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Top Pages</h3>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {data.top_pages.map((page, i) => (
              <div key={page.path} className="flex items-center gap-4 px-5 py-3">
                <span className="w-5 shrink-0 text-xs text-neutral-400">{i + 1}</span>
                <span className="flex-1 truncate font-mono text-xs text-neutral-600 dark:text-neutral-400">
                  {page.path}
                </span>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {formatCompactNumber(page.views)} views
                </span>
                <span className="text-xs text-neutral-400">
                  {formatPercentage(page.bounce_rate)} bounce
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}