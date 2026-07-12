'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { Plus, MessageSquare } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatRelativeTime } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

const STATUS_STYLES: Record<string, string> = {
  open:        'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  in_progress: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  resolved:    'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  closed:      'bg-neutral-100 text-neutral-500 dark:bg-neutral-800',
}

export default function TicketsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'support', 'tickets'],
    queryFn:  () => sellerApi.getTickets(),
    staleTime: 2 * 60 * 1000,
  })

  const tickets = data?.data ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Support Tickets</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Track your support requests</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-3.5 w-3.5" /> New Ticket
        </Button>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="h-9 w-9 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-64 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
              </div>
            ))
          ) : tickets.length === 0 ? (
            <div className="py-12 text-center">
              <MessageSquare className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
              <p className="text-sm text-neutral-500">No support tickets</p>
              <p className="mt-1 text-xs text-neutral-400">Create a ticket if you need help</p>
            </div>
          ) : (
            tickets.map((t: any) => (
              <Link key={t.id} href={`/seller/support/tickets/${t.id}`}
                className="flex items-center gap-4 px-5 py-4 transition hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                  <MessageSquare className="h-4 w-4 text-neutral-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {t.subject}
                  </p>
                  <p className="text-xs text-neutral-400">
                    #{t.ticket_number} · {formatRelativeTime(t.created_at)}
                  </p>
                </div>
                <span className={cn(
                  'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                  STATUS_STYLES[t.status] ?? STATUS_STYLES.open
                )}>
                  {t.status.replace('_', ' ')}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}