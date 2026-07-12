'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { AffiliateTable } from '@/components/features/seller/affiliates/affiliate-table'
import { InviteCreator }  from '@/components/features/seller/affiliates/invite-creator'
import { sellerApi }      from '@/lib/api/seller'
import { useToast }       from '@/lib/hooks/use-toast'
import { formatPrice, formatCompactNumber, formatPercentage } from '@/lib/utils/format'

export default function AffiliatesPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'affiliates'],
    queryFn:  () => sellerApi.getAffiliates(),
    staleTime: 2 * 60 * 1000,
  })

  const affiliates = data?.data ?? []

  const totalClicks      = affiliates.reduce((s: number, a: any) => s + a.total_clicks, 0)
  const totalConversions = affiliates.reduce((s: number, a: any) => s + a.total_conversions, 0)
  const totalEarned      = affiliates.reduce((s: number, a: any) => s + a.total_earned, 0)
  const convRate         = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

  const pauseMutation = useMutation({
    mutationFn: (id: string) => sellerApi.pauseAffiliate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'affiliates'] })
      toast({ title: 'Affiliate status updated' })
    },
  })

  const removeMutation = useMutation({
    mutationFn: (id: string) => sellerApi.removeAffiliate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'affiliates'] })
      toast({ title: 'Affiliate removed' })
    },
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Affiliates</h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {affiliates.length} creator{affiliates.length !== 1 ? 's' : ''} promoting your products
          </p>
        </div>
        <InviteCreator />
      </div>

      {/* Summary stats */}
      {!isLoading && affiliates.length > 0 && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Active Creators', value: formatCompactNumber(affiliates.filter((a: any) => a.status === 'active').length) },
            { label: 'Total Clicks',    value: formatCompactNumber(totalClicks)      },
            { label: 'Conversions',     value: formatCompactNumber(totalConversions) },
            { label: 'Commission Paid', value: formatPrice(totalEarned, 'USD')       },
          ].map(stat => (
            <div key={stat.label}
              className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <p className="text-xs text-neutral-500">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-neutral-900 dark:text-neutral-100">{stat.value}</p>
            </div>
          ))}
        </div>
      )}

      <AffiliateTable
        affiliates={affiliates}
        isLoading={isLoading}
        onPause={id => pauseMutation.mutate(id)}
        onRemove={id => removeMutation.mutate(id)}
      />
    </div>
  )
}