'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Download, RefreshCw } from 'lucide-react'
import { Button }          from '@/components/ui/button'
import { InventoryTable }  from '@/components/features/seller/inventory/inventory-table'
import { LowStockAlert }   from '@/components/features/seller/inventory/low-stock-alert'
import { sellerApi }       from '@/lib/api/seller'
import { useToast }        from '@/lib/hooks/use-toast'

export default function SellerInventoryPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ['seller', 'inventory'],
    queryFn:  () => sellerApi.getInventory(),
    staleTime: 2 * 60 * 1000,
  })

  const adjustMutation = useMutation({
    mutationFn: ({ variantId, quantity, reason }: {
      variantId: string; quantity: number; reason: string
    }) => sellerApi.adjustStock(variantId, quantity, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'inventory'] })
      toast({ title: '✅ Stock updated successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to update stock', variant: 'destructive' })
    },
  })

  const items = data?.data ?? []

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Inventory</h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {items.length} variants across all products
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline" size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Alerts */}
      {!isLoading && items.length > 0 && (
        <LowStockAlert items={items} />
      )}

      {/* Table */}
      <InventoryTable
        items={items}
        isLoading={isLoading}
        onAdjust={(variantId, quantity, reason) =>
          adjustMutation.mutate({ variantId, quantity, reason })
        }
      />
    </div>
  )
}