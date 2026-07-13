'use client'

import { useParams, useRouter } from 'next/navigation'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Textarea }  from '@/components/ui/textarea'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'
import { formatDate, formatPrice } from '@/lib/utils/format'
import { cn }        from '@/lib/utils/cn'
import { useState }  from 'react'

export default function ReturnDetailPage() {
  const { id }      = useParams<{ id: string }>()
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [note, setNote] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'return', id],
    queryFn:  () => sellerApi.getReturn(id),
    enabled:  !!id,
  })

  const approveMutation = useMutation({
    mutationFn: () => sellerApi.approveReturn(id, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'return', id] })
      queryClient.invalidateQueries({ queryKey: ['seller', 'returns'] })
      toast({ title: '✅ Return approved' })
    },
  })

  const rejectMutation = useMutation({
    mutationFn: () => sellerApi.rejectReturn(id, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'return', id] })
      toast({ title: 'Return rejected' })
    },
  })

  const ret = data?.data

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  if (!ret) return <p className="text-sm text-neutral-500">Return not found</p>

  const isPending = ret.status === 'requested'

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Return Request</h1>
          <p className="text-sm text-neutral-500">
            Order #{ret.order_id?.slice(-6).toUpperCase()} · {formatDate(ret.created_at)}
          </p>
        </div>
        <span className={cn(
          'ml-auto rounded-full px-2.5 py-1 text-xs font-medium capitalize',
          ret.status === 'approved'  ? 'bg-blue-50 text-blue-700'
          : ret.status === 'refunded' ? 'bg-emerald-50 text-emerald-700'
          : ret.status === 'rejected' ? 'bg-red-50 text-red-600'
          : 'bg-yellow-50 text-yellow-700'
        )}>
          {ret.status}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Details */}
        <div className="space-y-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Return Details</h3>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Customer',   value: ret.customer_name              },
                { label: 'Reason',     value: ret.reason?.replace(/_/g, ' ')  },
                { label: 'Resolution', value: ret.resolution                 },
                { label: 'Refund Amt', value: ret.refund_amount
                    ? formatPrice(ret.refund_amount, 'USD') : '—'             },
              ].map(row => (
                <div key={row.label} className="flex justify-between">
                  <span className="capitalize text-neutral-500">{row.label}</span>
                  <span className="capitalize font-medium text-neutral-900 dark:text-neutral-100">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          {ret.description && (
            <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Customer Note
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{ret.description}</p>
            </div>
          )}

          {/* Evidence */}
          {ret.evidence?.length > 0 && (
            <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Evidence</h3>
              <div className="flex flex-wrap gap-2">
                {ret.evidence.map((e: any, i: number) => (
                  <a key={i} href={e.url} target="_blank" rel="noreferrer"
                    className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-brand-600 hover:underline dark:border-neutral-700 dark:bg-neutral-800">
                    View {e.type} {i + 1}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action panel */}
        {isPending && (
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Review Request
            </h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Note to customer <span className="text-neutral-400">(optional)</span>
                </label>
                <Textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  rows={3}
                  placeholder="Explain your decision..."
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => approveMutation.mutate()}
                  disabled={approveMutation.isPending}
                  className="flex-1 gap-1.5 bg-emerald-600 hover:bg-emerald-700">
                  {approveMutation.isPending
                    ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    : <CheckCircle className="h-3.5 w-3.5" />}
                  Approve
                </Button>
                <Button
                  variant="outline"
                  onClick={() => rejectMutation.mutate()}
                  disabled={rejectMutation.isPending}
                  className="flex-1 gap-1.5 border-red-200 text-red-600 hover:bg-red-50">
                  {rejectMutation.isPending
                    ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    : <XCircle className="h-3.5 w-3.5" />}
                  Reject
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}