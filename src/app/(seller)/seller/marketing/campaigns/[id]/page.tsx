'use client'
import { useParams } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { CampaignForm } from '@/components/features/seller/marketing/campaign-form'
import { sellerApi }    from '@/lib/api/seller'

export default function EditCampaignPage() {
  const { id }              = useParams<{ id: string }>()
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'campaign', id],
    queryFn:  () => sellerApi.getCampaign(id),
    enabled:  !!id,
  })
  if (isLoading) return <div className="h-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
  return <CampaignForm campaign={data?.data} mode="edit" />
}