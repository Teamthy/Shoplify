'use client'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { Plus, Zap, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatDate, formatPrice } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

export default function FlashSalesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'flash-sales'],
    queryFn:  () => sellerApi.getFlashSales(),
    staleTime: 2 * 60 * 1000,
  })

  const sales = data?.data ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Flash Sales</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Time-limited deals to drive urgency</p>
        </div>
        <Button asChild size="sm" className="gap-1.5">
          <Link href="/seller/marketing/flash-sales/new">
            <Plus className="h-3.5 w-3.5" /> New Flash Sale
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
          ))}
        </div>
      ) : sales.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 py-16 dark:border-neutral-700">
          <Zap className="mb-3 h-10 w-10 text-neutral-300" />
          <p className="text-sm text-neutral-500">No flash sales yet</p>
          <Button asChild size="sm" className="mt-3">
            <Link href="/seller/marketing/flash-sales/new">Create flash sale</Link>
          </Button>
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {sales.map((sale: any) => {
              const isLive   = sale.is_active && new Date(sale.starts_at) <= new Date() && new Date(sale.ends_at) >= new Date()
              const isEnded  = new Date(sale.ends_at) < new Date()
              return (
                <div key={sale.id} className="flex items-center gap-4 px-5 py-4">
                  <div className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    isLive ? 'bg-orange-50 dark:bg-orange-950' : 'bg-neutral-100 dark:bg-neutral-800'
                  )}>
                    <Zap className={cn('h-4 w-4', isLive ? 'text-orange-500' : 'text-neutral-400')} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {sale.title}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(sale.starts_at)} → {formatDate(sale.ends_at)}
                      </span>
                      <span>{sale.items_count ?? 0} products</span>
                    </div>
                  </div>
                  <span className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-medium',
                    isLive   ? 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-400'
                    : isEnded ? 'bg-neutral-100 text-neutral-500'
                    : 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400'
                  )}>
                    {isLive ? '🔴 Live' : isEnded ? 'Ended' : 'Scheduled'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}