'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  Search,
  HelpCircle,
  LogOut,
  User,
  Settings,
  ExternalLink,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils/cn'
import { useAuthStore } from '@/lib/stores/auth-store'
import { formatInitials } from '@/lib/utils/format'

// ─── Props ────────────────────────────────────────────────────────────────────

interface SellerTopbarProps {
  isCollapsed: boolean
  onToggleCollapse: () => void
  storeName?: string
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

export function SellerTopbar({
  isCollapsed,
  onToggleCollapse,
  storeName,
}: SellerTopbarProps) {
  const router   = useRouter()
  const { user, logout } = useAuthStore()

  const firstName = user?.profile?.first_name ?? ''
  const lastName  = user?.profile?.last_name  ?? ''
  const initials  = formatInitials(firstName, lastName)
  const avatar    = user?.profile?.avatar_url

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      logout()
      router.push('/login')
    } catch {
      logout()
      router.push('/login')
    }
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-950">

      {/* ── Collapse toggle ───────────────────────────────────── */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleCollapse}
        className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <PanelLeftOpen className="h-4 w-4" />
        ) : (
          <PanelLeftClose className="h-4 w-4" />
        )}
      </Button>

      {/* ── Search ────────────────────────────────────────────── */}
      <button className="flex flex-1 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm text-neutral-500 transition hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-neutral-600 md:max-w-xs">
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">Search orders, products...</span>
        <kbd className="ml-auto hidden rounded border border-neutral-200 bg-white px-1.5 py-0.5 text-[10px] font-mono text-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 sm:inline">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">

        {/* ── Help ──────────────────────────────────────────────── */}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
          aria-label="Help"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>

        {/* ── Notifications ─────────────────────────────────────── */}
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-brand-500" />
        </Button>

        {/* ── View Store ────────────────────────────────────────── */}
        <Link
          href="/stores/my-store"
          target="_blank"
          className="hidden items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-100 sm:flex"
        >
          <ExternalLink className="h-3 w-3" />
          View Store
        </Link>

        {/* ── User Menu ─────────────────────────────────────────── */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg p-1 transition hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <Avatar className="h-7 w-7">
                <AvatarImage src={avatar} alt={firstName} />
                <AvatarFallback className="bg-brand-100 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-300">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium text-neutral-700 dark:text-neutral-300 md:block">
                {firstName || 'Seller'}
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-neutral-400 md:block" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {firstName} {lastName}
                </p>
                <p className="truncate text-xs text-neutral-500">
                  {user?.email}
                </p>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
              <Link href="/seller/settings" className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Store Settings
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild>
              <Link href="/account/profile" className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                My Profile
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer text-red-600 focus:text-red-600 dark:text-red-400"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
