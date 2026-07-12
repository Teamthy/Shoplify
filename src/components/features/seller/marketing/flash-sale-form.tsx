'use client'

import { useState }    from 'react'
import { useForm }     from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z }           from 'zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter }   from 'next/navigation'
import { Loader2, Save, Plus, Trash2, Zap } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { Input }     from '@/components/ui/input'
import { Label }     from '@/components/ui/label'
import { sellerApi } from '@/lib/api/seller'
import { useToast }  from '@/lib/hooks/use-toast'
import { formatPrice } from '@/lib/utils/format'

const schema = z.object({
  title:     z.string().min(3).max(255),
  starts_at: z.string().min(1, 'Required'),
  ends_at:   z.string().min(1, 'Required'),
})

type FormValues = z.infer<typeof schema>

interface SaleItem {
  product_id:     string
  variant_id?:    string
  product_title:  string
  original_price: number
  sale_price:     number
  stock_limit:    number
  currency:       string
}

export function FlashSaleForm() {
  const router      = useRouter()
  const queryClient = useQueryClient()
  const { toast }   = useToast()
  const [items, setItems] = useState<SaleItem[]>([])

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const { data: products } = useQuery({
    queryKey: ['seller', 'products', 'simple'],
    queryFn:  () => sellerApi.getProducts(),
    staleTime: 5 * 60 * 1000,
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      sellerApi.createFlashSale({ ...values, items }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['seller', 'flash-sales'] })
      toast({ title: '⚡ Flash sale created!' })
      router.push('/seller/marketing/flash-sales')
    },
    onError: () => toast({ title: 'Failed to create flash sale', variant: 'destructive' }),
  })

  const addItem = (productId: string) => {
    const product = products?.data?.find((p: any) => p.id === productId)
    if (!product || items.find(i => i.product_id === productId)) return
    setItems(prev => [...prev, {
      product_id:     product.id,
      product_title:  product.title,
      original_price: product.price,
      sale_price:     Math.round(product.price * 0.8 * 100) / 100,
      stock_limit:    10,
      currency:       product.currency ?? 'USD',
    }])
  }

  const updateItem = (productId: string, field: keyof SaleItem, value: any) => {
    setItems(prev => prev.map(i => i.product_id === productId ? { ...i, [field]: value } : i))
  }

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(i => i.product_id !== productId))
  }

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Create Flash Sale</h1>
          <p className="mt-0.5 text-sm text-neutral-500">Time-limited deals with stock limits</p>
        </div>
        <Button type="submit" size="sm"
          disabled={mutation.isPending || items.length === 0} className="gap-1.5">
          {mutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5" />}
          Launch Flash Sale
        </Button>
      </div>

      {/* Details */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Sale Details</h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Title *</Label>
            <Input {...register('title')} placeholder="e.g. 24-Hour Flash Sale" />
            {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Starts At *</Label>
              <Input {...register('starts_at')} type="datetime-local" />
              {errors.starts_at && <p className="text-xs text-red-500">{errors.starts_at.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Ends At *</Label>
              <Input {...register('ends_at')} type="datetime-local" />
              {errors.ends_at && <p className="text-xs text-red-500">{errors.ends_at.message}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Sale Products ({items.length})
          </h3>
          <select
            className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-800"
            onChange={e => { if (e.target.value) addItem(e.target.value); e.target.value = '' }}
          >
            <option value="">+ Add product</option>
            {products?.data?.filter((p: any) =>
              !items.find(i => i.product_id === p.id)
            ).map((p: any) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>

        {items.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-neutral-200 py-10 text-center dark:border-neutral-700">
            <Zap className="mx-auto mb-2 h-8 w-8 text-neutral-300" />
            <p className="text-sm text-neutral-500">Add products to your flash sale</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Header */}
            <div className="grid grid-cols-12 gap-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              <div className="col-span-4">Product</div>
              <div className="col-span-2">Original</div>
              <div className="col-span-2">Sale Price</div>
              <div className="col-span-2">Discount</div>
              <div className="col-span-1">Limit</div>
              <div className="col-span-1" />
            </div>

            {items.map(item => {
              const discount = Math.round(((item.original_price - item.sale_price) / item.original_price) * 100)
              return (
                <div key={item.product_id} className="grid grid-cols-12 items-center gap-3 rounded-lg border border-neutral-100 p-3 dark:border-neutral-800">
                  <div className="col-span-4">
                    <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {item.product_title}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-neutral-500 line-through">
                      {formatPrice(item.original_price, item.currency)}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-neutral-400">$</span>
                      <Input
                        type="number" step="0.01" min="0"
                        value={item.sale_price}
                        onChange={e => updateItem(item.product_id, 'sale_price', parseFloat(e.target.value))}
                        className="h-8 pl-5 text-sm"
                      />
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                      {discount}% off
                    </span>
                  </div>
                  <div className="col-span-1">
                    <Input
                      type="number" min="1"
                      value={item.stock_limit}
                      onChange={e => updateItem(item.product_id, 'stock_limit', parseInt(e.target.value))}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <button type="button" onClick={() => removeItem(item.product_id)}
                      className="text-neutral-400 hover:text-red-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </form>
  )
}