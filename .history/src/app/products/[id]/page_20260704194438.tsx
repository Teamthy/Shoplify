import { notFound } from "next/navigation";
import { db } from "@/db";
import { products, stores, reviews, users, profiles } from "@/db/schema";
import { eq, and, ne, desc } from "drizzle-orm";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Shield,
  Truck,
  RefreshCcw,
  Store as StoreIcon,
  ChevronRight,
} from "lucide-react";
import {
  formatPrice,
  getDiscountPercent,
  parseImages,
  shortenNumber,
  timeAgo,
} from "@/lib/utils";
import AddToCartButton from "@/components/ui/AddToCartButton";
import ProductImageGallery from "@/components/features/ProductImageGallery";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const productRecords = await db
    .select()
    .from(products)
    .where(and(eq(products.id, id), eq(products.status, "active")))
    .limit(1);

  if (!productRecords.length) notFound();

  const product = productRecords[0];

  const [storeRecords, productReviews, relatedProducts] = await Promise.all([
    db
      .select()
      .from(stores)
      .where(eq(stores.id, product.storeId))
      .limit(1),
    db
      .select({
        review: reviews,
        user: {
          firstName: profiles.firstName,
          lastName: profiles.lastName,
          displayName: profiles.displayName,
          avatar: profiles.avatar,
        },
      })
      .from(reviews)
      .leftJoin(profiles, eq(reviews.userId, profiles.userId))
      .where(and(eq(reviews.productId, id), eq(reviews.isApproved, true)))
      .orderBy(desc(reviews.createdAt))
      .limit(10),
    db
      .select()
      .from(products)
      .where(
        and(
          eq(products.status, "active"),
          product.categoryId ? eq(products.categoryId, product.categoryId) : undefined,
          ne(products.id, id)
        )
      )
      .limit(4),
  ]);

  const store = storeRecords[0];
  const images = parseImages(product.images);
  const tags: string[] = Array.isArray(product.tags)
    ? (product.tags as string[])
    : JSON.parse((product.tags as string) || "[]");

  const discount = product.compareAtPrice
    ? getDiscountPercent(product.price, product.compareAtPrice)
    : 0;
  const price = parseFloat(product.price);
  const isFlashSale =
    product.isFlashSale &&
    product.flashSaleEnd &&
    new Date(product.flashSaleEnd) > new Date();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-6">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/products" className="hover:text-white transition-colors">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Gallery */}
        <ProductImageGallery images={images} name={product.name} />

        {/* Details */}
        <div>
          {store && (
            <Link
              href={`/stores/${store.id}`}
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-brand-400 mb-3 transition-colors"
            >
              <StoreIcon className="w-3.5 h-3.5" />
              {store.name}
              {store.verified && <Shield className="w-3 h-3 text-blue-400" />}
            </Link>
          )}

          <h1 className="text-2xl font-bold text-white mb-3">{product.name}</h1>

          {/* Rating */}
          {product.reviewCount > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= parseFloat(product.rating || "0")
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-neutral-700"
                      }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-white">
                {parseFloat(product.rating || "0").toFixed(1)}
              </span>
              <span className="text-sm text-neutral-500">
                ({shortenNumber(product.reviewCount)} reviews)
              </span>
              <span className="text-sm text-neutral-500">•</span>
              <span className="text-sm text-neutral-500">
                {shortenNumber(product.totalSold)} sold
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-white">
              {formatPrice(
                isFlashSale && product.flashSalePrice
                  ? product.flashSalePrice
                  : product.price
              )}
            </span>
            {product.compareAtPrice &&
              parseFloat(product.compareAtPrice) > price && (
                <span className="text-lg text-neutral-500 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            {discount > 0 && (
              <span className="badge bg-red-500/20 text-red-400 border border-red-500/20 text-sm font-bold px-3 py-1">
                -{discount}%
              </span>
            )}
          </div>

          {/* Flash Sale Timer */}
          {isFlashSale && product.flashSaleEnd && (
            <div className="flex items-center gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl mb-5">
              <span className="text-yellow-400 text-sm font-semibold">
                ⚡ Flash Sale ends soon!
              </span>
            </div>
          )}

          {/* Stock */}
          <div className="mb-5">
            {product.inventory > 10 ? (
              <span className="text-green-400 text-sm font-medium">
                ✓ In stock ({product.inventory} available)
              </span>
            ) : product.inventory > 0 ? (
              <span className="text-orange-400 text-sm font-medium">
                ⚠ Only {product.inventory} left!
              </span>
            ) : (
              <span className="text-red-400 text-sm font-medium">
                ✗ Out of stock
              </span>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-white mb-2">Description</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag) => (
                <span key={tag} className="badge badge-neutral text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <AddToCartButton
              productId={product.id}
              className="flex-1"
              label="Add to Cart"
            />
            <button className="btn-secondary p-2.5">
              <Heart className="w-5 h-5" />
            </button>
            <button className="btn-secondary p-2.5">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Shield, label: "Secure Payment" },
              { icon: Truck, label: "Fast Delivery" },
              { icon: RefreshCcw, label: "Easy Returns" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 p-3 card text-center"
              >
                <Icon className="w-5 h-5 text-brand-400" />
                <span className="text-xs text-neutral-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {productReviews.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-6">
            Customer Reviews ({product.reviewCount})
          </h2>
          <div className="space-y-4">
            {productReviews.map(({ review, user }) => (
              <div key={review.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-500/10 rounded-full flex items-center justify-center text-brand-400 font-bold text-sm">
                      {(user?.displayName || user?.firstName || "U")[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {user?.displayName ||
                          `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
                          "Customer"}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${s <= review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-neutral-700"
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {review.isVerified && (
                      <span className="badge-green text-xs">Verified</span>
                    )}
                    <span className="text-xs text-neutral-600">
                      {timeAgo(review.createdAt)}
                    </span>
                  </div>
                </div>
                {review.title && (
                  <p className="text-sm font-semibold text-white mb-1">
                    {review.title}
                  </p>
                )}
                {review.body && (
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {review.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <div key={p.id}>
                <Link href={`/products/${p.id}`} className="product-card block">
                  <div className="aspect-[3/4] bg-surface-700 overflow-hidden rounded-t-2xl">
                    {parseImages(p.images)[0] ? (
                      <img
                        src={parseImages(p.images)[0]}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-700">
                        <ShoppingCart className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-white line-clamp-2 mb-1">
                      {p.name}
                    </p>
                    <p className="text-sm font-bold text-white">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}