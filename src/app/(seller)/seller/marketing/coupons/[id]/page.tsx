'use client'
import { useParams } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { CouponForm } from '@/components/features/seller/marketing/coupon-form'
import { sellerApi }  from '@/lib/api/seller'

export default function EditCouponPage() {
  const { id }              = useParams<{ id: string }>()
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'coupon', id],
    queryFn:  () => sellerApi.getCoupon(id),
    enabled:  !!id,
  })
  if (isLoading) return <div className="h-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
  return <CouponForm coupon={data?.data} mode="edit" />
}