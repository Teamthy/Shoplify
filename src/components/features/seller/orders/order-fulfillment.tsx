'use client'

import { useState } from 'react'
import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Truck, Package, CheckCircle, Loader2 } from 'lucide-react'
import { Button }   from '@/components/ui/button'
import { Input }    from '@/components/ui/input'
import { Label }    from '@/components/ui/label'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'
import type { Order } from '@/types/order'

const schema = z.object({
  carrier:          z.string().min(1, 'Carrier is required'),
  tracking_number:  z.string().min(1, 'Tracking number is required'),
  tracking_url:     z.string().url('Must be a valid URL').optional().or(z.literal('')),
  notify_customer:  z.boolean().default(true),
})

type FormValues = z.infer<typeof schema>

const CARRIERS = [
  'DHL', 'FedEx', 'UPS', 'USPS', 'Royal Mail',
  'Australia Post', 'Canada Post', 'Other',
]

const FULFILLMENT_STEPS = [
  { id: 'confirm',  label: 'Confirm Order',    icon: CheckCircle },
  { id: 'pack',     label: 'Pack Items',        icon: Package     },
  { id: 'ship',     label: 'Mark as Shipped',   icon: Truck       },
]

interface OrderFulfillmentProps {
  order: Order
  onSuccess?: () => void
}

export function OrderFulfillment({ order, onSuccess }: OrderFulfillmentProps) {
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [step, setStep] = useState<'confirm' | 'pack' | 'ship'>(() => {
    if (['packed', 'ready_to_ship'].includes(order.status)) return 'ship'
    if (['confirmed', 'processing'].includes(order.status)) return 'pack'
    return 'confirm'
  })

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      carrier:         '',
      tracking_number: '',
      tracking_url:    '',
      notify_customer: true,
    },
  })

  const confirmMutation = useMutation({
    mutationFn: () => sellerApi.confirmOrder(order.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'order', order.id] })
      toast({ title: 'Order confirmed' })
      setStep('pack')
    },
  })

  const packMutation = useMutation({
    mutationFn: () => sellerApi.packOrder(order.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'order', order.id] })
      toast({ title: 'Order marked as packed' })
      setStep('ship')
    },
  })

  const shipMutation = useMutation({
    mutationFn: (data: FormValues) => sellerApi.shipOrder(order.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'order', order.id] })
      toast({ title: '📦 Order shipped successfully' })
      onSuccess?.()
    },
    onError: () => {
      toast({ title: 'Failed to mark as shipped', variant: 'destructive' })
    },
  })

  const currentStepIndex = FULFILLMENT_STEPS.findIndex(s => s.id === step)

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Order Fulfillment
      </h3>

      {/* Steps */}
      <div className="mb-6 flex items-center gap-2">
        {FULFILLMENT_STEPS.map((s, i) => {
          const Icon     = s.icon
          const isDone   = i < currentStepIndex
          const isCurrent = i === currentStepIndex
          return (
            <div key={s.id} className="flex flex-1 items-center gap-2">
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all
                ${isDone    ? 'bg-emerald-500 text-white'
                : isCurrent ? 'bg-brand-500 text-white'
                : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-800'}`}
              >
                {isDone ? <CheckCircle className="h-4 w-4" /> : <Icon className="h-3.5 w-3.5" />}
              </div>
              <span className={`hidden text-xs font-medium sm:block
                ${isDone || isCurrent ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400'}`}>
                {s.label}
              </span>
              {i < FULFILLMENT_STEPS.length - 1 && (
                <div className={`flex-1 h-px ${isDone ? 'bg-emerald-300' : 'bg-neutral-200 dark:bg-neutral-700'}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Step: Confirm */}
      {step === 'confirm' && (
        <div className="space-y-4">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Confirm this order to begin fulfillment. The customer will be notified.
          </p>
          <Button
            onClick={() => confirmMutation.mutate()}
            disabled={confirmMutation.isPending}
            className="gap-2"
          >
            {confirmMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Confirm Order
          </Button>
        </div>
      )}

      {/* Step: Pack */}
      {step === 'pack' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800">
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Items to pack:
            </p>
            <ul className="mt-2 space-y-1.5">
              {order.items?.map(item => (
                <li key={item.id} className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {item.product_snapshot?.title}
                  </span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    × {item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Button
            onClick={() => packMutation.mutate()}
            disabled={packMutation.isPending}
            className="gap-2"
          >
            {packMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Mark as Packed
          </Button>
        </div>
      )}

      {/* Step: Ship */}
      {step === 'ship' && (
        <form onSubmit={handleSubmit(v => shipMutation.mutate(v))} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Carrier *</Label>
              <Select onValueChange={v => setValue('carrier', v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select carrier" />
                </SelectTrigger>
                <SelectContent>
                  {CARRIERS.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.carrier && <p className="text-xs text-red-500">{errors.carrier.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label>Tracking Number *</Label>
              <Input
                {...register('tracking_number')}
                placeholder="e.g. 1Z999AA10123456784"
                className={errors.tracking_number ? 'border-red-400' : ''}
              />
              {errors.tracking_number && <p className="text-xs text-red-500">{errors.tracking_number.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tracking URL <span className="text-neutral-400">(optional)</span></Label>
            <Input
              {...register('tracking_url')}
              placeholder="https://track.carrier.com/..."
            />
          </div>

          <Button
            type="submit"
            disabled={shipMutation.isPending}
            className="gap-2"
          >
            {shipMutation.isPending
              ? <Loader2 className="h-4 w-4 animate-spin" />
              : <Truck className="h-4 w-4" />
            }
            Mark as Shipped
          </Button>
        </form>
      )}
    </div>
  )
}