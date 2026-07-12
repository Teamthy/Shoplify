'use client'

import { useParams } from 'next/navigation'
import { useQuery }  from '@tanstack/react-query'
import { ProductForm } from '@/components/features/seller/products/product-form'
import { sellerApi }   from '@/lib/api/seller'

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['seller', 'product', id],
    queryFn:  () => sellerApi.getProduct(id),
    enabled:  !!id,
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    )
  }

  return <ProductForm product={data?.data} mode="edit" />
}