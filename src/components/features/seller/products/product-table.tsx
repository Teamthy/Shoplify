'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  MoreHorizontal, Plus, Search, Filter,
  Eye, Pencil, Trash2, Copy, ArrowUpDown,
  ChevronUp, ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils/cn'
import { formatPrice, formatCompactNumber, formatRelativeTime } from '@/lib/utils/format'
import type { Product } from '@/types/product'

// ─── Status badge ─────────────────────────────────────────────

const STATUS_STYLES = {
  active:   'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  draft:    'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400',
  archived: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  deleted:  'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400',
} as const

// ─── Types ─────────────────────────────────────────────────────

interface ProductTableProps {
  products?: Product[]
  isLoading?: boolean
  onDelete?: (id: string) => void
  onDuplicate?: (id: string) => void
  onStatusChange?: (id: string, status: string) => void
}

type SortField = 'title' | 'price' | 'stock' | 'created_at' | 'purchase_count'
type SortDir   = 'asc' | 'desc'

// ─── Skeleton ──────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800">
          <td className="px-4 py-3"><div className="h-4 w-4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" /></td>
          <td className="px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-3 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
            </div>
          </td>
          {Array.from({ length: 5 }).map((_, j) => (
            <td key={j} className="px-4 py-3">
              <div className="h-3.5 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

// ─── Sort header ───────────────────────────────────────────────

function SortHeader({
  label, field, current, dir, onSort,
}: {
  label: string
  field: SortField
  current: SortField
  dir: SortDir
  onSort: (f: SortField) => void
}) {
  const active = current === field
  return (
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
    >
      {label}
      {active
        ? dir === 'asc'
          ? <ChevronUp className="h-3 w-3" />
          : <ChevronDown className="h-3 w-3" />
        : <ArrowUpDown className="h-3 w-3 opacity-40" />
      }
    </button>
  )
}

// ─── Main component ────────────────────────────────────────────

export function ProductTable({
  products = [],
  isLoading,
  onDelete,
  onDuplicate,
  onStatusChange,
}: ProductTableProps) {
  const [selected,  setSelected]  = useState<Set<string>>(new Set())
  const [search,    setSearch]    = useState('')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir,   setSortDir]   = useState<SortDir>('desc')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    setSelected(prev =>
      prev.size === filtered.length
        ? new Set()
        : new Set(filtered.map(p => p.id))
    )
  }

  const filtered = products
    .filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || p.status === statusFilter
      return matchSearch && matchStatus
    })
    .sort((a, b) => {
      let av: any = a[sortField as keyof Product]
      let bv: any = b[sortField as keyof Product]
      if (typeof av === 'string') av = av.toLowerCase()
      if (typeof bv === 'string') bv = bv.toLowerCase()
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })

  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">

      {/* ── Toolbar ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 pl-9 text-sm"
          />
        </div>

        {/* Status filter */}
        <div className="flex rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
          {['all', 'active', 'draft', 'archived'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'rounded-md px-3 py-1 text-xs font-medium capitalize transition-all',
                statusFilter === s
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
              )}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Bulk actions */}
        {selected.size > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500">{selected.size} selected</span>
            <Button variant="outline" size="sm" className="h-8 text-xs">
              Archive
            </Button>
            <Button variant="destructive" size="sm" className="h-8 text-xs">
              Delete
            </Button>
          </div>
        )}

        <Button asChild size="sm" className="ml-auto h-8 gap-1.5">
          <Link href="/seller/products/new">
            <Plus className="h-3.5 w-3.5" />
            Add Product
          </Link>
        </Button>
      </div>

      {/* ── Table ───────────────────────────────────────────── */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
              <th className="px-4 py-3 text-left">
                <Checkbox
                  checked={selected.size === filtered.length && filtered.length > 0}
                  onCheckedChange={toggleAll}
                />
              </th>
              <th className="px-4 py-3 text-left">
                <SortHeader label="Product" field="title" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Status</span>
              </th>
              <th className="px-4 py-3 text-left">
                <SortHeader label="Price" field="price" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortHeader label="Stock" field="stock" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortHeader label="Sales" field="purchase_count" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3 text-left">
                <SortHeader label="Added" field="created_at" current={sortField} dir={sortDir} onSort={handleSort} />
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <TableSkeleton />
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center">
                  <p className="text-sm text-neutral-500">
                    {search ? `No products matching "${search}"` : 'No products yet'}
                  </p>
                  {!search && (
                    <Button asChild size="sm" className="mt-3">
                      <Link href="/seller/products/new">Add your first product</Link>
                    </Button>
                  )}
                </td>
              </tr>
            ) : (
              filtered.map(product => {
                const primaryImage = product.images?.find(i => i.is_primary) ?? product.images?.[0]
                const totalStock   = product.variants?.reduce((s, v) => s + (v.available_stock ?? 0), 0) ?? 0
                const isLowStock   = totalStock > 0 && totalStock <= 10
                const isOutOfStock = totalStock === 0

                return (
                  <tr
                    key={product.id}
                    className={cn(
                      'group border-b border-neutral-100 transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50',
                      selected.has(product.id) && 'bg-brand-50/50 dark:bg-brand-950/20'
                    )}
                  >
                    {/* Checkbox */}
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selected.has(product.id)}
                        onCheckedChange={() => toggleSelect(product.id)}
                      />
                    </td>

                    {/* Product */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 dark:border-neutral-800">
                          {primaryImage ? (
                            <Image src={primaryImage.url} alt={product.title} fill className="object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-lg">📦</div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link href={`/seller/products/${product.id}`} className="block">
                            <p className="truncate text-sm font-medium text-neutral-900 hover:text-brand-600 dark:text-neutral-100">
                              {product.title}
                            </p>
                          </Link>
                          <p className="truncate text-xs text-neutral-400">
                            {product.variants?.length ?? 0} variant{(product.variants?.length ?? 0) !== 1 ? 's' : ''} · SKU: {product.sku ?? '—'}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-medium capitalize',
                        STATUS_STYLES[product.status] ?? STATUS_STYLES.draft
                      )}>
                        {product.status}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {formatPrice(product.price, product.currency)}
                        </p>
                        {product.compare_at_price && (
                          <p className="text-xs text-neutral-400 line-through">
                            {formatPrice(product.compare_at_price, product.currency)}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Stock */}
                    <td className="px-4 py-3">
                      <span className={cn(
                        'text-sm font-medium',
                        isOutOfStock ? 'text-red-500'
                          : isLowStock  ? 'text-orange-500'
                          : 'text-neutral-700 dark:text-neutral-300'
                      )}>
                        {isOutOfStock ? 'Out of stock' : `${formatCompactNumber(totalStock)} in stock`}
                      </span>
                    </td>

                    {/* Sales */}
                    <td className="px-4 py-3">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">
                        {formatCompactNumber(product.purchase_count ?? 0)}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3">
                      <p className="text-sm text-neutral-500">
                        {formatRelativeTime(product.created_at)}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem asChild>
                            <Link href={`/products/${product.slug}`} target="_blank">
                              <Eye className="mr-2 h-4 w-4" /> View listing
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/seller/products/${product.id}`}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onDuplicate?.(product.id)}>
                            <Copy className="mr-2 h-4 w-4" /> Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete?.(product.id)}
                            className="text-red-600 focus:text-red-600 dark:text-red-400"
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Footer ──────────────────────────────────────────── */}
      {!isLoading && filtered.length > 0 && (
        <div className="border-t border-neutral-100 px-4 py-3 dark:border-neutral-800">
          <p className="text-xs text-neutral-500">
            Showing {filtered.length} of {products.length} products
          </p>
        </div>
      )}
    </div>
  )
}
