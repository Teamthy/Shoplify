'use client'

import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input }  from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils/cn'

const ORDER_STATUSES = [
  { value: 'all',              label: 'All Orders'       },
  { value: 'pending',          label: 'Pending'          },
  { value: 'confirmed',        label: 'Confirmed'        },
  { value: 'processing',       label: 'Processing'       },
  { value: 'packed',           label: 'Packed'           },
  { value: 'ready_to_ship',    label: 'Ready to Ship'    },
  { value: 'shipped',          label: 'Shipped'          },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered',        label: 'Delivered'        },
  { value: 'cancelled',        label: 'Cancelled'        },
  { value: 'return_requested', label: 'Return Requested' },
  { value: 'refunded',         label: 'Refunded'         },
]

const DATE_RANGES = [
  { value: 'today',   label: 'Today'       },
  { value: '7d',      label: 'Last 7 days' },
  { value: '30d',     label: 'Last 30 days'},
  { value: '90d',     label: 'Last 90 days'},
  { value: 'all',     label: 'All time'    },
]

const SORT_OPTIONS = [
  { value: 'created_at_desc', label: 'Newest first'    },
  { value: 'created_at_asc',  label: 'Oldest first'    },
  { value: 'total_desc',      label: 'Highest amount'  },
  { value: 'total_asc',       label: 'Lowest amount'   },
]

export interface OrderFiltersState {
  search:    string
  status:    string
  dateRange: string
  sort:      string
}

interface OrderFiltersProps {
  filters:   OrderFiltersState
  onChange:  (f: Partial<OrderFiltersState>) => void
  onReset:   () => void
  total?:    number
}

export const DEFAULT_FILTERS: OrderFiltersState = {
  search:    '',
  status:    'all',
  dateRange: '30d',
  sort:      'created_at_desc',
}

export function OrderFilters({ filters, onChange, onReset, total }: OrderFiltersProps) {
  const isDirty =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.dateRange !== '30d' ||
    filters.sort !== 'created_at_desc'

  return (
    <div className="space-y-3">
      {/* Status tabs */}
      <div className="flex flex-wrap gap-1.5">
        {['all','pending','confirmed','shipped','delivered','cancelled'].map(s => {
          const opt = ORDER_STATUSES.find(o => o.value === s)!
          return (
            <button
              key={s}
              onClick={() => onChange({ status: s })}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium transition-all',
                filters.status === s
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : 'border border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-400'
              )}
            >
              {opt.label}
            </button>
          )
        })}
      </div>

      {/* Search + selects */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <Input
            placeholder="Search by order # or customer..."
            value={filters.search}
            onChange={e => onChange({ search: e.target.value })}
            className="h-8 pl-9 text-sm"
          />
          {filters.search && (
            <button
              onClick={() => onChange({ search: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <Select value={filters.dateRange} onValueChange={v => onChange({ dateRange: v })}>
          <SelectTrigger className="h-8 w-36 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DATE_RANGES.map(d => (
              <SelectItem key={d.value} value={d.value} className="text-xs">{d.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.sort} onValueChange={v => onChange({ sort: v })}>
          <SelectTrigger className="h-8 w-40 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map(s => (
              <SelectItem key={s.value} value={s.value} className="text-xs">{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {isDirty && (
          <Button variant="ghost" size="sm" onClick={onReset} className="h-8 gap-1.5 text-xs">
            <X className="h-3.5 w-3.5" /> Reset
          </Button>
        )}

        {total !== undefined && (
          <span className="ml-auto text-xs text-neutral-500">
            {total} order{total !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    </div>
  )
}