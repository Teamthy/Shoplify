'use client'

import { useQuery } from '@tanstack/react-query'
import { SettlementTable } from '@/components/features/seller/finance/settlement-table'
import { sellerApi }       from '@/lib/api/seller'

export default function SettlementsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'finance', 'settlements'],
    queryFn:  () => sellerApi.getSettlements(),
    staleTime: 5 * 60 * 1000,
  })
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Settlements</h1>
        <p className="mt-0.5 text-sm text-neutral-500">All platform disbursements to your account</p>
      </div>
      <SettlementTable settlements={data?.data} isLoading={isLoading} />
    </div>
  )
}