'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { UserCheck, X, Check, Clock } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatRelativeTime } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

export default function AffiliateInvitationsPage() {
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'affiliates', 'invitations'],
    queryFn:  () => sellerApi.getAffiliateInvitations(),
    staleTime: 2 * 60 * 1000,
  })

  const cancelMutation = useMutation({
    mutationFn: (id: string) => sellerApi.cancelAffiliateInvitation(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['seller', 'affiliates', 'invitations'] }),
  })

  const invitations = data?.data ?? []

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Invitations</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Pending affiliate invitations sent to creators</p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="h-9 w-9 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
              </div>
            ))
          ) : invitations.length === 0 ? (
            <div className="py-12 text-center">
              <UserCheck className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
              <p className="text-sm text-neutral-500">No pending invitations</p>
            </div>
          ) : (
            invitations.map((inv: any) => (
              <div key={inv.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-sm font-bold text-neutral-500 dark:bg-neutral-800">
                  {inv.creator_username?.charAt(0)?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    @{inv.creator_username}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {inv.commission_rate}% commission · Sent {formatRelativeTime(inv.created_at)}
                  </p>
                </div>
                <span className={cn(
                  'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                  inv.status === 'accepted' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                    : inv.status === 'rejected' ? 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400'
                    : 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400'
                )}>
                  {inv.status === 'pending' ? (
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Pending</span>
                  ) : inv.status}
                </span>
                {inv.status === 'pending' && (
                  <Button variant="ghost" size="sm" onClick={() => cancelMutation.mutate(inv.id)}
                    className="h-7 text-xs text-red-500 hover:text-red-600">
                    <X className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}