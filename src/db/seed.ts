import { config } from "dotenv";
import { resolve } from "path";

// Load .env.local before anything else
config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

// Verify DATABASE_URL loaded
if (!process.env.DATABASE_URL) {
  console.error("ERROR: DATABASE_URL not found in .env.local");
  console.error("Current working directory:", process.cwd());
  console.error("Make sure .env.local exists with DATABASE_URL=...");
  process.exit(1);
}

console.log("DATABASE_URL loaded:", process.env.DATABASE_URL.replace(/:([^:@]+)@/, ":***@"));

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { hashPassword } from "./auth";

const {
  users, profiles, stores, categories, products,
  productVariants, creatorProfiles, livestreams,
  carts, wallets,
} = schema;

async function seed() {
  console.log("Connecting to database...");

  const client = postgres(process.env.DATABASE_URL!, {
    prepare: false,
    ssl: process.env.DATABASE_URL!.includes("localhost") ? false : { rejectUnauthorized: false },
  });

  const db = drizzle(client, { schema, logger: false });

  console.log("Seeding database...");

  try {
    // Users
    const adminHash = await hashPassword("Admin123!");
    const merchantHash = await hashPassword("Merchant123!");
    const creatorHash = await hashPassword("Creator123!");
    const customerHash = await hashPassword("Customer123!");

    const [admin] = await db.insert(users).values({
      email: "admin@teamart.com",
      passwordHash: adminHash,
      role: "admin",
      status: "active",
      emailVerified: true,
    }).returning();

    const [merchant] = await db.insert(users).values({
      email: "merchant@teamart.com",
      passwordHash: merchantHash,
      role: "merchant",
      status: "active",
      emailVerified: true,
    }).returning();

    const [creator] = await db.insert(users).values({
      email: "creator@teamart.com",
      passwordHash: creatorHash,
      role: "creator",
      status: "active",
      emailVerified: true,
    }).returning();

    const [customer] = await db.insert(users).values({
      email: "customer@teamart.com",
      passwordHash: customerHash,
      role: "customer",
      status: "active",
      emailVerified: true,
    }).returning();

    console.log("Users created");

    // Profiles
    await db.insert(profiles).values([
      { userId: admin.id, firstName: "Admin", lastName: "User" },
      { userId: merchant.id, firstName: "John", lastName: "Merchant" },
      { userId: creator.id, firstName: "Jane", lastName: "Creator" },
      { userId: customer.id, firstName: "Bob", lastName: "Customer" },
    ]);

    console.log("Profiles created");

    // Wallets
    await db.insert(wallets).values([
      { userId: customer.id, balance: "100.00" },
      { userId: creator.id, balance: "250.00" },
    ]);

    // Categories
    const [electronics] = await db.insert(categories).values({
      name: "Electronics",
      slug: "electronics",
      icon: "💻",
      isActive: true,
      sortOrder: 1,
    }).returning();

    const [fashion] = await db.insert(categories).values({
      name: "Fashion",
      slug: "fashion",
      icon: "👗",
      isActive: true,
      sortOrder: 2,
    }).returning();

    await db.insert(categories).values({
      name: "Beauty",
      slug: "beauty",
      icon: "💄",
      isActive: true,
      sortOrder: 3,
    });

    await db.insert(categories).values({
      name: "Home & Living",
      slug: "home-living",
      icon: "🏠",
      isActive: true,
      sortOrder: 4,
    });

    await db.insert(categories).values({
      name: "Sports",
      slug: "sports",
      icon: "⚽",
      isActive: true,
      sortOrder: 5,
    });

    await db.insert(categories).values({
      name: "Food & Drinks",
      slug: "food-drinks",
      icon: "🍜",
      isActive: true,
      sortOrder: 6,
    });

    console.log("Categories created");

    // Store
    const [store] = await db.insert(stores).values({
      userId: merchant.id,
      name: "TechHub Store",
      slug: "techhub-store",
      description: "Your one-stop tech shop with premium electronics",
      status: "active",
      country: "US",
      currency: "USD",
      timezone: "America/New_York",
      contactEmail: "store@techhub.com",
      isVerified: true,
    }).returning();

    console.log("Store created");

    // Products
    const [product1] = await db.insert(products).values({
      storeId: store.id,
      categoryId: electronics.id,
      name: "Premium Wireless Headphones",
      slug: "premium-wireless-headphones",
      description: "High quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
      shortDescription: "ANC wireless headphones with 30hr battery",
      status: "active",
      isFeatured: true,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
      ]),
      totalSold: 124,
      averageRating: "4.8",
      totalReviews: 89,
    }).returning();

    await db.insert(productVariants).values([
      {
        productId: product1.id,
        sku: "PWH-001-BLK",
        name: "Black",
        price: "99.99",
        compareAtPrice: "149.99",
        stock: 50,
        attributes: JSON.stringify({ color: "Black" }),
        isDefault: true,
        isActive: true,
      },
      {
        productId: product1.id,
        sku: "PWH-001-WHT",
        name: "White",
        price: "99.99",
        compareAtPrice: "149.99",
        stock: 30,
        attributes: JSON.stringify({ color: "White" }),
        isDefault: false,
        isActive: true,
      },
    ]);

    const [product2] = await db.insert(products).values({
      storeId: store.id,
      categoryId: fashion.id,
      name: "Classic White Sneakers",
      slug: "classic-white-sneakers",
      description: "Timeless white sneakers crafted from premium leather. Perfect for everyday wear.",
      shortDescription: "Premium leather white sneakers",
      status: "active",
      isFlashSale: true,
      flashSalePrice: "49.99",
      flashSaleEndsAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      ]),
      totalSold: 89,
      averageRating: "4.6",
      totalReviews: 56,
    }).returning();

    await db.insert(productVariants).values([
      {
        productId: product2.id,
        sku: "CWS-40-WHT",
        name: "Size 40",
        price: "79.99",
        compareAtPrice: "99.99",
        stock: 10,
        attributes: JSON.stringify({ size: "40" }),
        isDefault: false,
        isActive: true,
      },
      {
        productId: product2.id,
        sku: "CWS-42-WHT",
        name: "Size 42",
        price: "79.99",
        compareAtPrice: "99.99",
        stock: 20,
        attributes: JSON.stringify({ size: "42" }),
        isDefault: true,
        isActive: true,
      },
      {
        productId: product2.id,
        sku: "CWS-44-WHT",
        name: "Size 44",
        price: "79.99",
        compareAtPrice: "99.99",
        stock: 8,
        attributes: JSON.stringify({ size: "44" }),
        isDefault: false,
        isActive: true,
      },
    ]);

    const [product3] = await db.insert(products).values({
      storeId: store.id,
      categoryId: electronics.id,
      name: "Smart Watch Pro",
      slug: "smart-watch-pro",
      description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery life.",
      shortDescription: "Smart watch with health & GPS",
      status: "active",
      isFeatured: true,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      ]),
      totalSold: 203,
      averageRating: "4.9",
      totalReviews: 142,
    }).returning();

    await db.insert(productVariants).values({
      productId: product3.id,
      sku: "SWP-001-BLK",
      name: "Black 44mm",
      price: "199.99",
      compareAtPrice: "249.99",
      stock: 25,
      attributes: JSON.stringify({ color: "Black", size: "44mm" }),
      isDefault: true,
      isActive: true,
    });

    console.log("Products created");

    // Creator profile
    const [creatorProfile] = await db.insert(creatorProfiles).values({
      userId: creator.id,
      displayName: "Jane Creator",
      username: "janecreator",
      bio: "Tech & lifestyle creator sharing the best products with my community",
      status: "active",
      isVerified: true,
      niche: JSON.stringify(["tech", "lifestyle", "fashion"]),
      followerCount: 12500,
      totalViews: 890000,
    }).returning();

    console.log("Creator profile created");

    // Livestream
    await db.insert(livestreams).values({
      creatorId: creatorProfile.id,
      storeId: store.id,
      title: "Tech Friday Live Shopping - Best Deals!",
      description: "Join me for exclusive deals on the latest tech products. Flash sales every 15 minutes!",
      status: "scheduled",
      scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
      tags: JSON.stringify(["tech", "deals", "live"]),
    });

    await db.insert(livestreams).values({
      creatorId: creatorProfile.id,
      storeId: store.id,
      title: "Fashion Haul + Try-On Session",
      description: "Trying on the latest fashion arrivals live!",
      status: "live",
      startedAt: new Date(Date.now() - 30 * 60 * 1000),
      viewerCount: 1240,
      peakViewerCount: 1890,
      tags: JSON.stringify(["fashion", "haul", "live"]),
    });

    console.log("Livestreams created");

    // Cart for customer
    await db.insert(carts).values({ userId: customer.id });

    console.log("Cart created");

    console.log("\n✅ Seed completed successfully!\n");
    console.log("─────────────────────────────────────");
    console.log("Test accounts:");
    console.log("  Admin:    admin@teamart.com    / Admin123!");
    console.log("  Merchant: merchant@teamart.com / Merchant123!");
    console.log("  Creator:  creator@teamart.com  / Creator123!");
    console.log("  Customer: customer@teamart.com / Customer123!");
    console.log("─────────────────────────────────────\n");

  } catch (error) {
    console.error("\n❌ Seed error:", error);
    throw error;
  } finally {
    await client.end();
  }

  process.exit(0);
}

seed();
