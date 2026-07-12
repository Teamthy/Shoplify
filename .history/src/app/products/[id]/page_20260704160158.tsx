import Link from "next/link";
import { db } from "@/db";
import { products, stores, reviews } from "@/db/schema";
import { eq, and, desc, ne } from "drizzle-orm";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Store,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { formatPrice, shortenNumber } from "@/lib/utils";
import AddToCartButton from "@/components/ui/AddToCartButton";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const productRecords = await db
    .select()
    .from(products)
    .where(and(eq(products.id, id), eq(products.status, "active")))
    .limit(1);

  if (productRecords.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/products" className="text-brand-400 hover:text-brand-300">
          ← Back to products
        </Link>
      </div>
    );
  }

  const product = productRecords[0];
  const images: string[] = Array.isArray(product.images)
    ? product.images
    : JSON.parse((product.images as string) || "[]");
  const tags: string[] = Array.isArray(product.tags)
    ? product.tags
    : JSON.parse((product.tags as string) || "[]");

  const storeRecords = await db
    .select()
    .from(stores)
    .where(eq(stores.id, product.storeId))
    .limit(1);
  const store = storeRecords[0];

  const relatedProducts = product.categoryId
    ? await db
        .select()
        .from(products)
        .where(
          and(
            eq(products.categoryId, product.categoryId),
            eq(products.status, "active"),
            ne(products.id, product.id)
          )
        )
        .limit(4)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-neutral-500 mb-6">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/products" className="hover:text-white transition-colors">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-surface-800">
            {images[0] ? (
              <img src={images[0]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-600">
                <ShoppingCart className="w-20 h-20" />
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.slice(0, 4).map((img, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-surface-800 cursor-pointer hover:ring-2 hover:ring-brand-500 transition-all">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.isFlashSale && (
            <span className="badge badge-flash mb-3">
              Flash Sale
            </span>
          )}
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>

          {store && (
            <Link href={`/stores/${store.id}`} className="flex items-center gap-2 text-sm text-neutral-400 hover:text-brand-400 transition-colors mb-4">
              <Store className="w-4 h-4" />
              {store.name}
            </Link>
          )}

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{product.rating}</span>
              <span className="text-neutral-500">({product.reviewCount} reviews)</span>
            </div>
            <span className="text-neutral-600">|</span>
            <span className="text-neutral-400">{shortenNumber(product.totalSold)} sold</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-white">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-neutral-500 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <span className="badge badge-flash text-xs">
                  {Math.round(
                    ((parseFloat(product.compareAtPrice) - parseFloat(product.price)) /
                      parseFloat(product.compareAtPrice)) *
                      100
                  )}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-neutral-400 mb-6 leading-relaxed">{product.description}</p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-xs text-neutral-400">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-3 mb-8">
            <AddToCartButton productId={product.id} />
            <button className="p-3 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all">
              <Heart className="w-5 h-5 text-neutral-400" />
            </button>
            <button className="p-3 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all">
              <Share2 className="w-5 h-5 text-neutral-400" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-800 border border-white/5">
              <Truck className="w-6 h-6 text-brand-400" />
              <span className="text-xs text-neutral-400 text-center">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-800 border border-white/5">
              <Shield className="w-6 h-6 text-brand-400" />
              <span className="text-xs text-neutral-400 text-center">Buyer Protection</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-800 border border-white/5">
              <RotateCcw className="w-6 h-6 text-brand-400" />
              <span className="text-xs text-neutral-400 text-center">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="card group">
                <div className="relative aspect-square overflow-hidden bg-surface-800">
                  {(() => {
                    const imgs: string[] = Array.isArray(p.images)
                      ? p.images
                      : JSON.parse((p.images as string) || "[]");
                    return imgs[0] ? (
                      <img
                        src={imgs[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-600">
                        <ShoppingCart className="w-12 h-12" />
                      </div>
                    );
                  })()}
                </div>
                <div className="p-3">
                  <h3 className="text-sm text-white line-clamp-1 group-hover:text-brand-400 transition-colors">{p.name}</h3>
                  <p className="text-base font-bold mt-1">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
