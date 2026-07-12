'use client'

import { useParams, useRouter } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatCompactNumber, formatPercentage, formatDate } from '@/lib/utils/format'

export default function AffiliateDetailPage() {
  const { creatorId } = useParams<{ creatorId: string }>()
  const router        = useRouter()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'affiliate', creatorId],
    queryFn:  () => sellerApi.getAffiliate(creatorId),
    enabled:  !!creatorId,
  })

  const aff = data?.data

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  if (!aff) return <p className="text-sm text-neutral-500">Affiliate not found</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            {aff.creator_name}
          </h1>
          <p className="text-sm text-neutral-500">@{aff.creator_username}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Clicks',      value: formatCompactNumber(aff.total_clicks)      },
          { label: 'Conversions',       value: formatCompactNumber(aff.total_conversions) },
          { label: 'Conversion Rate',   value: formatPercentage(aff.conversion_rate)      },
          { label: 'Commission Earned', value: formatPrice(aff.total_earned, aff.currency) },
        ].map(s => (
          <div key={s.label}
            className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
            <p className="text-xs text-neutral-500">{s.label}</p>
            <p className="mt-1 text-xl font-bold text-neutral-900 dark:text-neutral-100">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Products */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Promoted Products
          </h3>
        </div>
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {aff.products?.map((p: any) => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{p.title}</p>
              <div className="flex items-center gap-6 text-sm text-neutral-500">
                <span>{formatCompactNumber(p.clicks)} clicks</span>
                <span>{formatCompactNumber(p.conversions)} sales</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {formatPrice(p.earned, aff.currency)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}