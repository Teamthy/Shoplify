'use client'

import { useQuery }  from '@tanstack/react-query'
import { Download, Receipt } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatDate } from '@/lib/utils/format'

export default function InvoicesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'finance', 'invoices'],
    queryFn:  () => sellerApi.getInvoices(),
    staleTime: 5 * 60 * 1000,
  })

  const invoices = data?.data ?? []

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Invoices</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Downloadable invoice documents</p>
      </div>
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="h-9 w-9 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
                <div className="h-8 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
            ))
          ) : invoices.length === 0 ? (
            <div className="py-12 text-center">
              <Receipt className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
              <p className="text-sm text-neutral-500">No invoices yet</p>
            </div>
          ) : (
            invoices.map((inv: any) => (
              <div key={inv.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                  <Receipt className="h-4 w-4 text-neutral-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Invoice #{inv.invoice_number}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {formatDate(inv.created_at)} · {formatPrice(inv.amount, inv.currency)}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Download className="h-3.5 w-3.5" /> PDF
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}