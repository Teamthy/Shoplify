'use client'

import { useParams, useRouter } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { ArrowLeft, Eye, MessageSquare, DollarSign, ShoppingBag } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatCompactNumber, formatDate } from '@/lib/utils/format'

export default function LivestreamDetailPage() {
  const { id }   = useParams<{ id: string }>()
  const router   = useRouter()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'livestream', id],
    queryFn:  () => sellerApi.getLivestream(id),
    enabled:  !!id,
  })

  const stream = data?.data

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  if (!stream) return <p className="text-sm text-neutral-500">Stream not found</p>

  const stats = [
    { label: 'Peak Viewers',  value: formatCompactNumber(stream.peak_viewer_count ?? 0), icon: Eye           },
    { label: 'Messages',      value: formatCompactNumber(stream.total_messages ?? 0),     icon: MessageSquare },
    { label: 'Revenue',       value: formatPrice(stream.total_sales ?? 0, 'USD'),          icon: DollarSign    },
    { label: 'Orders',        value: formatCompactNumber(stream.total_orders ?? 0),        icon: ShoppingBag   },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">{stream.title}</h1>
          <p className="text-sm text-neutral-500">
            {stream.started_at ? formatDate(stream.started_at) : formatDate(stream.scheduled_at)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(s => {
          const Icon = s.icon
          return (
            <div key={s.label}
              className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <Icon className="h-3.5 w-3.5" />
                {s.label}
              </div>
              <p className="mt-1.5 text-xl font-bold text-neutral-900 dark:text-neutral-100">{s.value}</p>
            </div>
          )
        })}
      </div>

      {stream.product_carousel?.length > 0 && (
        <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Products Featured
          </h3>
          <div className="space-y-2">
            {stream.product_carousel.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span className="text-neutral-700 dark:text-neutral-300">{p.title}</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {formatPrice(p.price, 'USD')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}