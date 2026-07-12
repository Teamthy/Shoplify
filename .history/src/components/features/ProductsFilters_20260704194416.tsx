import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq, and, ilike, or, desc, asc } from "drizzle-orm";
import { sql } from "drizzle-orm";
import { SlidersHorizontal, Search } from "lucide-react";
import ProductCard from "@/components/features/ProductCard";
import ProductFilters from "@/components/features/ProductFilters";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{
        search?: string;
        category?: string;
        sort?: string;
        featured?: string;
        flashSale?: string;
        page?: string;
    }>;
}

export default async function ProductsPage({ searchParams }: Props) {
    const params = await searchParams;
    const search = params.search || "";
    const category = params.category || "";
    const sort = params.sort || "newest";
    const featured = params.featured === "true";
    const flashSale = params.flashSale === "true";
    const page = parseInt(params.page || "1");
    const limit = 20;
    const offset = (page - 1) * limit;

    const conditions: any[] = [eq(products.status, "active")];

    if (search) {
        conditions.push(
            or(
                ilike(products.name, `%${search}%`),
                ilike(products.description, `%${search}%`)
            )
        );
    }
    if (category) conditions.push(eq(products.categoryId, category));
    if (featured) conditions.push(eq(products.isFeatured, true));
    if (flashSale) conditions.push(eq(products.isFlashSale, true));

    let orderByClause: any = desc(products.createdAt);
    if (sort === "price_asc") orderByClause = asc(products.price);
    else if (sort === "price_desc") orderByClause = desc(products.price);
    else if (sort === "rating") orderByClause = desc(products.rating);
    else if (sort === "popular") orderByClause = desc(products.totalSold);

    const [allProducts, allCategories] = await Promise.all([
        db
            .select()
            .from(products)
            .where(and(...conditions))
            .orderBy(orderByClause)
            .limit(limit)
            .offset(offset),
        db.select().from(categories).where(eq(categories.isActive, true)),
    ]);

    const totalCount = allProducts.length;
    const hasMore = totalCount === limit;

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold">
                        {search
                            ? `Results for "${search}"`
                            : flashSale
                                ? "⚡ Flash Sales"
                                : featured
                                    ? "Featured Products"
                                    : "All Products"}
                    </h1>
                    {totalCount > 0 && (
                        <p className="text-neutral-500 text-sm mt-1">
                            {totalCount}
                            {hasMore ? "+" : ""} products
                        </p>
                    )}
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Filters Sidebar */}
                <aside className="w-full md:w-56 flex-shrink-0">
                    <ProductFilters
                        categories={allCategories}
                        currentCategory={category}
                        currentSort={sort}
                        currentSearch={search}
                    />
                </aside>

                {/* Products Grid */}
                <div className="flex-1">
                    {allProducts.length === 0 ? (
                        <div className="empty-state">
                            <Search className="empty-state-icon" />
                            <h3 className="text-lg font-semibold mb-2">No products found</h3>
                            <p className="text-neutral-500 text-sm">
                                {search
                                    ? `No results for "${search}". Try a different search.`
                                    : "No products match your filters."}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {allProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}