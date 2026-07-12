'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Save, Eye, Loader2, ChevronDown } from 'lucide-react'
import { Button }   from '@/components/ui/button'
import { Input }    from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label }    from '@/components/ui/label'
import { Switch }   from '@/components/ui/switch'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { cn }        from '@/lib/utils/cn'
import { sellerApi } from '@/lib/api/seller'
import type { Product } from '@/types/product'

// ─── Schema ────────────────────────────────────────────────────

const schema = z.object({
  title:             z.string().min(3, 'Title must be at least 3 characters').max(500),
  description:       z.string().min(10, 'Description must be at least 10 characters'),
  short_description: z.string().max(500).optional(),
  category_id:       z.string().min(1, 'Category is required'),
  status:            z.enum(['draft', 'active', 'archived']),
  price:             z.coerce.number().min(0.01, 'Price must be greater than 0'),
  compare_at_price:  z.coerce.number().optional(),
  cost_price:        z.coerce.number().optional(),
  sku:               z.string().optional(),
  barcode:           z.string().optional(),
  track_inventory:   z.boolean().default(true),
  allow_backorder:   z.boolean().default(false),
  weight:            z.coerce.number().optional(),
  requires_shipping: z.boolean().default(true),
  affiliate_enabled: z.boolean().default(false),
  commission_rate:   z.coerce.number().min(0).max(50).optional(),
  tags:              z.string().optional(),
  meta_title:        z.string().max(255).optional(),
  meta_description:  z.string().max(500).optional(),
})

type FormValues = z.infer<typeof schema>

// ─── Section wrapper ────────────────────────────────────────────

function Section({ title, description, children }: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
        {description && <p className="mt-0.5 text-xs text-neutral-500">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  )
}

// ─── Field wrapper ──────────────────────────────────────────────

function Field({ label, error, required, children, hint }: {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
  hint?: string
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </Label>
      {children}
      {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

// ─── Main form ──────────────────────────────────────────────────

interface ProductFormProps {
  product?: Product
  mode?: 'create' | 'edit'
}

export function ProductForm({ product, mode = 'create' }: ProductFormProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'basic' | 'pricing' | 'inventory' | 'seo' | 'affiliate'>('basic')

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => sellerApi.getCategories(),
    staleTime: 60 * 60 * 1000,
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title:             product?.title             ?? '',
      description:       product?.description       ?? '',
      short_description: product?.short_description ?? '',
      category_id:       product?.category_id       ?? '',
      status:            product?.status            ?? 'draft',
      price:             product?.price             ?? 0,
      compare_at_price:  product?.compare_at_price,
      cost_price:        product?.cost_price,
      sku:               product?.sku               ?? '',
      barcode:           product?.barcode           ?? '',
      track_inventory:   product?.track_inventory   ?? true,
      allow_backorder:   product?.allow_backorder   ?? false,
      weight:            product?.weight,
      requires_shipping: product?.requires_shipping ?? true,
      affiliate_enabled: product?.affiliate_enabled ?? false,
      commission_rate:   product?.commission_rate   ?? 10,
      tags:              product?.tags?.join(', ')  ?? '',
      meta_title:        product?.seo?.title        ?? '',
      meta_description:  product?.seo?.description  ?? '',
    },
  })

  const mutation = useMutation({
    mutationFn: (values: FormValues) => {
      const payload = {
        ...values,
        tags: values.tags?.split(',').map(t => t.trim()).filter(Boolean) ?? [],
      }
      return mode === 'create'
        ? sellerApi.createProduct(payload)
        : sellerApi.updateProduct(product!.id, payload)
    },
    onSuccess: (data) => {
      router.push(`/seller/products/${data.data.id}`)
    },
  })

  const watchAffiliate = watch('affiliate_enabled')
  const watchTracking  = watch('track_inventory')
  const watchShipping  = watch('requires_shipping')

  const TABS = [
    { id: 'basic',     label: 'Basic Info'  },
    { id: 'pricing',   label: 'Pricing'     },
    { id: 'inventory', label: 'Inventory'   },
    { id: 'seo',       label: 'SEO'         },
    { id: 'affiliate', label: 'Affiliate'   },
  ] as const

  return (
    <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-6">

      {/* ── Page header ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            {mode === 'create' ? 'Add Product' : 'Edit Product'}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {mode === 'create' ? 'Fill in the details to list your product' : 'Update your product details'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" className="gap-1.5">
            <Eye className="h-3.5 w-3.5" /> Preview
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={mutation.isPending || !isDirty}
            className="gap-1.5"
          >
            {mutation.isPending
              ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
              : <Save className="h-3.5 w-3.5" />
            }
            {mode === 'create' ? 'Save Product' : 'Update Product'}
          </Button>
        </div>
      </div>

      {/* ── Tabs ────────────────────────────────────────────── */}
      <div className="flex gap-0.5 rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-700 dark:bg-neutral-800/50">
        {TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 rounded-md py-1.5 text-xs font-medium transition-all',
              activeTab === tab.id
                ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-100'
                : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Basic Info ──────────────────────────────────────── */}
      {activeTab === 'basic' && (
        <div className="space-y-4">
          <Section title="Product Details" description="Basic information about your product">
            <Field label="Title" required error={errors.title?.message}>
              <Input {...register('title')} placeholder="e.g. Premium Cotton T-Shirt" className={cn(errors.title && 'border-red-400')} />
            </Field>

            <Field label="Description" required error={errors.description?.message} hint="Describe your product in detail. Supports markdown.">
              <Textarea {...register('description')} placeholder="Describe your product..." rows={6} className={cn(errors.description && 'border-red-400')} />
            </Field>

            <Field label="Short Description" error={errors.short_description?.message} hint="Brief summary shown on product cards (max 500 chars)">
              <Textarea {...register('short_description')} placeholder="Brief product summary..." rows={2} />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Category" required error={errors.category_id?.message}>
                <Select
                  defaultValue={product?.category_id}
                  onValueChange={v => setValue('category_id', v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories?.data?.map((cat: any) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Status" required error={errors.status?.message}>
                <Select
                  defaultValue={product?.status ?? 'draft'}
                  onValueChange={v => setValue('status', v as any)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field label="Tags" hint="Comma-separated tags (e.g. summer, sale, cotton)">
              <Input {...register('tags')} placeholder="summer, sale, cotton" />
            </Field>
          </Section>
        </div>
      )}

      {/* ── Pricing ─────────────────────────────────────────── */}
      {activeTab === 'pricing' && (
        <Section title="Pricing" description="Set your product prices and margins">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Price" required error={errors.price?.message}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
                <Input {...register('price')} type="number" step="0.01" min="0" className="pl-7" placeholder="0.00" />
              </div>
            </Field>

            <Field label="Compare at Price" hint="Original price before discount">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
                <Input {...register('compare_at_price')} type="number" step="0.01" min="0" className="pl-7" placeholder="0.00" />
              </div>
            </Field>

            <Field label="Cost per Item" hint="Your cost (not shown to customers)">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">$</span>
                <Input {...register('cost_price')} type="number" step="0.01" min="0" className="pl-7" placeholder="0.00" />
              </div>
            </Field>
          </div>
        </Section>
      )}

      {/* ── Inventory ────────────────────────────────────────── */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <Section title="Inventory" description="Manage stock and shipping settings">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="SKU" hint="Stock Keeping Unit — unique product identifier">
                <Input {...register('sku')} placeholder="e.g. SHIRT-BLK-L" />
              </Field>
              <Field label="Barcode" hint="UPC, EAN, or ISBN">
                <Input {...register('barcode')} placeholder="e.g. 123456789012" />
              </Field>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Track Inventory</p>
                  <p className="text-xs text-neutral-500">Monitor stock levels for this product</p>
                </div>
                <Switch
                  checked={watchTracking}
                  onCheckedChange={v => setValue('track_inventory', v)}
                />
              </div>

              {watchTracking && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Allow Backorder</p>
                    <p className="text-xs text-neutral-500">Allow purchases when out of stock</p>
                  </div>
                  <Switch
                    checked={watch('allow_backorder')}
                    onCheckedChange={v => setValue('allow_backorder', v)}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Requires Shipping</p>
                  <p className="text-xs text-neutral-500">Disable for digital products</p>
                </div>
                <Switch
                  checked={watchShipping}
                  onCheckedChange={v => setValue('requires_shipping', v)}
                />
              </div>
            </div>

            {watchShipping && (
              <>
                <Separator />
                <Field label="Weight (kg)" hint="Used to calculate shipping rates">
                  <Input {...register('weight')} type="number" step="0.001" min="0" placeholder="0.000" />
                </Field>
              </>
            )}
          </Section>
        </div>
      )}

      {/* ── SEO ─────────────────────────────────────────────── */}
      {activeTab === 'seo' && (
        <Section title="Search Engine Optimization" description="Help customers find your product">
          <Field label="SEO Title" hint="Defaults to product title if empty">
            <Input {...register('meta_title')} placeholder="SEO optimized title..." />
          </Field>
          <Field label="SEO Description" hint="Shown in search results (max 500 chars)">
            <Textarea {...register('meta_description')} placeholder="SEO description..." rows={3} />
          </Field>
        </Section>
      )}

      {/* ── Affiliate ────────────────────────────────────────── */}
      {activeTab === 'affiliate' && (
        <Section title="Affiliate Program" description="Let creators earn commissions promoting this product">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Enable Affiliate</p>
              <p className="text-xs text-neutral-500">Allow creators to earn commissions</p>
            </div>
            <Switch
              checked={watchAffiliate}
              onCheckedChange={v => setValue('affiliate_enabled', v)}
            />
          </div>

          {watchAffiliate && (
            <Field label="Commission Rate (%)" hint="Percentage of sale price paid to creator (1-50%)">
              <Input {...register('commission_rate')} type="number" min="1" max="50" step="0.5" placeholder="10" className="w-32" />
            </Field>
          )}
        </Section>
      )}

      {/* ── Error ────────────────────────────────────────────── */}
      {mutation.isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
          Failed to save product. Please try again.
        </div>
      )}
    </form>
  )
}
