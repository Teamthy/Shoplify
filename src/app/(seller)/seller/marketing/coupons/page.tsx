'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { CouponTable } from '@/components/features/seller/marketing/coupon-table'
import { sellerApi }   from '@/lib/api/seller'
import { useToast }    from '@/lib/hooks/use-toast'

export default function CouponsPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'coupons'],
    queryFn:  () => sellerApi.getCoupons(),
    staleTime: 2 * 60 * 1000,
  })

  const deleteMutation = useMutation({
    mutationFn: sellerApi.deleteCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'coupons'] })
      toast({ title: 'Coupon deleted' })
    },
  })

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      sellerApi.updateCoupon(id, { is_active: active }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['seller', 'coupons'] }),
  })

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Coupons</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Manage discount codes for your store</p>
      </div>
      <CouponTable
        coupons={data?.data}
        isLoading={isLoading}
        onDelete={id => deleteMutation.mutate(id)}
        onToggle={(id, active) => toggleMutation.mutate({ id, active })}
      />
    </div>
  )
}