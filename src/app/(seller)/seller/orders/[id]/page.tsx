'use client'

import { useParams, useRouter } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import Link          from 'next/link'
import Image         from 'next/image'
import { ArrowLeft, Printer, MoreHorizontal } from 'lucide-react'
import { Button }            from '@/components/ui/button'
import { OrderFulfillment }  from '@/components/features/seller/orders/order-fulfillment'
import { OrderTimeline }     from '@/components/features/order/order-timeline'
import { OrderStatusBadge }  from '@/components/features/order/order-status-badge'
import { sellerApi }         from '@/lib/api/seller'
import { formatPrice, formatDate, formatOrderNumber, formatAddress } from '@/lib/utils/format'

export default function SellerOrderDetailPage() {
  const { id }   = useParams<{ id: string }>()
  const router   = useRouter()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'order', id],
    queryFn:  () => sellerApi.getOrder(id),
    enabled:  !!id,
  })

  const order = data?.data

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-sm font-medium text-neutral-500">Order not found</p>
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="mt-3">
          Go back
        </Button>
      </div>
    )
  }

  const needsFulfillment = ['pending','confirmed','processing','packed','ready_to_ship'].includes(order.status)

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatOrderNumber(order.id)}
              </h1>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="mt-0.5 text-sm text-neutral-500">
              Placed {formatDate(order.created_at)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Printer className="h-3.5 w-3.5" /> Print Invoice
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Left column */}
        <div className="space-y-6 xl:col-span-2">

          {/* Items */}
          <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Order Items ({order.items?.length ?? 0})
              </h3>
            </div>
            <div className="divide-y divide-neutral-100 px-5 dark:divide-neutral-800">
              {order.items?.map(item => (
                <div key={item.id} className="flex items-center gap-4 py-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50">
                    {item.product_snapshot?.image ? (
                      <Image src={item.product_snapshot.image} alt={item.product_snapshot.title} fill className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xl">📦</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {item.product_snapshot?.title}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {item.product_snapshot?.variant_title} · Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {formatPrice(item.total_price, order.currency)}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {formatPrice(item.unit_price, order.currency)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-neutral-200 px-5 py-4 dark:border-neutral-800">
              <div className="space-y-2 text-sm">
                {[
                  { label: 'Subtotal',          value: formatPrice(order.subtotal,          order.currency) },
                  { label: 'Shipping',           value: formatPrice(order.shipping_fee,      order.currency) },
                  { label: 'Discount',           value: `-${formatPrice(order.coupon_discount ?? 0, order.currency)}`, show: !!order.coupon_discount },
                  { label: 'Tax',                value: formatPrice(order.tax_amount,        order.currency) },
                ].filter(r => r.show !== false).map(row => (
                  <div key={row.label} className="flex justify-between text-neutral-600 dark:text-neutral-400">
                    <span>{row.label}</span>
                    <span>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-neutral-200 pt-2 font-semibold text-neutral-900 dark:border-neutral-700 dark:text-neutral-100">
                  <span>Total</span>
                  <span>{formatPrice(order.total, order.currency)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fulfillment */}
          {needsFulfillment && <OrderFulfillment order={order} />}

          {/* Timeline */}
          {order.timeline && <OrderTimeline timeline={order.timeline} />}
        </div>

        {/* Right column */}
        <div className="space-y-4">

          {/* Customer */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Customer</h3>
            <div className="space-y-2 text-sm">
              <p className="font-medium text-neutral-900 dark:text-neutral-100">
                {order.shipping_address?.first_name} {order.shipping_address?.last_name}
              </p>
              <Link
                href={`/seller/customers/${order.customer_id}`}
                className="text-brand-600 hover:underline dark:text-brand-400 text-xs"
              >
                View customer profile →
              </Link>
            </div>
          </div>

          {/* Shipping address */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Ship To</h3>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {formatAddress(order.shipping_address)}
            </p>
            {order.tracking_number && (
              <div className="mt-3 rounded-lg border border-neutral-100 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-800">
                <p className="text-xs text-neutral-500">Tracking</p>
                <p className="mt-0.5 font-mono text-sm text-neutral-900 dark:text-neutral-100">
                  {order.tracking_number}
                </p>
                {order.tracking_url && (
                  <Link href={order.tracking_url} target="_blank" className="mt-1 text-xs text-brand-600 hover:underline">
                    Track shipment →
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Payment */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Payment</h3>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Method</span>
                <span className="font-medium capitalize text-neutral-900 dark:text-neutral-100">
                  {order.payment_method ?? '—'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Status</span>
                <span className="font-medium capitalize text-neutral-900 dark:text-neutral-100">
                  {order.payment_status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Amount</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {formatPrice(order.total, order.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}