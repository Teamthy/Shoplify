'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice, formatCompactNumber } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

interface TopProduct {
  id: string
  title: string
  image?: string
  revenue: number
  units_sold: number
  currency: string
  change: number
  stock: number
}

interface TopProductsProps {
  products?: TopProduct[]
  isLoading?: boolean
}

export function TopProducts({ products, isLoading }: TopProductsProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Top Products</h3>
          <p className="text-xs text-neutral-500">By revenue this period</p>
        </div>
        <Button variant="ghost" size="sm" asChild className="text-xs">
          <Link href="/seller/analytics/products">
            View all <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <div className="divide-y divide-neutral-100 px-5 dark:divide-neutral-800">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 py-3.5">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
              <div className="h-4 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
            </div>
          ))
        ) : !products?.length ? (
          <div className="py-10 text-center">
            <p className="text-sm text-neutral-500">No sales data yet</p>
          </div>
        ) : (
          products.map((product, idx) => (
            <div key={product.id} className="group flex items-center gap-3 py-3.5">
              {/* Rank */}
              <span className="w-4 shrink-0 text-xs font-medium text-neutral-400">
                {idx + 1}
              </span>

              {/* Image */}
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-800">
                {product.image ? (
                  <Image src={product.image} alt={product.title} fill className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-neutral-300">
                    <span className="text-lg">📦</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <Link href={`/seller/products/${product.id}`}>
                  <p className="truncate text-sm font-medium text-neutral-900 hover:text-brand-600 dark:text-neutral-100 dark:hover:text-brand-400">
                    {product.title}
                  </p>
                </Link>
                <p className="text-xs text-neutral-500">
                  {formatCompactNumber(product.units_sold)} sold
                  {product.stock <= 10 && (
                    <span className="ml-2 text-orange-500">· {product.stock} left</span>
                  )}
                </p>
              </div>

              {/* Revenue + trend */}
              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {formatPrice(product.revenue, product.currency)}
                </p>
                <div className={cn(
                  'flex items-center justify-end gap-0.5 text-xs font-medium',
                  product.change >= 0 ? 'text-emerald-600' : 'text-red-500'
                )}>
                  {product.change >= 0
                    ? <TrendingUp className="h-3 w-3" />
                    : <TrendingDown className="h-3 w-3" />
                  }
                  {Math.abs(product.change)}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
