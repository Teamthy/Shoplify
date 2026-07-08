import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, productVariants, stores, categories } from "@/db/schema";
import { eq, and, ilike, desc, asc, sql, inArray } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const categoryId = searchParams.get("categoryId");
    const storeId = searchParams.get("storeId");
    const featured = searchParams.get("featured");
    const flashSale = searchParams.get("flashSale");
    const sort = searchParams.get("sort") ?? "newest";
    const id = searchParams.get("id");
    const slug = searchParams.get("slug");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "20"), 100);
    const offset = (page - 1) * limit;

    // Single product by id or slug
    if (id || slug) {
      const where = id ? eq(products.id, id) : eq(products.slug, slug!);
      const [product] = await db
        .select({
          product: products,
          store: { id: stores.id, name: stores.name, slug: stores.slug, logo: stores.logo, isVerified: stores.isVerified },
          category: { id: categories.id, name: categories.name, slug: categories.slug },
        })
        .from(products)
        .leftJoin(stores, eq(stores.id, products.storeId))
        .leftJoin(categories, eq(categories.id, products.categoryId))
        .where(where)
        .limit(1);

      if (!product) {
        return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
      }

      const variants = await db
        .select()
        .from(productVariants)
        .where(eq(productVariants.productId, product.product.id));

      return NextResponse.json({ success: true, data: { ...product.product, store: product.store, category: product.category, variants } });
    }

    // List products
    const conditions = [eq(products.status, "active")];
    if (search) conditions.push(ilike(products.name, `%${search}%`));
    if (categoryId) conditions.push(eq(products.categoryId, categoryId));
    if (storeId) conditions.push(eq(products.storeId, storeId));
    if (featured === "true") conditions.push(eq(products.isFeatured, true));
    if (flashSale === "true") conditions.push(eq(products.isFlashSale, true));

    let orderBy;
    if (sort === "newest") orderBy = desc(products.createdAt);
    else if (sort === "popular") orderBy = desc(products.totalSold);
    else if (sort === "rating") orderBy = desc(products.averageRating);
    else orderBy = desc(products.createdAt);

    const rows = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        images: products.images,
        status: products.status,
        isFeatured: products.isFeatured,
        isFlashSale: products.isFlashSale,
        flashSalePrice: products.flashSalePrice,
        flashSaleEndsAt: products.flashSaleEndsAt,
        totalSold: products.totalSold,
        totalReviews: products.totalReviews,
        averageRating: products.averageRating,
        storeId: products.storeId,
        storeName: stores.name,
        categoryId: products.categoryId,
        categoryName: categories.name,
        createdAt: products.createdAt,
      })
      .from(products)
      .leftJoin(stores, eq(stores.id, products.storeId))
      .leftJoin(categories, eq(categories.id, products.categoryId))
      .where(and(...conditions))
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset);

    // Get default variant price for each product
    const productIds = rows.map((r) => r.id);
    const variants = productIds.length > 0
      ? await db
          .select({ productId: productVariants.productId, price: productVariants.price, compareAtPrice: productVariants.compareAtPrice, stock: productVariants.stock })
          .from(productVariants)
          .where(and(inArray(productVariants.productId, productIds), eq(productVariants.isDefault, true)))
      : [];

    const variantMap = new Map(variants.map((v) => [v.productId, v]));

    const data = rows.map((r) => ({
      ...r,
      price: variantMap.get(r.id)?.price ?? "0",
      compareAtPrice: variantMap.get(r.id)?.compareAtPrice ?? null,
      stock: variantMap.get(r.id)?.stock ?? 0,
    }));

    return NextResponse.json({ success: true, data, meta: { page, limit, total: data.length } });
  } catch (error) {
    console.error("Products error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
