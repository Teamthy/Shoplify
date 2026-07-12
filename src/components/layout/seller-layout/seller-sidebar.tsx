'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, ChevronRight, ExternalLink, Store } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { sellerNavSections, type NavItem } from './seller-nav-items'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SellerSidebarProps {
  isCollapsed: boolean
  storeName?: string
  storeLogo?: string
  storeSlug?: string
}

// ─── Nav Item Component ───────────────────────────────────────────────────────

function SidebarNavItem({
  item,
  isCollapsed,
  depth = 0,
}: {
  item: NavItem
  isCollapsed: boolean
  depth?: number
}) {
  const pathname  = usePathname()
  const [open, setOpen]   = useState(() => {
    if (!item.children) return false
    return item.children.some((c) => pathname === c.href || pathname.startsWith(c.href + '/'))
  })

  const isActive =
    pathname === item.href ||
    (item.href !== '/seller' && pathname.startsWith(item.href + '/'))

  const isChildActive = item.children?.some(
    (c) => pathname === c.href || pathname.startsWith(c.href + '/')
  )

  const hasChildren = !!item.children?.length
  const Icon = item.icon

  if (hasChildren && !isCollapsed) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
            isChildActive
              ? 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400'
              : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100'
          )}
        >
          <Icon
            className={cn(
              'h-4 w-4 shrink-0 transition-colors',
              isChildActive ? 'text-brand-600 dark:text-brand-400' : 'text-neutral-400 group-hover:text-neutral-600'
            )}
          />
          <span className="flex-1 truncate text-left">{item.label}</span>
          {open ? (
            <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
          )}
        </button>

        {open && (
          <div className="ml-3 mt-0.5 border-l border-neutral-200 pl-3 dark:border-neutral-700">
            {item.children!.map((child) => (
              <SidebarNavItem key={child.href} item={child} isCollapsed={false} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <Link
      href={item.href}
      title={isCollapsed ? item.label : undefined}
      className={cn(
        'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
        isCollapsed && 'justify-center px-2',
        isActive
          ? 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400'
          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100'
      )}
    >
      <Icon
        className={cn(
          'h-4 w-4 shrink-0 transition-colors',
          isActive
            ? 'text-brand-600 dark:text-brand-400'
            : 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
        )}
      />
      {!isCollapsed && (
        <span className="flex-1 truncate">{item.label}</span>
      )}
      {!isCollapsed && item.badge && (
        <span className="ml-auto rounded-full bg-brand-100 px-1.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-300">
          {item.badge}
        </span>
      )}
    </Link>
  )
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export function SellerSidebar({
  isCollapsed,
  storeName = 'My Store',
  storeLogo,
  storeSlug,
}: SellerSidebarProps) {
  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-neutral-200 bg-white transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-950',
        isCollapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* ── Store Header ──────────────────────────────────────── */}
      <div
        className={cn(
          'flex h-16 items-center border-b border-neutral-200 dark:border-neutral-800',
          isCollapsed ? 'justify-center px-2' : 'gap-3 px-4'
        )}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500">
          {storeLogo ? (
            <Image src={storeLogo} alt={storeName} width={32} height={32} className="rounded-lg object-cover" />
          ) : (
            <Store className="h-4 w-4 text-white" />
          )}
        </div>

        {!isCollapsed && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {storeName}
            </p>
            <p className="truncate text-xs text-neutral-500">Seller Center</p>
          </div>
        )}

        {!isCollapsed && storeSlug && (
          <Link
            href={`/stores/${storeSlug}`}
            target="_blank"
            className="shrink-0 rounded p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
            title="View store"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* ── Navigation ────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-6">
          {sellerNavSections.map((section, si) => (
            <div key={si}>
              {section.title && !isCollapsed && (
                <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
                  {section.title}
                </p>
              )}
              {section.title && isCollapsed && (
                <div className="mb-1.5 border-t border-neutral-100 dark:border-neutral-800" />
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <SidebarNavItem
                    key={item.href}
                    item={item}
                    isCollapsed={isCollapsed}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* ── Footer ────────────────────────────────────────────── */}
      {!isCollapsed && (
        <div className="border-t border-neutral-200 px-4 py-3 dark:border-neutral-800">
          <p className="text-[10px] text-neutral-400">
            Teamart Seller Center
          </p>
        </div>
      )}
    </aside>
  )
}
