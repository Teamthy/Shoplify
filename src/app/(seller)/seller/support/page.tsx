import Link from 'next/link'
import { MessageSquare, BookOpen, Phone, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const resources = [
  { label: 'Help Center',     desc: 'Browse articles and guides',     href: '#', icon: BookOpen      },
  { label: 'Support Tickets', desc: 'Get help from our support team', href: '/seller/support/tickets', icon: MessageSquare },
  { label: 'Contact Us',      desc: 'Reach out directly',             href: '#', icon: Phone         },
]

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Support</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Get help with your store</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {resources.map(r => {
          const Icon = r.icon
          return (
            <Link key={r.label} href={r.href}
              className="group rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-4 inline-flex rounded-lg bg-neutral-100 p-2.5 dark:bg-neutral-800">
                <Icon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">{r.label}</h3>
              <p className="mt-1 text-sm text-neutral-500">{r.desc}</p>
              <div className="mt-4 flex items-center text-sm font-medium text-brand-600 dark:text-brand-400">
                Open <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}