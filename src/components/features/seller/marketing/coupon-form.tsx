'use client'

import { useForm }        from 'react-hook-form'
import { zodResolver }    from '@hookform/resolvers/zod'
import { z }              from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter }      from 'next/navigation'
import { Loader2, Save, RefreshCw, Tag } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { Switch }    from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'
import { cn }        from '@/lib/utils/cn'

const schema = z.object({
  code:               z.string().min(3).max(50).toUpperCase(),
  description:        z.string().optional(),
  type:               z.enum(['percentage', 'fixed_amount', 'free_shipping', 'buy_x_get_y']),
  value:              z.coerce.number().min(0.01),
  min_order_amount:   z.coerce.number().optional(),
  max_discount_amount:z.coerce.number().optional(),
  usage_limit:        z.coerce.number().int().optional(),
  usage_per_user:     z.coerce.number().int().default(1),
  is_active:          z.boolean().default(true),
  starts_at:          z.string().optional(),
  expires_at:         z.string().optional(),
})

type FormValues = z.infer<typeof schema>

function Field({ label, error, hint, children, required }: {
  label: string; error?: string; hint?: string
  children: React.ReactNode; required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">
        {label}{required && <span className="ml-0.5 text-red-500">*</span>}
      </Label>
      {children}
      {hint  && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  )
}

interface CouponFormProps {
  coupon?: any
  mode?:   'create' | 'edit'
}

export function CouponForm({ coupon, mode = 'create' }: CouponFormProps) {
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { register, handleSubmit, watch, setValue, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      code:                coupon?.code              ?? '',
      description:         coupon?.description       ?? '',
      type:                coupon?.type              ?? 'percentage',
      value:               coupon?.value             ?? 10,
      min_order_amount:    coupon?.min_order_amount,
      max_discount_amount: coupon?.max_discount_amount,
      usage_limit:         coupon?.usage_limit,
      usage_per_user:      coupon?.usage_per_user    ?? 1,
      is_active:           coupon?.is_active         ?? true,
      starts_at:           coupon?.starts_at?.slice(0, 16) ?? '',
      expires_at:          coupon?.expires_at?.slice(0, 16) ?? '',
    },
  })

  const watchType   = watch('type')
  const watchActive = watch('is_active')

  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      mode === 'create'
        ? sellerApi.createCoupon(values)
        : sellerApi.updateCoupon(coupon.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'coupons'] })
      toast({ title: mode === 'create' ? '🎉 Coupon created' : '✅ Coupon updated' })
      router.push('/seller/marketing/coupons')
    },
    onError: () => toast({ title: 'Failed to save coupon', variant: 'destructive' }),
  })

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    const code   = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    setValue('code', code, { shouldDirty: true })
  }

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            {mode === 'create' ? 'Create Coupon' : 'Edit Coupon'}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {mode === 'create' ? 'Set up a discount code for your customers' : 'Update coupon settings'}
          </p>
        </div>
        <Button type="submit" size="sm" disabled={mutation.isPending || !isDirty} className="gap-1.5">
          {mutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          {mode === 'create' ? 'Create Coupon' : 'Save Changes'}
        </Button>
      </div>

      {/* Code */}
      <Section title="Coupon Code">
        <Field label="Code" required error={errors.code?.message} hint="Customers enter this at checkout. Auto-generates or type your own.">
          <div className="flex gap-2">
            <Input
              {...register('code')}
              placeholder="e.g. SUMMER20"
              className={cn('flex-1 font-mono uppercase', errors.code && 'border-red-400')}
              onChange={e => setValue('code', e.target.value.toUpperCase(), { shouldDirty: true })}
            />
            <Button type="button" variant="outline" size="sm" onClick={generateCode} className="gap-1.5 shrink-0">
              <RefreshCw className="h-3.5 w-3.5" /> Generate
            </Button>
          </div>
        </Field>
        <Field label="Description" hint="Internal note — not shown to customers">
          <Input {...register('description')} placeholder="e.g. Summer sale 20% off" />
        </Field>
      </Section>

      {/* Discount value */}
      <Section title="Discount Value">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Discount Type" required error={errors.type?.message}>
            <Select defaultValue={watchType} onValueChange={v => setValue('type', v as any)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage off (%)</SelectItem>
                <SelectItem value="fixed_amount">Fixed amount ($)</SelectItem>
                <SelectItem value="free_shipping">Free shipping</SelectItem>
                <SelectItem value="buy_x_get_y">Buy X Get Y</SelectItem>
              </SelectContent>
            </Select>
          </Field>

          {watchType !== 'free_shipping' && (
            <Field label={watchType === 'percentage' ? 'Percentage (%)' : 'Amount ($)'} required error={errors.value?.message}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">
                  {watchType === 'percentage' ? '%' : '$'}
                </span>
                <Input {...register('value')} type="number" step="0.01" min="0"
                  max={watchType === 'percentage' ? '100' : undefined}
                  className="pl-7" placeholder={watchType === 'percentage' ? '10' : '5.00'} />
              </div>
            </Field>
          )}
        </div>
      </Section>

      {/* Conditions */}
      <Section title="Conditions">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Min Order Amount" hint="Leave empty for no minimum">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
              <Input {...register('min_order_amount')} type="number" step="0.01" min="0" className="pl-7" placeholder="0.00" />
            </div>
          </Field>
          <Field label="Max Discount Amount" hint="Cap for percentage discounts">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
              <Input {...register('max_discount_amount')} type="number" step="0.01" min="0" className="pl-7" placeholder="0.00" />
            </div>
          </Field>
          <Field label="Uses Per Customer">
            <Input {...register('usage_per_user')} type="number" min="1" placeholder="1" />
          </Field>
        </div>
      </Section>

      {/* Usage & Schedule */}
      <Section title="Usage & Schedule">
        <Field label="Total Usage Limit" hint="Leave empty for unlimited uses">
          <Input {...register('usage_limit')} type="number" min="1" placeholder="Unlimited" className="max-w-xs" />
        </Field>

        <Separator />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Start Date">
            <Input {...register('starts_at')} type="datetime-local" />
          </Field>
          <Field label="Expiry Date">
            <Input {...register('expires_at')} type="datetime-local" />
          </Field>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Active</p>
            <p className="text-xs text-neutral-500">Customers can use this coupon</p>
          </div>
          <Switch checked={watchActive} onCheckedChange={v => setValue('is_active', v)} />
        </div>
      </Section>

      {mutation.isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
          Failed to save coupon. Please try again.
        </div>
      )}
    </form>
  )
}