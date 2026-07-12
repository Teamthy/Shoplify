'use client'

import { useState } from 'react'
import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }        from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Send, Loader2, UserPlus } from 'lucide-react'
import { Button }  from '@/components/ui/button'
import { Input }   from '@/components/ui/input'
import { Label }   from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

const schema = z.object({
  creator_username: z.string().min(2, 'Username required'),
  commission_rate:  z.coerce.number().min(1).max(50),
  message:          z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface InviteCreatorProps {
  onSuccess?: () => void
}

export function InviteCreator({ onSuccess }: InviteCreatorProps) {
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [isOpen, setIsOpen] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { commission_rate: 10 },
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) => sellerApi.inviteAffiliate(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'affiliates'] })
      toast({ title: '📨 Invitation sent to creator' })
      reset()
      setIsOpen(false)
      onSuccess?.()
    },
    onError: () => toast({ title: 'Failed to send invitation', variant: 'destructive' }),
  })

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)} size="sm" className="gap-1.5">
        <UserPlus className="h-3.5 w-3.5" /> Invite Creator
      </Button>
    )
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Invite Creator
        </h3>
        <button onClick={() => setIsOpen(false)}
          className="text-xs text-neutral-400 hover:text-neutral-600">
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-4">
        <div className="space-y-1.5">
          <Label>Creator Username *</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">@</span>
            <Input
              {...register('creator_username')}
              placeholder="creatorhandle"
              className="pl-7"
            />
          </div>
          {errors.creator_username && (
            <p className="text-xs text-red-500">{errors.creator_username.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>Commission Rate (%) *</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">%</span>
            <Input
              {...register('commission_rate')}
              type="number" min="1" max="50" step="0.5"
              className="pl-7 max-w-xs"
            />
          </div>
          {errors.commission_rate && (
            <p className="text-xs text-red-500">{errors.commission_rate.message}</p>
          )}
          <p className="text-xs text-neutral-400">
            Creator earns this % of each sale they drive
          </p>
        </div>

        <div className="space-y-1.5">
          <Label>Personal Message <span className="text-neutral-400">(optional)</span></Label>
          <Textarea
            {...register('message')}
            rows={3}
            placeholder="Hi! We'd love to partner with you on..."
          />
        </div>

        <div className="flex items-center gap-2">
          <Button type="submit" size="sm" disabled={mutation.isPending} className="gap-1.5">
            {mutation.isPending
              ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
              : <Send className="h-3.5 w-3.5" />
            }
            Send Invitation
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}