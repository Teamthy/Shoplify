'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Warehouse, MapPin, Trash2 } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'

export default function WarehousesPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [isAdding, setIsAdding]   = useState(false)
  const [formData, setFormData]   = useState({ name: '', address: '', city: '', country: '' })

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'shipping', 'warehouses'],
    queryFn:  () => sellerApi.getWarehouses(),
    staleTime: 5 * 60 * 1000,
  })

  const createMutation = useMutation({
    mutationFn: () => sellerApi.createWarehouse(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'shipping', 'warehouses'] })
      toast({ title: '✅ Warehouse added' })
      setIsAdding(false)
      setFormData({ name: '', address: '', city: '', country: '' })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => sellerApi.deleteWarehouse(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['seller', 'shipping', 'warehouses'] }),
  })

  const warehouses = data?.data ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Warehouses</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Manage your fulfillment locations</p>
        </div>
        <Button size="sm" onClick={() => setIsAdding(true)} className="gap-1.5">
          <Plus className="h-3.5 w-3.5" /> Add Warehouse
        </Button>
      </div>

      {isAdding && (
        <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">New Warehouse</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { key: 'name',    label: 'Warehouse Name', placeholder: 'e.g. Main Warehouse' },
              { key: 'address', label: 'Address',        placeholder: '123 Main St'         },
              { key: 'city',    label: 'City',           placeholder: 'New York'            },
              { key: 'country', label: 'Country Code',   placeholder: 'US'                  },
            ].map(f => (
              <div key={f.key} className="space-y-1.5">
                <Label>{f.label}</Label>
                <Input
                  value={(formData as any)[f.key]}
                  onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <Button size="sm" onClick={() => createMutation.mutate()}
              disabled={!formData.name || createMutation.isPending}>
              Add Warehouse
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-56 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
              </div>
            ))
          ) : warehouses.length === 0 ? (
            <div className="py-12 text-center">
              <Warehouse className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
              <p className="text-sm text-neutral-500">No warehouses added</p>
            </div>
          ) : (
            warehouses.map((wh: any) => (
              <div key={wh.id} className="group flex items-center gap-4 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
                  <Warehouse className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{wh.name}</p>
                  <p className="flex items-center gap-1 text-xs text-neutral-400">
                    <MapPin className="h-3 w-3" />
                    {wh.address}, {wh.city}, {wh.country}
                  </p>
                </div>
                <Button variant="ghost" size="icon"
                  className="h-7 w-7 text-red-400 opacity-0 group-hover:opacity-100"
                  onClick={() => deleteMutation.mutate(wh.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}