'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { OrderTable }   from '@/components/features/seller/orders/order-table'
import { OrderFilters, DEFAULT_FILTERS, type OrderFiltersState } from '@/components/features/seller/orders/order-filters'
import { sellerApi }    from '@/lib/api/seller'

export default function SellerOrdersPage() {
  const [filters, setFilters] = useState<OrderFiltersState>(DEFAULT_FILTERS)

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'orders', filters],
    queryFn:  () => sellerApi.getOrders(filters),
    staleTime: 60 * 1000,
  })

  const handleChange = (partial: Partial<OrderFiltersState>) => {
    setFilters(prev => ({ ...prev, ...partial }))
  }

  const handleReset = () => setFilters(DEFAULT_FILTERS)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Orders</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Manage and fulfill customer orders</p>
      </div>

      <OrderFilters
        filters={filters}
        onChange={handleChange}
        onReset={handleReset}
        total={data?.data?.length}
      />

      <OrderTable
        orders={data?.data}
        isLoading={isLoading}
      />
    </div>
  )
}