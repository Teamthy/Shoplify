'use client'

import { useState }  from 'react'
import Link          from 'next/link'
import { useQuery }  from '@tanstack/react-query'
import { Search, Users, Eye, ArrowUpRight } from 'lucide-react'
import { Input }     from '@/components/ui/input'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatPrice, formatCompactNumber, formatRelativeTime } from '@/lib/utils/format'

export default function SellerCustomersPage() {
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'customers', search],
    queryFn:  () => sellerApi.getCustomers({ search }),
    staleTime: 2 * 60 * 1000,
  })

  const customers = data?.data ?? []
  const filtered  = search
    ? customers.filter((c: any) =>
        `${c.first_name} ${c.last_name} ${c.email}`.toLowerCase().includes(search.toLowerCase()))
    : customers

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Customers</h1>
        <p className="mt-0.5 text-sm text-neutral-500">
          {customers.length} customer{customers.length !== 1 ? 's' : ''} have ordered from your store
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
        <Input
          placeholder="Search customers..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="h-8 pl-9 text-sm"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
                {['Customer', 'Orders', 'Total Spent', 'Avg Order', 'Last Order', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-3.5 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-16 text-center">
                    <Users className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                    <p className="text-sm text-neutral-500">
                      {search ? `No customers matching "${search}"` : 'No customers yet'}
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((customer: any) => (
                  <tr key={customer.id}
                    className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">

                    {/* Customer */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-600 dark:bg-neutral-800">
                          {customer.first_name?.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            {customer.first_name} {customer.last_name}
                          </p>
                          <p className="truncate text-xs text-neutral-400">{customer.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Orders */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {formatCompactNumber(customer.order_count)}
                      </p>
                    </td>

                    {/* Spent */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {formatPrice(customer.total_spent, customer.currency ?? 'USD')}
                      </p>
                    </td>

                    {/* AOV */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {formatPrice(customer.avg_order_value ?? 0, customer.currency ?? 'USD')}
                      </p>
                    </td>

                    {/* Last order */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-neutral-500">
                        {customer.last_order_at ? formatRelativeTime(customer.last_order_at) : '—'}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5">
                      <Button variant="ghost" size="icon" asChild
                        className="h-7 w-7 opacity-0 group-hover:opacity-100">
                        <Link href={`/seller/customers/${customer.id}`}>
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}