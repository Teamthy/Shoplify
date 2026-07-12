'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, TrendingUp, Users, MoreHorizontal, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatCompactNumber, formatPercentage, formatRelativeTime } from '@/lib/utils/format'

export interface AffiliateCreator {
  id:               string
  creator_id:       string
  creator_name:     string
  creator_username: string
  creator_avatar?:  string
  status:           'active' | 'pending' | 'paused' | 'rejected'
  commission_rate:  number
  total_clicks:     number
  total_conversions:number
  total_earned:     number
  conversion_rate:  number
  joined_at:        string
  currency:         string
}

interface AffiliateTableProps {
  affiliates?: AffiliateCreator[]
  isLoading?:  boolean
  onPause?:    (id: string) => void
  onRemove?:   (id: string) => void
}

const STATUS_STYLES = {
  active:   'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  pending:  'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  paused:   'bg-neutral-100 text-neutral-500 dark:bg-neutral-800',
  rejected: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
}

function SkeletonRow() {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-800">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3.5 w-full max-w-[100px] animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </td>
      ))}
    </tr>
  )
}

export function AffiliateTable({
  affiliates = [], isLoading, onPause, onRemove,
}: AffiliateTableProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              {['Creator', 'Status', 'Commission', 'Clicks', 'Conversions', 'Earned', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : affiliates.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center">
                  <UserCheck className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                  <p className="text-sm text-neutral-500">No affiliate creators yet</p>
                  <p className="mt-1 text-xs text-neutral-400">Invite creators to promote your products</p>
                </td>
              </tr>
            ) : (
              affiliates.map(aff => (
                <tr key={aff.id}
                  className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">

                  {/* Creator */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                        {aff.creator_avatar ? (
                          <Image src={aff.creator_avatar} alt={aff.creator_name} fill className="object-cover" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm font-bold text-neutral-500">
                            {aff.creator_name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {aff.creator_name}
                        </p>
                        <p className="truncate text-xs text-neutral-400">@{aff.creator_username}</p>
                      </div>
                      <Link href={`/creators/${aff.creator_username}`} target="_blank"
                        className="opacity-0 group-hover:opacity-100 transition">
                        <ExternalLink className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600" />
                      </Link>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3.5">
                    <span className={cn(
                      'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                      STATUS_STYLES[aff.status]
                    )}>
                      {aff.status}
                    </span>
                  </td>

                  {/* Commission */}
                  <td className="px-4 py-3.5">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {formatPercentage(aff.commission_rate)}
                    </span>
                  </td>

                  {/* Clicks */}
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      {formatCompactNumber(aff.total_clicks)}
                    </p>
                  </td>

                  {/* Conversions */}
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      {formatCompactNumber(aff.total_conversions)}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {formatPercentage(aff.conversion_rate)} rate
                    </p>
                  </td>

                  {/* Earned */}
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {formatPrice(aff.total_earned, aff.currency)}
                    </p>
                    <p className="text-xs text-neutral-400">
                      Since {formatRelativeTime(aff.joined_at)}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3.5">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"
                          className="h-7 w-7 opacity-0 group-hover:opacity-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem asChild>
                          <Link href={`/seller/affiliates/${aff.creator_id}`}>
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onPause?.(aff.id)}>
                          {aff.status === 'paused' ? '▶ Resume' : '⏸ Pause'}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onRemove?.(aff.id)}
                          className="text-red-600 focus:text-red-600">
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}