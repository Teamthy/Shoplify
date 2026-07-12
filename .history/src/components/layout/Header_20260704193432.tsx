import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/db";
import { carts, cartItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  ShoppingCart,
  Search,
  Video,
  Bell,
  ChevronDown,
  Store,
  LayoutDashboard,
  LogOut,
  User,
  Package,
} from "lucide-react";
import { getInitials } from "@/lib/utils";
import HeaderSearchBar from "@/components/features/HeaderSearchBar";
import HeaderUserMenu from "@/components/features/HeaderUserMenu";
import MobileNav from "@/components/layout/MobileNav";

export default async function Header() {
  const user = await getCurrentUser();

  let cartCount = 0;
  if (user) {
    const cartRecords = await db
      .select()
      .from(carts)
      .where(eq(carts.userId, user.id))
      .limit(1);

    if (cartRecords.length > 0) {
      const items = await db
        .select()
        .from(cartItems)
        .where(eq(cartItems.cartId, cartRecords[0].id));
      cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    }
  }

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0 flex items-center gap-2 font-bold text-xl"
        >
          <div className="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center text-white text-sm font-black">
            T
          </div>
          <span className="hidden sm:block text-white">Teamart</span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-xl hidden md:block">
          <HeaderSearchBar />
        </div>

        {/* Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/products" className="btn-ghost text-sm">
            Products
          </Link>
          <Link href="/livestream" className="btn-ghost text-sm gap-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            Live
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto md:ml-0">
          {/* Cart */}
          <Link href="/cart" className="relative btn-ghost p-2">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 rounded-full text-xs font-bold flex items-center justify-center text-white">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <HeaderUserMenu user={user} />
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="btn-ghost text-sm">
                Sign In
              </Link>
              <Link href="/register" className="btn-primary text-sm">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        <MobileNav user={user} />
      </div>
    </header>
  );
}