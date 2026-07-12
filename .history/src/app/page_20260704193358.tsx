import Link from "next/link";
import { db } from "@/db";
import {
  products,
  stores,
  categories,
  livestreams,
  creatorProfiles,
  profiles,
  users,
} from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import {
  Flame,
  TrendingUp,
  Video,
  Zap,
  ChevronRight,
  Play,
  Eye,
} from "lucide-react";
import { formatPrice, getDiscountPercent, parseImages, shortenNumber } from "@/lib/utils";
import ProductCard from "@/components/features/ProductCard";
import CategoryScroll from "@/components/features/CategoryScroll";
import LivestreamCard from "@/components/features/LivestreamCard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [
    featuredProducts,
    flashSaleProducts,
    liveNow,
    allCategories,
  ] = await Promise.all([
    db
      .select()
      .from(products)
      .where(and(eq(products.status, "active"), eq(products.isFeatured, true)))
      .orderBy(desc(products.totalSold))
      .limit(8),
    db
      .select()
      .from(products)
      .where(and(eq(products.status, "active"), eq(products.isFlashSale, true)))
      .orderBy(desc(products.createdAt))
      .limit(6),
    db
      .select()
      .from(livestreams)
      .where(eq(livestreams.status, "live"))
      .orderBy(desc(livestreams.viewerCount))
      .limit(4),
    db.select().from(categories).where(eq(categories.isActive, true)).limit(12),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-12">
      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-500/20 via-surface-800 to-surface-900 border border-white/[0.06] p-8 md:p-12">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-transparent" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-xs font-semibold mb-4">
            <Flame className="w-3.5 h-3.5" />
            Social Commerce Reimagined
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Shop Live.{" "}
            <span className="text-gradient">Earn More.</span>
            <br />
            Sell Everywhere.
          </h1>
          <p className="text-neutral-400 text-lg mb-8 max-w-lg">
            Discover products through live streams, follow your favorite
            creators, and build your own store — all in one place.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link href="/products" className="btn-primary btn-lg">
              Start Shopping
            </Link>
            <Link href="/livestream" className="btn-secondary btn-lg gap-2">
              <Play className="w-4 h-4" />
              Watch Live
            </Link>
          </div>
        </div>
        <div className="absolute right-8 bottom-0 top-0 hidden lg:flex items-center gap-4 opacity-20">
          <div className="w-32 h-48 bg-white/10 rounded-2xl" />
          <div className="w-32 h-64 bg-white/10 rounded-2xl" />
          <div className="w-32 h-40 bg-white/10 rounded-2xl" />
        </div>
      </section>

      {/* ── Categories ──────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Browse Categories</h2>
          <Link
            href="/products"
            className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <CategoryScroll categories={allCategories} />
      </section>

      {/* ── Live Now ────────────────────────────────────────────────────── */}
      {liveNow.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="live-badge">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                LIVE NOW
              </span>
              <h2 className="text-lg font-bold">Live Shopping</h2>
            </div>
            <Link
              href="/livestream"
              className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveNow.map((stream) => (
              <LivestreamCard key={stream.id} stream={stream} />
            ))}
          </div>
        </section>
      )}

      {/* ── Flash Sales ─────────────────────────────────────────────────── */}
      {flashSaleProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <h2 className="text-lg font-bold">Flash Sales</h2>
            </div>
            <Link
              href="/products?flashSale=true"
              className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {flashSaleProducts.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </section>
      )}

      {/* ── Featured Products ────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-400" />
            <h2 className="text-lg font-bold">Featured Products</h2>
          </div>
          <Link
            href="/products?featured=true"
            className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {featuredProducts.length === 0 ? (
          <div className="empty-state">
            <p className="text-neutral-500">No products yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── Stats Banner ─────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Sellers", value: "10K+", icon: "🏪" },
          { label: "Products Listed", value: "500K+", icon: "📦" },
          { label: "Monthly Buyers", value: "2M+", icon: "🛒" },
          { label: "Creator Earnings", value: "$5M+", icon: "💰" },
        ].map((stat) => (
          <div key={stat.label} className="card p-5 text-center">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-neutral-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
}