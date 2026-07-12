'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { Plus, Radio, Eye, Calendar, Clock } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'
import { formatDate, formatCompactNumber, formatRelativeTime } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

export default function SellerLivestreamPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'livestreams'],
    queryFn:  () => sellerApi.getLivestreams(),
    staleTime: 60 * 1000,
  })

  const streams = data?.data ?? []
  const live      = streams.filter((s: any) => s.status === 'live')
  const scheduled = streams.filter((s: any) => s.status === 'scheduled')
  const ended     = streams.filter((s: any) => s.status === 'ended')

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Livestream</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Manage your live shopping streams</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/seller/livestream/schedule">
              <Calendar className="h-3.5 w-3.5" /> Schedule
            </Link>
          </Button>
          <Button asChild size="sm" className="gap-1.5 bg-red-500 hover:bg-red-600">
            <Link href="/studio/livestream/go-live">
              <Radio className="h-3.5 w-3.5" /> Go Live
            </Link>
          </Button>
        </div>
      </div>

      {/* Live now banner */}
      {live.length > 0 && (
        <div className="flex items-center gap-4 rounded-xl border border-red-200 bg-red-50 px-5 py-4 dark:border-red-800 dark:bg-red-950/30">
          <span className="flex h-3 w-3 items-center justify-center">
            <span className="absolute h-3 w-3 animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-red-500" />
          </span>
          <p className="text-sm font-semibold text-red-700 dark:text-red-400">
            {live.length} stream{live.length !== 1 ? 's' : ''} live right now
          </p>
          <Button asChild size="sm" variant="outline"
            className="ml-auto border-red-200 text-red-600 hover:bg-red-100">
            <Link href={`/livestreams/${live[0].id}`} target="_blank">
              Watch <Eye className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}

      {/* Stream groups */}
      {[
        { label: 'Live Now',  streams: live,      emptyMsg: 'No active streams'    },
        { label: 'Scheduled', streams: scheduled, emptyMsg: 'No upcoming streams'   },
        { label: 'Past',      streams: ended,     emptyMsg: 'No past streams'       },
      ].map(group => (
        <div key={group.label}>
          <h2 className="mb-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {group.label} ({group.streams.length})
          </h2>
          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="h-20 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
              ))}
            </div>
          ) : group.streams.length === 0 ? (
            <div className="rounded-xl border border-dashed border-neutral-200 py-8 text-center dark:border-neutral-700">
              <p className="text-sm text-neutral-400">{group.emptyMsg}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {group.streams.map((stream: any) => (
                <Link key={stream.id} href={`/seller/livestream/${stream.id}`}
                  className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white px-5 py-4 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                  <div className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    stream.status === 'live' ? 'bg-red-50 dark:bg-red-950' : 'bg-neutral-100 dark:bg-neutral-800'
                  )}>
                    <Radio className={cn(
                      'h-4 w-4',
                      stream.status === 'live' ? 'text-red-500' : 'text-neutral-400'
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {stream.title}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {formatCompactNumber(stream.viewer_count ?? 0)} viewers
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {stream.status === 'live'
                          ? 'Live now'
                          : stream.status === 'scheduled'
                          ? formatDate(stream.scheduled_at)
                          : formatRelativeTime(stream.ended_at)}
                      </span>
                    </div>
                  </div>
                  {stream.status === 'live' && (
                    <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-600 dark:bg-red-950 dark:text-red-400">
                      🔴 LIVE
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}