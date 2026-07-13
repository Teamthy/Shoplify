import Link from 'next/link'
import { Globe, Truck, Warehouse, ArrowRight } from 'lucide-react'

const sections = [
  { label: 'Shipping Zones',   desc: 'Configure geographic delivery regions', href: '/seller/shipping/zones',      icon: Globe     },
  { label: 'Carriers',         desc: 'Manage courier integrations',            href: '/seller/shipping/carriers',   icon: Truck     },
  { label: 'Warehouses',       desc: 'Set up fulfillment locations',           href: '/seller/shipping/warehouses', icon: Warehouse },
]

export default function ShippingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Shipping</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Configure delivery zones, carriers and warehouses</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {sections.map(s => {
          const Icon = s.icon
          return (
            <Link key={s.href} href={s.href}
              className="group rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-4 inline-flex rounded-lg bg-neutral-100 p-2.5 dark:bg-neutral-800">
                <Icon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">{s.label}</h3>
              <p className="mt-1 text-sm text-neutral-500">{s.desc}</p>
              <div className="mt-4 flex items-center text-sm font-medium text-brand-600 dark:text-brand-400">
                Configure <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}