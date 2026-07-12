'use client'

import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }        from 'zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Save, Loader2 } from 'lucide-react'
import { Button }   from '@/components/ui/button'
import { Input }    from '@/components/ui/input'
import { Label }    from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

const schema = z.object({
  name:            z.string().min(2).max(255),
  description:     z.string().optional(),
  email:           z.string().email().optional().or(z.literal('')),
  phone:           z.string().optional(),
  return_policy:   z.string().optional(),
  shipping_policy: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export default function StoreSettingsPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'store'],
    queryFn:  () => sellerApi.getStore(),
    staleTime: 10 * 60 * 1000,
  })

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name:            data?.data?.name            ?? '',
      description:     data?.data?.description     ?? '',
      email:           data?.data?.email           ?? '',
      phone:           data?.data?.phone           ?? '',
      return_policy:   data?.data?.return_policy   ?? '',
      shipping_policy: data?.data?.shipping_policy ?? '',
    },
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) => sellerApi.updateStore(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'store'] })
      toast({ title: '✅ Store settings saved' })
    },
    onError: () => toast({ title: 'Failed to save settings', variant: 'destructive' }),
  })

  if (isLoading) return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      ))}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Store Settings</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Update your store profile and policies</p>
        </div>
        <Button type="submit" size="sm" disabled={mutation.isPending || !isDirty} className="gap-1.5">
          {mutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save Changes
        </Button>
      </div>

      {/* Basic info */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Store Information</h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Store Name *</Label>
            <Input {...register('name')} placeholder="Your store name" />
            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea {...register('description')} rows={4} placeholder="Tell customers about your store..." />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Contact Email</Label>
              <Input {...register('email')} type="email" placeholder="store@example.com" />
            </div>
            <div className="space-y-1.5">
              <Label>Phone Number</Label>
              <Input {...register('phone')} placeholder="+1 234 567 8900" />
            </div>
          </div>
        </div>
      </div>

      {/* Policies */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Store Policies</h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Return Policy</Label>
            <Textarea {...register('return_policy')} rows={4} placeholder="Describe your return policy..." />
          </div>
          <div className="space-y-1.5">
            <Label>Shipping Policy</Label>
            <Textarea {...register('shipping_policy')} rows={4} placeholder="Describe your shipping policy..." />
          </div>
        </div>
      </div>
    </form>
  )
}