'use client'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { Plus, Megaphone, Users, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatDate } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

export default function CampaignsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'campaigns'],
    queryFn:  () => sellerApi.getCampaigns(),
    staleTime: 2 * 60 * 1000,
  })

  const campaigns = data?.data ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Campaigns</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Manage affiliate creator campaigns</p>
        </div>
        <Button asChild size="sm" className="gap-1.5">
          <Link href="/seller/marketing/campaigns/new">
            <Plus className="h-3.5 w-3.5" /> New Campaign
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 py-16 dark:border-neutral-700">
          <Megaphone className="mb-3 h-10 w-10 text-neutral-300" />
          <p className="text-sm text-neutral-500">No campaigns yet</p>
          <Button asChild size="sm" className="mt-3">
            <Link href="/seller/marketing/campaigns/new">Create first campaign</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c: any) => {
            const isActive  = c.status === 'active'
            const isExpired = new Date(c.ends_at) < new Date()
            return (
              <Link key={c.id} href={`/seller/marketing/campaigns/${c.id}`}
                className="group rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-3 flex items-start justify-between">
                  <span className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-medium',
                    isExpired ? 'bg-neutral-100 text-neutral-500'
                      : isActive ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                      : 'bg-neutral-100 text-neutral-500'
                  )}>
                    {isExpired ? 'Ended' : isActive ? 'Active' : c.status}
                  </span>
                  <span className="text-xs text-neutral-400">{c.commission_rate}% commission</span>
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">{c.title}</h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {c.creator_count ?? 0} creators
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(c.ends_at)}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}