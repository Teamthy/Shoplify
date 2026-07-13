'use client'

import { useQuery } from '@tanstack/react-query'
import { Truck, CheckCircle, XCircle } from 'lucide-react'
import { Button }    from '@/components/ui/button'
import { sellerApi } from '@/lib/api/seller'

const SUPPORTED_CARRIERS = [
  { id: 'dhl',      name: 'DHL',          logo: '📦', regions: 'Global'       },
  { id: 'fedex',    name: 'FedEx',        logo: '📬', regions: 'Global'       },
  { id: 'ups',      name: 'UPS',          logo: '🚚', regions: 'US & Global'  },
  { id: 'usps',     name: 'USPS',         logo: '📮', regions: 'United States' },
  { id: 'royal',    name: 'Royal Mail',   logo: '👑', regions: 'UK'           },
  { id: 'auspost',  name: 'Australia Post',logo: '🇦🇺',regions: 'Australia'   },
]

export default function CarriersPage() {
  const { data } = useQuery({
    queryKey: ['seller', 'shipping', 'carriers'],
    queryFn:  () => sellerApi.getCarriers(),
    staleTime: 10 * 60 * 1000,
  })

  const activeCarriers = (data?.data ?? []).map((c: any) => c.carrier_id)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Carriers</h1>
        <p className="mt-0.5 text-sm text-neutral-500">Connect shipping carrier integrations</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SUPPORTED_CARRIERS.map(carrier => {
          const connected = activeCarriers.includes(carrier.id)
          return (
            <div key={carrier.id}
              className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-xl dark:bg-neutral-800">
                {carrier.logo}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{carrier.name}</p>
                <p className="text-xs text-neutral-400">{carrier.regions}</p>
              </div>
              {connected ? (
                <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="h-3.5 w-3.5" /> Connected
                </div>
              ) : (
                <Button size="sm" variant="outline" className="text-xs">Connect</Button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}