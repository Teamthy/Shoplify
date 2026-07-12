import Link from "next/link";
import { db } from "@/db";
import { products, stores, livestreams, categories } from "@/db/schema";
import { desc, eq, asc, and } from "drizzle-orm";
import {
  Play,
  Users,
  Heart,
  ShoppingCart,
  ArrowRight,
  Zap,
  TrendingUp,
  Star,
  Flame,
  ShoppingBag,
  Sparkles,
  Eye,
  Gift,
  Store,
} from "lucide-react";
import { formatPrice, shortenNumber } from "@/lib/utils";

export default async function HomePage() {
  // Fetch featured products
  const featuredProducts = await db
    .select()
    .from(products)
    .where(and(eq(products.status, "active"), eq(products.isFeatured, true)))
    .orderBy(desc(products.totalSold))
    .limit(8);

  // Fetch flash sale products
  const flashProducts = await db
    .select()
    .from(products)
    .where(and(eq(products.status, "active"), eq(products.isFlashSale, true)))
    .orderBy(desc(products.totalSold))
    .limit(4);

  // Fetch livestreams
  const liveStreams = await db
    .select()
    .from(livestreams)
    .where(eq(livestreams.status, "live"))
    .limit(3);

  // Fetch categories
  const allCategories = await db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder))
    .limit(8);

  const storeIds = [...new Set([...featuredProducts.map((p) => p.storeId)])];
  const storeRecords = storeIds.length > 0
    ? await db.select().from(stores).where(eq(stores.id, storeIds[0] as string)).limit(10)
    : [];
  const storeMap = new Map(storeRecords.map((s) => [s.id, s]));

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-surface-950 to-surface-950" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span className="text-sm font-medium text-brand-300">
                AI-Powered Shopping Experience
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Discover. Watch.
              <br />
              <span className="gradient-text">Shop Instantly.</span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
              The next generation social commerce platform. Browse products, watch creator
              livestreams, and shop seamlessly — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="btn-primary text-base flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Start Shopping
              </Link>
              <Link href="/livestream" className="btn-secondary text-base flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Live
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto">
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">50K+</p>
                <p className="text-sm text-neutral-500">Active Users</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">1M+</p>
                <p className="text-sm text-neutral-500">Products</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">10K+</p>
                <p className="text-sm text-neutral-500">Livestreams</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-brand-400" />
          Categories
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {allCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-900 border border-white/5 hover:border-brand-500/30 hover:bg-surface-800 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500/20 to-accent-500/20 flex items-center justify-center group-hover:from-brand-500/30 group-hover:to-accent-500/30 transition-all">
                <span className="text-lg">{["📱", "👗", "💄", "🏠", "⚽", "📚", "🧸", "🍔"][allCategories.indexOf(cat)] || "📦"}</span>
              </div>
              <span className="text-xs text-neutral-400 group-hover:text-white truncate w-full text-center">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Live Now */}
      {liveStreams.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <span className="badge badge-live flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                LIVE
              </span>
              Live Now
            </h2>
            <Link
              href="/livestream"
              className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {liveStreams.map((ls) => (
              <Link
                key={ls.id}
                href={`/livestream/${ls.id}`}
                className="card group relative overflow-hidden aspect-video"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 to-purple-600/20" />

                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="badge badge-live flex items-center gap-1">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    LIVE
                  </span>
                  <span className="text-xs text-white/80 flex items-center gap-1 bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm">
                    <Users className="w-3 h-3" />
                    {shortenNumber(ls.totalViewers)}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="font-semibold text-white group-hover:text-brand-300 transition-colors line-clamp-1">
                    {ls.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-xs text-white/60">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {shortenNumber(ls.totalLikes)}
                    </span>
                    <span className="flex items-center gap-1">
                      <ShoppingCart className="w-3 h-3" />
                      {formatPrice(ls.totalSales || "0")}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Flash Sales */}
      {flashProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" />
              Flash Sales
            </h2>
            <Link
              href="/products?flashSale=true"
              className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {flashProducts.map((product) => (
              <FlashSaleCard key={product.id} product={product} storeMap={storeMap} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-400" />
            Trending Products
          </h2>
          <Link
            href="/products"
            className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} storeMap={storeMap} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="card p-8 md:p-12 bg-gradient-to-br from-brand-900/50 to-surface-900 border-brand-500/20">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to become a <span className="gradient-text">Creator</span> or{" "}
              <span className="gradient-text">Merchant</span>?
            </h2>
            <p className="text-neutral-400 mb-6">
              Join thousands of creators and merchants earning on Teamart. Set up your store,
              go live, and start selling in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/register?role=creator" className="btn-primary flex items-center justify-center gap-2">
                <Gift className="w-5 h-5" />
                Become a Creator
              </Link>
              <Link href="/register?role=merchant" className="btn-secondary flex items-center justify-center gap-2">
                <Store className="w-5 h-5" />
                Open Your Store
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product, storeMap }: { product: any; storeMap: Map<string, any> }) {
  const images = Array.isArray(product.images) ? product.images : JSON.parse(product.images || "[]");
  const store = storeMap.get(product.storeId);

  return (
    <Link href={`/products/${product.id}`} className="card group">
      <div className="relative aspect-square overflow-hidden bg-surface-800">
        {images[0] ? (
          <img
            src={images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-600">
            <ShoppingBag className="w-12 h-12" />
          </div>
        )}
        {product.isFlashSale && (
          <span className="absolute top-3 left-3 badge badge-flash text-xs">
            <Zap className="w-3 h-3 mr-1" />
            Sale
          </span>
        )}
        <button className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-white line-clamp-2 mb-1 group-hover:text-brand-400 transition-colors">
          {product.name}
        </h3>
        {store && (
          <p className="text-xs text-neutral-500 mb-2">{store.name}</p>
        )}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-neutral-500 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-neutral-400">{product.rating}</span>
          </div>
          <span className="text-xs text-neutral-600">|</span>
          <span className="text-xs text-neutral-500">{shortenNumber(product.totalSold)} sold</span>
        </div>
      </div>
    </Link>
  );
}

function FlashSaleCard({ product, storeMap }: { product: any; storeMap: Map<string, any> }) {
  const images = Array.isArray(product.images) ? product.images : JSON.parse(product.images || "[]");
  const discount = product.compareAtPrice
    ? Math.round(
        ((parseFloat(product.compareAtPrice) - parseFloat(product.price)) /
          parseFloat(product.compareAtPrice)) *
          100
      )
    : 0;

  return (
    <Link href={`/products/${product.id}`} className="card group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5" />
      <div className="relative p-4">
        <div className="flex gap-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-surface-800 flex-shrink-0">
            {images[0] ? (
              <img src={images[0]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <span className="badge badge-flash text-xs mb-2">-{discount}%</span>
            <h3 className="text-sm font-medium text-white line-clamp-2 mb-1">
              {product.name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-orange-400">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-neutral-500 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
