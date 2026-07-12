import Link from 'next/link'
import { Store, CreditCard, Bell, Users, ArrowRight } from 'lucide-react'

const sections = [
  { label: 'Store',          desc: 'Name, logo, description, policies',     href: '/seller/settings/store',         icon: Store      },
  { label: 'Payments',       desc: 'Bank account and payout settings',       href: '/seller/settings/payments',      icon: CreditCard },
  { label: 'Notifications',  desc: 'Email and push notification preferences',href: '/seller/settings/notifications', icon: Bell       },
  { label: 'Team',           desc: 'Invite and manage team members',         href: '/seller/settings/team',          icon: Users      },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Settings</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Manage your store configuration</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {sections.map(s => {
          const Icon = s.icon
          return (
            <Link key={s.href} href={s.href}
              className="group flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="rounded-lg bg-neutral-100 p-2.5 dark:bg-neutral-800">
                <Icon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">{s.label}</p>
                <p className="text-sm text-neutral-500">{s.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-0.5" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}