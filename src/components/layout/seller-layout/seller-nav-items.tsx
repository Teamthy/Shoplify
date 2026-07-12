import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Warehouse,
  Users,
  BarChart3,
  Megaphone,
  UserCheck,
  Radio,
  Truck,
  RotateCcw,
  Wallet,
  HeadphonesIcon,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  badge?: string
  children?: NavItem[]
}

export interface NavSection {
  title?: string
  items: NavItem[]
}

export const sellerNavSections: NavSection[] = [
  {
    items: [
      {
        label: 'Dashboard',
        href: '/seller',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: 'Catalog',
    items: [
      {
        label: 'Products',
        href: '/seller/products',
        icon: Package,
        children: [
          { label: 'All Products', href: '/seller/products', icon: Package },
          { label: 'Add Product',  href: '/seller/products/new', icon: Package },
        ],
      },
      {
        label: 'Inventory',
        href: '/seller/inventory',
        icon: Warehouse,
      },
    ],
  },
  {
    title: 'Sales',
    items: [
      {
        label: 'Orders',
        href: '/seller/orders',
        icon: ShoppingBag,
      },
      {
        label: 'Returns',
        href: '/seller/returns',
        icon: RotateCcw,
      },
      {
        label: 'Customers',
        href: '/seller/customers',
        icon: Users,
      },
    ],
  },
  {
    title: 'Growth',
    items: [
      {
        label: 'Analytics',
        href: '/seller/analytics',
        icon: BarChart3,
        children: [
          { label: 'Overview',   href: '/seller/analytics',           icon: BarChart3 },
          { label: 'Sales',      href: '/seller/analytics/sales',     icon: BarChart3 },
          { label: 'Products',   href: '/seller/analytics/products',  icon: BarChart3 },
          { label: 'Customers',  href: '/seller/analytics/customers', icon: BarChart3 },
          { label: 'Traffic',    href: '/seller/analytics/traffic',   icon: BarChart3 },
        ],
      },
      {
        label: 'Marketing',
        href: '/seller/marketing',
        icon: Megaphone,
        children: [
          { label: 'Overview',    href: '/seller/marketing',                    icon: Megaphone },
          { label: 'Coupons',     href: '/seller/marketing/coupons',            icon: Megaphone },
          { label: 'Campaigns',   href: '/seller/marketing/campaigns',          icon: Megaphone },
          { label: 'Flash Sales', href: '/seller/marketing/flash-sales',        icon: Megaphone },
        ],
      },
      {
        label: 'Affiliates',
        href: '/seller/affiliates',
        icon: UserCheck,
      },
      {
        label: 'Livestream',
        href: '/seller/livestream',
        icon: Radio,
      },
    ],
  },
  {
    title: 'Operations',
    items: [
      {
        label: 'Shipping',
        href: '/seller/shipping',
        icon: Truck,
        children: [
          { label: 'Overview',    href: '/seller/shipping',            icon: Truck },
          { label: 'Zones',       href: '/seller/shipping/zones',      icon: Truck },
          { label: 'Carriers',    href: '/seller/shipping/carriers',   icon: Truck },
          { label: 'Warehouses',  href: '/seller/shipping/warehouses', icon: Truck },
        ],
      },
      {
        label: 'Finance',
        href: '/seller/finance',
        icon: Wallet,
        children: [
          { label: 'Overview',      href: '/seller/finance',              icon: Wallet },
          { label: 'Settlements',   href: '/seller/finance/settlements',  icon: Wallet },
          { label: 'Payouts',       href: '/seller/finance/payouts',      icon: Wallet },
          { label: 'Invoices',      href: '/seller/finance/invoices',     icon: Wallet },
        ],
      },
      {
        label: 'Support',
        href: '/seller/support',
        icon: HeadphonesIcon,
      },
    ],
  },
  {
    title: 'Store',
    items: [
      {
        label: 'Settings',
        href: '/seller/settings',
        icon: Settings,
        children: [
          { label: 'General',        href: '/seller/settings',               icon: Settings },
          { label: 'Store',          href: '/seller/settings/store',         icon: Settings },
          { label: 'Payments',       href: '/seller/settings/payments',      icon: Settings },
          { label: 'Notifications',  href: '/seller/settings/notifications', icon: Settings },
          { label: 'Team',           href: '/seller/settings/team',          icon: Settings },
        ],
      },
    ],
  },
]
