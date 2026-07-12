import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import {
  ShoppingBag,
  Heart,
  Bell,
  Search,
  Menu,
  User,
  LogOut,
  Store,
  Video,
  LayoutDashboard,
  Crown,
} from "lucide-react";

export default async function Header() {
  const user = await getCurrentUser();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/livestream", label: "Live" },
  ];

  const roleNav: Record<string, { href: string; label: string; icon: any }[]> = {
    merchant: [{ href: "/seller", label: "Seller Center", icon: Store }],
    creator: [{ href: "/creator", label: "Creator Studio", icon: Video }],
    admin: [{ href: "/admin", label: "Admin Panel", icon: Crown }],
  };

  const extraNav = user?.role ? roleNav[user.role] || [] : [];

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center font-bold text-white text-lg">
              T
            </div>
            <span className="text-xl font-bold hidden sm:block">
              <span className="gradient-text">Teamart</span>
            </span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <Link
              href="/products"
              className="w-full flex items-center gap-3 input-field !py-2.5 !rounded-full"
            >
              <Search className="w-4 h-4 text-neutral-500 flex-shrink-0" />
              <span className="text-neutral-500 text-sm">Search products, creators, stores...</span>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {extraNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-brand-400 hover:text-brand-300 rounded-lg hover:bg-brand-500/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Link href="/cart" className="relative p-2.5 hover:bg-white/5 rounded-xl transition-colors">
                  <ShoppingBag className="w-5 h-5 text-neutral-300" />
                </Link>
                <button className="p-2.5 hover:bg-white/5 rounded-xl transition-colors">
                  <Bell className="w-5 h-5 text-neutral-300" />
                </button>
                <div className="relative group">
                  <button className="flex items-center gap-2 p-1.5 pr-3 hover:bg-white/5 rounded-xl transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-sm font-semibold">
                      {user.email[0].toUpperCase()}
                    </div>
                    <span className="text-sm text-neutral-300 hidden sm:block max-w-[100px] truncate">
                      {user.email.split("@")[0]}
                    </span>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-56 glass rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-4 border-b border-white/5">
                      <p className="text-sm font-medium truncate">{user.email}</p>
                      <p className="text-xs text-neutral-500 capitalize">{user.role}</p>
                    </div>
                    <div className="p-2">
                      {extraNav.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-3 px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <link.icon className="w-4 h-4" />
                          {link.label}
                        </Link>
                      ))}
                      <Link
                        href="/orders"
                        className="flex items-center gap-3 px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        My Orders
                      </Link>
                      <form action="/api/auth" method="POST">
                        <input type="hidden" name="_method" value="DELETE" />
                        <button
                          type="submit"
                          formAction="/api/auth?action=logout"
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                          onClick={async (e) => {
                            e.preventDefault();
                            await fetch("/api/auth", { method: "DELETE" });
                            window.location.href = "/login";
                          }}
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link href="/register" className="btn-primary text-sm py-2 px-5">
                  Get Started
                </Link>
              </>
            )}
            <button className="lg:hidden p-2.5 hover:bg-white/5 rounded-xl transition-colors">
              <Menu className="w-5 h-5 text-neutral-300" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
