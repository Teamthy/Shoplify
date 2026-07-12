import Link from 'next/link'
import { Plus, Radio, Tag, BarChart3, Package, Megaphone } from 'lucide-react'

const actions = [
  { label: 'Add Product',    href: '/seller/products/new',           icon: Plus,       color: 'bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-950 dark:text-brand-400' },
  { label: 'Go Live',        href: '/seller/livestream',             icon: Radio,      color: 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950 dark:text-red-400' },
  { label: 'Create Coupon',  href: '/seller/marketing/coupons/new',  icon: Tag,        color: 'bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-950 dark:text-purple-400' },
  { label: 'View Analytics', href: '/seller/analytics',              icon: BarChart3,  color: 'bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-400' },
  { label: 'Check Inventory',href: '/seller/inventory',              icon: Package,    color: 'bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-950 dark:text-orange-400' },
  { label: 'Run Campaign',   href: '/seller/marketing/campaigns/new',icon: Megaphone,  color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-400' },
]

export function QuickActions() {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Link
              key={action.href}
              href={action.href}
              className={`flex flex-col items-center gap-2 rounded-lg p-3 text-center transition-all ${action.color}`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium leading-tight">{action.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
