'use client'

import { useParams, useRouter } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import Link          from 'next/link'
import { ArrowLeft, ShoppingBag, DollarSign, Calendar } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { OrderStatusBadge } from '@/components/features/order/order-status-badge'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatDate, formatCompactNumber, formatRelativeTime } from '@/lib/utils/format'

export default function CustomerDetailPage() {
  const { id }   = useParams<{ id: string }>()
  const router   = useRouter()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'customer', id],
    queryFn:  () => sellerApi.getCustomer(id),
    enabled:  !!id,
  })

  const customer = data?.data

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  if (!customer) return <p className="text-sm text-neutral-500">Customer not found</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-lg font-bold text-neutral-600 dark:bg-neutral-800">
            {customer.first_name?.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
              {customer.first_name} {customer.last_name}
            </h1>
            <p className="text-sm text-neutral-500">{customer.email}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Orders',   value: formatCompactNumber(customer.order_count ?? 0),         icon: ShoppingBag },
          { label: 'Total Spent',    value: formatPrice(customer.total_spent ?? 0, 'USD'),            icon: DollarSign  },
          { label: 'Member Since',   value: formatDate(customer.created_at),                          icon: Calendar    },
        ].map(s => {
          const Icon = s.icon
          return (
            <div key={s.label}
              className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <Icon className="h-3.5 w-3.5" /> {s.label}
              </div>
              <p className="mt-1.5 text-lg font-bold text-neutral-900 dark:text-neutral-100">{s.value}</p>
            </div>
          )
        })}
      </div>

      {/* Order history */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Order History</h3>
        </div>
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {customer.orders?.length === 0 ? (
            <p className="py-8 text-center text-sm text-neutral-500">No orders</p>
          ) : (
            customer.orders?.map((order: any) => (
              <div key={order.id} className="flex items-center gap-4 px-5 py-3.5">
                <div className="flex-1 min-w-0">
                  <Link href={`/seller/orders/${order.id}`}
                    className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                    #{order.id?.slice(-6).toUpperCase()}
                  </Link>
                  <p className="text-xs text-neutral-400">{formatRelativeTime(order.created_at)}</p>
                </div>
                <OrderStatusBadge status={order.status} />
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {formatPrice(order.total, order.currency)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}