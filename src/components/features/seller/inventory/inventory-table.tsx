'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ArrowUpDown, ChevronUp, ChevronDown, AlertTriangle, Package } from 'lucide-react'
import { Input }    from '@/components/ui/input'
import { Button }   from '@/components/ui/button'
import { cn }       from '@/lib/utils/cn'
import { formatCompactNumber } from '@/lib/utils/format'
import { StockAdjustment } from './stock-adjustment'

export interface InventoryItem {
  id:              string
  product_id:      string
  product_title:   string
  product_image?:  string
  sku:             string
  variant_title:   string
  stock:           number
  reserved_stock:  number
  available_stock: number
  low_stock_threshold: number
  price:           number
  currency:        string
}

interface InventoryTableProps {
  items?:     InventoryItem[]
  isLoading?: boolean
  onAdjust?:  (variantId: string, qty: number, reason: string) => void
}

type SortField = 'product_title' | 'sku' | 'stock' | 'available_stock' | 'reserved_stock'
type SortDir   = 'asc' | 'desc'

function StockBadge({ stock, threshold }: { stock: number; threshold: number }) {
  if (stock === 0) return (
    <span className="flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:bg-red-950 dark:text-red-400">
      <AlertTriangle className="h-3 w-3" /> Out of stock
    </span>
  )
  if (stock <= threshold) return (
    <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-600 dark:bg-orange-950 dark:text-orange-400">
      <AlertTriangle className="h-3 w-3" /> Low stock
    </span>
  )
  return (
    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
      In stock
    </span>
  )
}

function SortBtn({ label, field, current, dir, onSort }: {
  label: string; field: SortField; current: SortField; dir: SortDir
  onSort: (f: SortField) => void
}) {
  const active = current === field
  return (
    <button onClick={() => onSort(field)}
      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200">
      {label}
      {active
        ? dir === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
        : <ArrowUpDown className="h-3 w-3 opacity-40" />}
    </button>
  )
}

function SkeletonRow() {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-800">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3.5 w-full max-w-[100px] animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </td>
      ))}
    </tr>
  )
}

export function InventoryTable({ items = [], isLoading, onAdjust }: InventoryTableProps) {
  const [search,    setSearch]    = useState('')
  const [sortField, setSortField] = useState<SortField>('product_title')
  const [sortDir,   setSortDir]   = useState<SortDir>('asc')
  const [adjusting, setAdjusting] = useState<string | null>(null)
  const [filter,    setFilter]    = useState<'all' | 'low' | 'out'>('all')

  const handleSort = (f: SortField) => {
    if (sortField === f) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(f); setSortDir('asc') }
  }

  const filtered = items
    .filter(item => {
      const matchSearch = [item.product_title, item.sku, item.variant_title]
        .join(' ').toLowerCase().includes(search.toLowerCase())
      const matchFilter =
        filter === 'all' ? true
        : filter === 'out' ? item.available_stock === 0
        : item.available_stock > 0 && item.available_stock <= item.low_stock_threshold
      return matchSearch && matchFilter
    })
    .sort((a, b) => {
      let av: any = a[sortField]
      let bv: any = b[sortField]
      if (typeof av === 'string') av = av.toLowerCase()
      if (typeof bv === 'string') bv = bv.toLowerCase()
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ?  1 : -1
      return 0
    })

  const lowCount = items.filter(i => i.available_stock > 0 && i.available_stock <= i.low_stock_threshold).length
  const outCount = items.filter(i => i.available_stock === 0).length

  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <Input
            placeholder="Search by product, SKU or variant..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 pl-9 text-sm"
          />
        </div>

        <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
          {[
            { id: 'all', label: `All (${items.length})`  },
            { id: 'low', label: `Low (${lowCount})`,  warn: lowCount > 0 },
            { id: 'out', label: `Out (${outCount})`,  warn: outCount > 0 },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id as any)}
              className={cn(
                'rounded-md px-3 py-1 text-xs font-medium transition-all',
                filter === f.id
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : f.warn ? 'text-orange-500 hover:text-orange-700' : 'text-neutral-500 hover:text-neutral-700'
              )}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              <th className="px-4 py-3 text-left">
                <SortBtn label="Product" field="product_title" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortBtn label="SKU" field="sku" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortBtn label="On Hand" field="stock" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortBtn label="Reserved" field="reserved_stock" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortBtn label="Available" field="available_stock" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Status</span>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Adjust</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center">
                  <Package className="mx-auto mb-3 h-10 w-10 text-neutral-300" />
                  <p className="text-sm text-neutral-500">
                    {search ? `No results for "${search}"` : 'No inventory items'}
                  </p>
                </td>
              </tr>
            ) : (
              filtered.map(item => (
                <tr key={item.id}
                  className="group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">

                  {/* Product */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 dark:border-neutral-800">
                        {item.product_image
                          ? <Image src={item.product_image} alt={item.product_title} fill className="object-cover" />
                          : <div className="flex h-full w-full items-center justify-center text-base">📦</div>
                        }
                      </div>
                      <div className="min-w-0">
                        <Link href={`/seller/products/${item.product_id}`}
                          className="block truncate text-sm font-medium text-neutral-900 hover:text-brand-600 dark:text-neutral-100">
                          {item.product_title}
                        </Link>
                        {item.variant_title && (
                          <p className="truncate text-xs text-neutral-400">{item.variant_title}</p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* SKU */}
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-neutral-500">{item.sku || '—'}</span>
                  </td>

                  {/* On hand */}
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {formatCompactNumber(item.stock)}
                    </span>
                  </td>

                  {/* Reserved */}
                  <td className="px-4 py-3">
                    <span className="text-sm text-neutral-500">
                      {formatCompactNumber(item.reserved_stock)}
                    </span>
                  </td>

                  {/* Available */}
                  <td className="px-4 py-3">
                    <span className={cn(
                      'text-sm font-semibold',
                      item.available_stock === 0 ? 'text-red-500'
                        : item.available_stock <= item.low_stock_threshold ? 'text-orange-500'
                        : 'text-emerald-600 dark:text-emerald-400'
                    )}>
                      {formatCompactNumber(item.available_stock)}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <StockBadge stock={item.available_stock} threshold={item.low_stock_threshold} />
                  </td>

                  {/* Adjust */}
                  <td className="px-4 py-3">
                    <Button
                      variant="outline" size="sm"
                      className="h-7 text-xs opacity-0 transition group-hover:opacity-100"
                      onClick={() => setAdjusting(adjusting === item.id ? null : item.id)}
                    >
                      Adjust
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Inline adjustment panel */}
      {adjusting && (
        <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
          <StockAdjustment
            variantId={adjusting}
            currentStock={items.find(i => i.id === adjusting)?.stock ?? 0}
            onSubmit={(qty, reason) => {
              onAdjust?.(adjusting, qty, reason)
              setAdjusting(null)
            }}
            onCancel={() => setAdjusting(null)}
          />
        </div>
      )}

      {/* Footer */}
      {!isLoading && filtered.length > 0 && (
        <div className="border-t border-neutral-100 px-4 py-3 dark:border-neutral-800">
          <p className="text-xs text-neutral-500">
            {filtered.length} of {items.length} variants
            {lowCount > 0 && <span className="ml-3 text-orange-500">⚠ {lowCount} low stock</span>}
            {outCount > 0 && <span className="ml-3 text-red-500">⚠ {outCount} out of stock</span>}
          </p>
        </div>
      )}
    </div>
  )
}