'use client'

import { useState } from 'react'
import { Plus, Minus, RotateCcw } from 'lucide-react'
import { Button }   from '@/components/ui/button'
import { Input }    from '@/components/ui/input'
import { Label }    from '@/components/ui/label'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils/cn'

const REASONS = [
  'Received new stock',
  'Damaged goods',
  'Returned items',
  'Inventory count correction',
  'Transfer between locations',
  'Promotional giveaway',
  'Other',
]

type AdjustType = 'add' | 'remove' | 'set'

interface StockAdjustmentProps {
  variantId:    string
  currentStock: number
  onSubmit:     (quantity: number, reason: string) => void
  onCancel:     () => void
}

export function StockAdjustment({
  variantId,
  currentStock,
  onSubmit,
  onCancel,
}: StockAdjustmentProps) {
  const [type,     setType]     = useState<AdjustType>('add')
  const [quantity, setQuantity] = useState('')
  const [reason,   setReason]   = useState('')

  const qty = parseInt(quantity) || 0

  const newStock =
    type === 'add'    ? currentStock + qty
    : type === 'remove' ? Math.max(0, currentStock - qty)
    : qty

  const delta =
    type === 'add'    ? +qty
    : type === 'remove' ? -qty
    : qty - currentStock

  const isValid = qty > 0 && reason !== ''

  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/50">
      <h4 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Adjust Stock
      </h4>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* Type selector */}
        <div className="space-y-1.5">
          <Label className="text-xs">Adjustment Type</Label>
          <div className="flex rounded-lg border border-neutral-200 bg-white p-0.5 dark:border-neutral-700 dark:bg-neutral-900">
            {([
              { id: 'add',    label: 'Add',   icon: Plus      },
              { id: 'remove', label: 'Remove', icon: Minus     },
              { id: 'set',    label: 'Set',   icon: RotateCcw },
            ] as const).map(t => {
              const Icon = t.icon
              return (
                <button key={t.id} onClick={() => setType(t.id)}
                  className={cn(
                    'flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-all',
                    type === t.id
                      ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                      : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                  )}>
                  <Icon className="h-3 w-3" />
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Quantity */}
        <div className="space-y-1.5">
          <Label className="text-xs">
            {type === 'set' ? 'New stock level' : 'Quantity'}
          </Label>
          <Input
            type="number"
            min="0"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            placeholder="0"
            className="h-9 text-sm"
          />
          {qty > 0 && (
            <p className="text-xs text-neutral-500">
              {currentStock} →{' '}
              <span className={cn(
                'font-semibold',
                newStock === 0 ? 'text-red-500'
                  : newStock <= 10 ? 'text-orange-500'
                  : 'text-emerald-600'
              )}>
                {newStock}
              </span>
              {delta !== 0 && (
                <span className={delta > 0 ? 'text-emerald-500' : 'text-red-500'}>
                  {' '}({delta > 0 ? '+' : ''}{delta})
                </span>
              )}
            </p>
          )}
        </div>

        {/* Reason */}
        <div className="space-y-1.5">
          <Label className="text-xs">Reason *</Label>
          <Select value={reason} onValueChange={setReason}>
            <SelectTrigger className="h-9 text-sm">
              <SelectValue placeholder="Select reason..." />
            </SelectTrigger>
            <SelectContent>
              {REASONS.map(r => (
                <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Button
          size="sm"
          disabled={!isValid}
          onClick={() => onSubmit(delta, reason)}
          className="gap-1.5"
        >
          Apply Adjustment
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  )
}