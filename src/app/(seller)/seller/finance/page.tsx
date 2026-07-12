'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, FileText, CreditCard, Receipt } from 'lucide-react'
import { RevenueSummary }  from '@/components/features/seller/finance/revenue-summary'
import { SettlementTable } from '@/components/features/seller/finance/settlement-table'
import { sellerApi }       from '@/lib/api/seller'

const subPages = [
  { label: 'Settlements', href: '/seller/finance/settlements', icon: FileText,   desc: 'Platform disbursements'    },
  { label: 'Payouts',     href: '/seller/finance/payouts',     icon: CreditCard, desc: 'Bank transfer history'     },
  { label: 'Invoices',    href: '/seller/finance/invoices',    icon: Receipt,    desc: 'Downloadable invoices'     },
]

export default function FinancePage() {
  const { data: summary,     isLoading: summaryLoading }     = useQuery({
    queryKey: ['seller', 'finance', 'summary'],
    queryFn:  () => sellerApi.getFinanceSummary(),
    staleTime: 5 * 60 * 1000,
  })
  const { data: settlements, isLoading: settlementsLoading } = useQuery({
    queryKey: ['seller', 'finance', 'settlements', 'recent'],
    queryFn:  () => sellerApi.getSettlements({ limit: 5 }),
    staleTime: 5 * 60 * 1000,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Finance</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Revenue, settlements and payouts</p>
      </div>

      <RevenueSummary data={summary?.data} isLoading={summaryLoading} />

      {/* Sub-page nav */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {subPages.map(p => {
          const Icon = p.icon
          return (
            <Link key={p.href} href={p.href}
              className="group flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="rounded-lg bg-neutral-100 p-2.5 dark:bg-neutral-800">
                <Icon className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{p.label}</p>
                <p className="text-xs text-neutral-500">{p.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-0.5" />
            </Link>
          )
        })}
      </div>

      <SettlementTable settlements={settlements?.data} isLoading={settlementsLoading} />
    </div>
  )
}