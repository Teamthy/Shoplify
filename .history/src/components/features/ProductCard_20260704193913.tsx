import Link from "next/link";
import { Heart, Star, ShoppingCart, Zap } from "lucide-react";
import {
    formatPrice,
    getDiscountPercent,
    parseImages,
} from "@/lib/utils";
import type { Product } from "@/db/schema";

interface Props {
    product: Product | any;
    compact?: boolean;
}

export default function ProductCard({ product, compact = false }: Props) {
    const images = parseImages(product.images);
    const image = images[0] || "";
    const discount =
        product.compareAtPrice
            ? getDiscountPercent(product.price, product.compareAtPrice)
            : 0;
    const isFlashSale =
        product.isFlashSale &&
        product.flashSaleEnd &&
        new Date(product.flashSaleEnd) > new Date();

    return (
        <Link href={`/products/${product.id}`} className="product-card block">
            {/* Image */}
            <div className={`relative overflow-hidden bg-surface-700 ${compact ? "aspect-square" : "aspect-[3/4]"}`}>
                {image ? (
                    <img
                        src={image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-700">
                        <ShoppingCart className="w-10 h-10" />
                    </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {isFlashSale && (
                        <span className="badge bg-yellow-400/90 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            Flash
                        </span>
                    )}
                    {discount > 0 && (
                        <span className="badge bg-red-500/90 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
                            -{discount}%
                        </span>
                    )}
                </div>

                {!compact && (
                    <button
                        className="absolute top-2 right-2 w-8 h-8 bg-surface-800/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20"
                        onClick={(e) => {
                            e.preventDefault();
                            // wishlist action
                        }}
                    >
                        <Heart className="w-4 h-4 text-neutral-400 hover:text-red-400 transition-colors" />
                    </button>
                )}
            </div>

            {/* Info */}
            <div className={compact ? "p-2" : "p-3"}>
                <h3
                    className={`font-medium text-white line-clamp-2 ${compact ? "text-xs mb-1" : "text-sm mb-1.5"
                        }`}
                >
                    {product.name}
                </h3>

                {!compact && product.store && (
                    <p className="text-xs text-neutral-500 mb-1.5">{product.store.name}</p>
                )}

                {/* Rating */}
                {!compact && product.reviewCount > 0 && (
                    <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-neutral-400">
                            {parseFloat(product.rating || "0").toFixed(1)}{" "}
                            <span className="text-neutral-600">({product.reviewCount})</span>
                        </span>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 flex-wrap">
                    <span
                        className={`font-bold text-white ${compact ? "text-sm" : "text-base"}`}
                    >
                        {formatPrice(
                            isFlashSale && product.flashSalePrice
                                ? product.flashSalePrice
                                : product.price
                        )}
                    </span>
                    {product.compareAtPrice &&
                        parseFloat(product.compareAtPrice) > parseFloat(product.price) && (
                            <span className="text-xs text-neutral-500 line-through">
                                {formatPrice(product.compareAtPrice)}
                            </span>
                        )}
                </div>
            </div>
        </Link>
    );
}