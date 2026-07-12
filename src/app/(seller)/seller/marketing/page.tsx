import Link from 'next/link'
import { Tag, Megaphone, Zap, ArrowRight } from 'lucide-react'

const cards = [
  { title: 'Coupons',     description: 'Create discount codes for customers',       href: '/seller/marketing/coupons',     icon: Tag,      color: 'text-purple-600 bg-purple-50 dark:bg-purple-950' },
  { title: 'Campaigns',   description: 'Invite creators to promote your products',  href: '/seller/marketing/campaigns',   icon: Megaphone, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950'     },
  { title: 'Flash Sales', description: 'Time-limited deals with stock limits',      href: '/seller/marketing/flash-sales', icon: Zap,       color: 'text-orange-600 bg-orange-50 dark:bg-orange-950' },
]

export default function MarketingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Marketing</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Drive sales with promotions and creator campaigns</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map(card => {
          const Icon = card.icon
          return (
            <Link key={card.href} href={card.href}
              className="group rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className={`mb-4 inline-flex rounded-lg p-2.5 ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">{card.title}</h3>
              <p className="mt-1 text-sm text-neutral-500">{card.description}</p>
              <div className="mt-4 flex items-center text-sm font-medium text-brand-600 dark:text-brand-400">
                Manage <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}