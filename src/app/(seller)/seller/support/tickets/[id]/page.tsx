'use client'

import { useParams } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { sellerApi } from '@/lib/api/seller'
import { formatDateTime } from '@/lib/utils/format'

export default function TicketDetailPage() {
  const { id }              = useParams<{ id: string }>()
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'support', 'ticket', id],
    queryFn:  () => sellerApi.getTicket(id),
    enabled:  !!id,
  })

  const ticket = data?.data

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-24 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  if (!ticket) return <p className="text-sm text-neutral-500">Ticket not found</p>

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">{ticket.subject}</h1>
        <p className="mt-0.5 text-sm text-neutral-500">
          Ticket #{ticket.ticket_number} · Opened {formatDateTime(ticket.created_at)}
        </p>
      </div>
      <div className="space-y-3">
        {ticket.messages?.map((msg: any) => (
          <div key={msg.id} className={`flex ${msg.is_staff ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-lg rounded-xl px-4 py-3 text-sm ${
              msg.is_staff
                ? 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                : 'bg-brand-500 text-white'
            }`}>
              <p>{msg.content}</p>
              <p className="mt-1 text-xs opacity-60">{formatDateTime(msg.created_at)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}