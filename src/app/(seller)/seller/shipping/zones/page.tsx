'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Globe, Pencil, Trash2 } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

export default function ShippingZonesPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [isAdding, setIsAdding] = useState(false)
  const [name, setName]         = useState('')
  const [countries, setCountries] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'shipping', 'zones'],
    queryFn:  () => sellerApi.getShippingZones(),
    staleTime: 5 * 60 * 1000,
  })

  const createMutation = useMutation({
    mutationFn: () => sellerApi.createShippingZone({
      name,
      countries: countries.split(',').map(c => c.trim().toUpperCase()).filter(Boolean),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'shipping', 'zones'] })
      toast({ title: '✅ Shipping zone created' })
      setIsAdding(false)
      setName('')
      setCountries('')
    },
    onError: () => toast({ title: 'Failed to create zone', variant: 'destructive' }),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => sellerApi.deleteShippingZone(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'shipping', 'zones'] })
      toast({ title: 'Zone deleted' })
    },
  })

  const zones = data?.data ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Shipping Zones</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Define geographic delivery regions</p>
        </div>
        <Button size="sm" onClick={() => setIsAdding(true)} className="gap-1.5">
          <Plus className="h-3.5 w-3.5" /> Add Zone
        </Button>
      </div>

      {/* Add form */}
      {isAdding && (
        <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">New Zone</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Zone Name *</Label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. North America" />
            </div>
            <div className="space-y-1.5">
              <Label>Countries (comma-separated codes) *</Label>
              <Input value={countries} onChange={e => setCountries(e.target.value)} placeholder="US, CA, MX" />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button size="sm" onClick={() => createMutation.mutate()} disabled={!name || !countries || createMutation.isPending}>
              Create Zone
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </div>
      )}

      {/* Zones list */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="h-9 w-9 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
              </div>
            ))
          ) : zones.length === 0 ? (
            <div className="py-12 text-center">
              <Globe className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
              <p className="text-sm text-neutral-500">No shipping zones configured</p>
            </div>
          ) : (
            zones.map((zone: any) => (
              <div key={zone.id} className="group flex items-center gap-4 px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                  <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{zone.name}</p>
                  <p className="text-xs text-neutral-400">
                    {zone.countries?.join(', ')} · {zone.rates_count ?? 0} rate{(zone.rates_count ?? 0) !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 opacity-0 transition group-hover:opacity-100">
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500 hover:text-red-600"
                    onClick={() => deleteMutation.mutate(zone.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}