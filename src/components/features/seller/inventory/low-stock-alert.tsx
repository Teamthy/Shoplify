import Link from 'next/link'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { InventoryItem } from './inventory-table'

interface LowStockAlertProps {
  items: InventoryItem[]
}

export function LowStockAlert({ items }: LowStockAlertProps) {
  const lowStock = items.filter(
    i => i.available_stock > 0 && i.available_stock <= i.low_stock_threshold
  )
  const outOfStock = items.filter(i => i.available_stock === 0)

  if (lowStock.length === 0 && outOfStock.length === 0) return null

  return (
    <div className="space-y-3">
      {/* Out of stock */}
      {outOfStock.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950/30">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-red-700 dark:text-red-400">
              {outOfStock.length} variant{outOfStock.length !== 1 ? 's' : ''} out of stock
            </p>
            <p className="mt-0.5 text-xs text-red-600 dark:text-red-500">
              {outOfStock.slice(0, 3).map(i => i.product_title).join(', ')}
              {outOfStock.length > 3 && ` +${outOfStock.length - 3} more`}
            </p>
          </div>
          <Button variant="outline" size="sm" asChild className="shrink-0 border-red-200 text-red-600 hover:bg-red-100">
            <Link href="/seller/inventory?filter=out">
              View <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}

      {/* Low stock */}
      {lowStock.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-800 dark:bg-orange-950/30">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">
              {lowStock.length} variant{lowStock.length !== 1 ? 's' : ''} running low
            </p>
            <p className="mt-0.5 text-xs text-orange-600 dark:text-orange-500">
              {lowStock.slice(0, 3).map(i => `${i.product_title} (${i.available_stock} left)`).join(', ')}
              {lowStock.length > 3 && ` +${lowStock.length - 3} more`}
            </p>
          </div>
          <Button variant="outline" size="sm" asChild className="shrink-0 border-orange-200 text-orange-600 hover:bg-orange-100">
            <Link href="/seller/inventory?filter=low">
              View <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}