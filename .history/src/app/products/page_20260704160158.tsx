import Link from "next/link";
import { db } from "@/db";
import { products, stores, categories } from "@/db/schema";
import { desc, eq, and, ilike, or, asc } from "drizzle-orm";
import {
  Search,
  SlidersHorizontal,
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Grid3X3,
  List,
  ArrowUpDown,
} from "lucide-react";
import { formatPrice, shortenNumber } from "@/lib/utils";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "";
  const sort = params.sort || "newest";

  const conditions = [eq(products.status, "active")];
  if (search) {
    conditions.push(
      or(ilike(products.name, `%${search}%`), ilike(products.description, `%${search}%`))!
    );
  }
  if (category) conditions.push(eq(products.categoryId, category));

  let orderByClause = desc(products.createdAt);
  if (sort === "price_asc") orderByClause = products.price as any;
  else if (sort === "price_desc") orderByClause = desc(products.price) as any;
  else if (sort === "rating") orderByClause = desc(products.rating);
  else if (sort === "popular") orderByClause = desc(products.totalSold);

  const allProducts = await db
    .select()
    .from(products)
    .where(and(...conditions))
    .orderBy(orderByClause)
    .limit(100);

  const allCategories = await db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder));

  const storeIds = [...new Set(allProducts.map((p) => p.storeId))];
  const storeRecords = storeIds.length > 0
    ? await db.select().from(stores).where(eq(stores.id, storeIds[0] as string)).limit(50)
    : [];
  const storeMap = new Map(storeRecords.map((s) => [s.id, s]));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="card p-5 sticky top-24">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </h3>

            {/* Search */}
            <div className="mb-4">
              <label className="text-xs font-medium text-neutral-400 mb-2 block">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="input-field text-sm !py-2.5"
                  defaultValue={search}
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-4">
              <label className="text-xs font-medium text-neutral-400 mb-2 block">Category</label>
              <div className="space-y-1">
                <Link
                  href="/products"
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    !category
                      ? "bg-brand-500/10 text-brand-400"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  All Categories
                </Link>
                {allCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      category === cat.id
                        ? "bg-brand-500/10 text-brand-400"
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">
              {search ? `Results for "${search}"` : "All Products"}
            </h1>
            <div className="flex items-center gap-3">
              <select
                className="input-field !py-2 !px-3 text-sm"
                defaultValue={sort}
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {allProducts.length === 0 ? (
            <div className="card p-12 text-center">
              <ShoppingBag className="w-16 h-16 text-neutral-700 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-neutral-400 mb-2">No products found</h3>
              <p className="text-neutral-500 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {allProducts.map((product) => (
                <ProductCard key={product.id} product={product} storeMap={storeMap} />
              ))}
            </div>
          )}
        </div>
      </div>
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
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
          onClick={(e) => e.preventDefault()}
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-white line-clamp-2 mb-1 group-hover:text-brand-400 transition-colors">
          {product.name}
        </h3>
        {store && <p className="text-xs text-neutral-500 mb-2">{store.name}</p>}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-white">{formatPrice(product.price)}</span>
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
          <span className="text-xs text-neutral-500">{shortenNumber(product.totalSold)} sold</span>
        </div>
      </div>
    </Link>
  );
}
