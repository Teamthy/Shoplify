'use client'

import { useForm }     from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }           from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter }   from 'next/navigation'
import { Loader2, Save } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { Textarea }  from '@/components/ui/textarea'
import { Switch }    from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

const schema = z.object({
  title:           z.string().min(3).max(255),
  description:     z.string().optional(),
  requirements:    z.string().optional(),
  commission_rate: z.coerce.number().min(1).max(50),
  bonus_amount:    z.coerce.number().optional(),
  max_creators:    z.coerce.number().int().optional(),
  starts_at:       z.string().min(1, 'Start date is required'),
  ends_at:         z.string().min(1, 'End date is required'),
})

type FormValues = z.infer<typeof schema>

function Field({ label, error, hint, children, required }: {
  label: string; error?: string; hint?: string
  children: React.ReactNode; required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}{required && <span className="ml-0.5 text-red-500">*</span>}</Label>
      {children}
      {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

interface CampaignFormProps {
  campaign?: any
  mode?:     'create' | 'edit'
}

export function CampaignForm({ campaign, mode = 'create' }: CampaignFormProps) {
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title:           campaign?.title           ?? '',
      description:     campaign?.description     ?? '',
      requirements:    campaign?.requirements    ?? '',
      commission_rate: campaign?.commission_rate ?? 10,
      bonus_amount:    campaign?.bonus_amount,
      max_creators:    campaign?.max_creators,
      starts_at:       campaign?.starts_at?.slice(0, 16) ?? '',
      ends_at:         campaign?.ends_at?.slice(0, 16)   ?? '',
    },
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      mode === 'create'
        ? sellerApi.createCampaign(values)
        : sellerApi.updateCampaign(campaign.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'campaigns'] })
      toast({ title: mode === 'create' ? '🎯 Campaign created' : '✅ Campaign updated' })
      router.push('/seller/marketing/campaigns')
    },
    onError: () => toast({ title: 'Failed to save campaign', variant: 'destructive' }),
  })

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            {mode === 'create' ? 'Create Campaign' : 'Edit Campaign'}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            Invite creators to promote your products
          </p>
        </div>
        <Button type="submit" size="sm" disabled={mutation.isPending || !isDirty} className="gap-1.5">
          {mutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          {mode === 'create' ? 'Launch Campaign' : 'Save Changes'}
        </Button>
      </div>

      {/* Basic info */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Campaign Details</h3>
        <div className="space-y-4">
          <Field label="Campaign Title" required error={errors.title?.message}>
            <Input {...register('title')} placeholder="e.g. Summer Collection Launch" />
          </Field>
          <Field label="Description" hint="Tell creators what this campaign is about">
            <Textarea {...register('description')} rows={3} placeholder="Campaign description..." />
          </Field>
          <Field label="Requirements" hint="What creators need to do to participate">
            <Textarea {...register('requirements')} rows={3}
              placeholder="e.g. Minimum 1 post per week, must tag @yourbrand..." />
          </Field>
        </div>
      </div>

      {/* Commission */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Compensation</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Commission Rate (%)" required error={errors.commission_rate?.message}
            hint="% of sale price paid to creator">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">%</span>
              <Input {...register('commission_rate')} type="number" min="1" max="50" step="0.5" className="pl-7" placeholder="10" />
            </div>
          </Field>
          <Field label="Bonus Amount ($)" hint="One-time bonus on joining or hitting targets">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm 

$root = "C:\Users\USER\Desktop\PROJECTS\SHOPLIFY"
function Write-File {
  param([string]$Path, [string]$Content)
  $dir = Split-Path $Path -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [System.IO.File]::WriteAllText($Path, $Content, [System.Text.Encoding]::UTF8)
  Write-Host "✅ $(Split-Path $Path -Leaf)" -ForegroundColor Green
}

Write-File -Path "$root\src\components\features\seller\marketing\campaign-form.tsx" -Content @'
'use client'

import { useForm }     from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }           from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter }   from 'next/navigation'
import { Loader2, Save } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { Textarea }  from '@/components/ui/textarea'
import { Switch }    from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

const schema = z.object({
  title:           z.string().min(3).max(255),
  description:     z.string().optional(),
  requirements:    z.string().optional(),
  commission_rate: z.coerce.number().min(1).max(50),
  bonus_amount:    z.coerce.number().optional(),
  max_creators:    z.coerce.number().int().optional(),
  starts_at:       z.string().min(1, 'Start date is required'),
  ends_at:         z.string().min(1, 'End date is required'),
})

type FormValues = z.infer<typeof schema>

function Field({ label, error, hint, children, required }: {
  label: string; error?: string; hint?: string
  children: React.ReactNode; required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}{required && <span className="ml-0.5 text-red-500">*</span>}</Label>
      {children}
      {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

interface CampaignFormProps {
  campaign?: any
  mode?:     'create' | 'edit'
}

export function CampaignForm({ campaign, mode = 'create' }: CampaignFormProps) {
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title:           campaign?.title           ?? '',
      description:     campaign?.description     ?? '',
      requirements:    campaign?.requirements    ?? '',
      commission_rate: campaign?.commission_rate ?? 10,
      bonus_amount:    campaign?.bonus_amount,
      max_creators:    campaign?.max_creators,
      starts_at:       campaign?.starts_at?.slice(0, 16) ?? '',
      ends_at:         campaign?.ends_at?.slice(0, 16)   ?? '',
    },
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      mode === 'create'
        ? sellerApi.createCampaign(values)
        : sellerApi.updateCampaign(campaign.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'campaigns'] })
      toast({ title: mode === 'create' ? '🎯 Campaign created' : '✅ Campaign updated' })
      router.push('/seller/marketing/campaigns')
    },
    onError: () => toast({ title: 'Failed to save campaign', variant: 'destructive' }),
  })

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            {mode === 'create' ? 'Create Campaign' : 'Edit Campaign'}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            Invite creators to promote your products
          </p>
        </div>
        <Button type="submit" size="sm" disabled={mutation.isPending || !isDirty} className="gap-1.5">
          {mutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          {mode === 'create' ? 'Launch Campaign' : 'Save Changes'}
        </Button>
      </div>

      {/* Basic info */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Campaign Details</h3>
        <div className="space-y-4">
          <Field label="Campaign Title" required error={errors.title?.message}>
            <Input {...register('title')} placeholder="e.g. Summer Collection Launch" />
          </Field>
          <Field label="Description" hint="Tell creators what this campaign is about">
            <Textarea {...register('description')} rows={3} placeholder="Campaign description..." />
          </Field>
          <Field label="Requirements" hint="What creators need to do to participate">
            <Textarea {...register('requirements')} rows={3}
              placeholder="e.g. Minimum 1 post per week, must tag @yourbrand..." />
          </Field>
        </div>
      </div>

      {/* Commission */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Compensation</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Commission Rate (%)" required error={errors.commission_rate?.message}
            hint="% of sale price paid to creator">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">%</span>
              <Input {...register('commission_rate')} type="number" min="1" max="50" step="0.5" className="pl-7" placeholder="10" />
            </div>
          </Field>
          <Field label="Bonus Amount ($)" hint="One-time bonus on joining or hitting targets">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
              <Input {...register('bonus_amount')} type="number" min="0" step="0.01" className="pl-7" placeholder="0.00" />
            </div>
          </Field>
          <Field label="Max Creators" hint="Leave empty for unlimited">
            <Input {...register('max_creators')} type="number" min="1" placeholder="Unlimited" />
          </Field>
        </div>
      </div>

      {/* Schedule */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Schedule</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Start Date" required error={errors.starts_at?.message}>
            <Input {...register('starts_at')} type="datetime-local" />
          </Field>
          <Field label="End Date" required error={errors.ends_at?.message}>
            <Input {...register('ends_at')} type="datetime-local" />
          </Field>
        </div>
      </div>

      {mutation.isError && (
        <p className="text-sm text-red-500">Failed to save campaign. Please try again.</p>
      )}
    </form>
  )
}