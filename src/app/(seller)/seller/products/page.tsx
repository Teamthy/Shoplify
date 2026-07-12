'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ProductTable } from '@/components/features/seller/products/product-table'
import { sellerApi }   from '@/lib/api/seller'
import { useToast }    from '@/lib/hooks/use-toast'

export default function SellerProductsPage() {
  const queryClient = useQueryClient()
  const { toast }   = useToast()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'products'],
    queryFn:  () => sellerApi.getProducts(),
    staleTime: 2 * 60 * 1000,
  })

  const deleteMutation = useMutation({
    mutationFn: sellerApi.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
      toast({ title: 'Product deleted', variant: 'default' })
    },
    onError: () => {
      toast({ title: 'Failed to delete product', variant: 'destructive' })
    },
  })

  const duplicateMutation = useMutation({
    mutationFn: sellerApi.duplicateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'products'] })
      toast({ title: 'Product duplicated' })
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Products</h1>
        <p className="mt-0.5 text-sm text-neutral-500">
          {data?.data?.length ?? 0} products in your catalog
        </p>
      </div>

      <ProductTable
        products={data?.data}
        isLoading={isLoading}
        onDelete={(id) => deleteMutation.mutate(id)}
        onDuplicate={(id) => duplicateMutation.mutate(id)}
      />
    </div>
  )
}
