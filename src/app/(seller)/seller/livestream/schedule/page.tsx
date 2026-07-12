'use client'

import { useForm }     from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }           from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter }   from 'next/navigation'
import { Loader2, Calendar } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { Textarea }  from '@/components/ui/textarea'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

const schema = z.object({
  title:        z.string().min(3).max(500),
  description:  z.string().optional(),
  scheduled_at: z.string().min(1, 'Schedule date is required'),
})

type FormValues = z.infer<typeof schema>

export default function ScheduleLivestreamPage() {
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) => sellerApi.scheduleLivestream(values),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'livestreams'] })
      toast({ title: '📅 Livestream scheduled!' })
      router.push('/seller/livestream')
    },
    onError: () => toast({ title: 'Failed to schedule', variant: 'destructive' }),
  })

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Schedule Livestream</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Plan your next live shopping event</p>
        </div>
        <Button type="submit" size="sm" disabled={mutation.isPending} className="gap-1.5">
          {mutation.isPending
            ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
            : <Calendar className="h-3.5 w-3.5" />
          }
          Schedule
        </Button>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Title *</Label>
            <Input {...register('title')} placeholder="e.g. Summer Collection Live Sale" />
            {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea {...register('description')} rows={3}
              placeholder="Tell viewers what to expect..." />
          </div>
          <div className="space-y-1.5">
            <Label>Date & Time *</Label>
            <Input {...register('scheduled_at')} type="datetime-local" className="max-w-xs" />
            {errors.scheduled_at && (
              <p className="text-xs text-red-500">{errors.scheduled_at.message}</p>
            )}
          </div>
        </div>
      </div>
    </form>
  )
}