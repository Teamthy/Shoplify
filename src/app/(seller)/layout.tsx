'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SellerSidebar }    from '@/components/layout/seller-layout/seller-sidebar'
import { SellerTopbar }     from '@/components/layout/seller-layout/seller-topbar'
import { SellerBreadcrumb } from '@/components/layout/seller-layout/seller-breadcrumb'
import { useAuthStore }     from '@/lib/stores/auth-store'
import { cn }               from '@/lib/utils/cn'

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router              = useRouter()
  const { user, isAuthenticated, isLoading } = useAuthStore()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMounted,   setIsMounted]   = useState(false)

  // Restore collapsed state from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('seller-sidebar-collapsed')
    if (stored === 'true') setIsCollapsed(true)
    setIsMounted(true)
  }, [])

  const handleToggleCollapse = () => {
    const next = !isCollapsed
    setIsCollapsed(next)
    localStorage.setItem('seller-sidebar-collapsed', String(next))
  }

  // Auth guard
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login?redirect=/seller')
      return
    }
    if (!isLoading && isAuthenticated && user?.role) {
      const allowed = ['merchant', 'admin', 'super_admin']
      if (!allowed.includes(user.role)) {
        router.push('/unauthorized')
      }
    }
  }, [isLoading, isAuthenticated, user, router])

  // Prevent flash
  if (!isMounted || isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  const storeName = user?.profile?.first_name
    ? `${user.profile.first_name}'s Store`
    : 'My Store'

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-50 dark:bg-neutral-950">

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <SellerSidebar
        isCollapsed={isCollapsed}
        storeName={storeName}
      />

      {/* ── Main area ───────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* ── Topbar ────────────────────────────────────────── */}
        <SellerTopbar
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
          storeName={storeName}
        />

        {/* ── Page content ──────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto">
          {/* Breadcrumb bar */}
          <div className="border-b border-neutral-200 bg-white px-6 py-2.5 dark:border-neutral-800 dark:bg-neutral-950">
            <SellerBreadcrumb />
          </div>

          {/* Page body */}
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
