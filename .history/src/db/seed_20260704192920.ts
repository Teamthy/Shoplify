import { db } from "./index";
import {
  users,
  profiles,
  stores,
  categories,
  products,
  creatorProfiles,
  livestreams,
  carts,
  wallets,
} from "./schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("🌱 Seeding database...");

  // ── Admin ──────────────────────────────────────────────────────────────────
  const [admin] = await db
    .insert(users)
    .values({
      email: "admin@teamart.com",
      passwordHash: await bcrypt.hash("Admin123!", 12),
      role: "admin",
      status: "active",
      emailVerified: true,
    })
    .returning()
    .onConflictDoNothing();

  if (admin) {
    await db
      .insert(profiles)
      .values({
        userId: admin.id,
        firstName: "Platform",
        lastName: "Admin",
        displayName: "Admin",
      })
      .onConflictDoNothing();

    await db
      .insert(wallets)
      .values({ userId: admin.id })
      .onConflictDoNothing();
  }

  // ── Merchant ───────────────────────────────────────────────────────────────
  const [merchant] = await db
    .insert(users)
    .values({
      email: "merchant@teamart.com",
      passwordHash: await bcrypt.hash("Merchant123!", 12),
      role: "merchant",
      status: "active",
      emailVerified: true,
    })
    .returning()
    .onConflictDoNothing();

  if (merchant) {
    await db
      .insert(profiles)
      .values({
        userId: merchant.id,
        firstName: "John",
        lastName: "Merchant",
        displayName: "John's Shop",
      })
      .onConflictDoNothing();
    await db
      .insert(wallets)
      .values({ userId: merchant.id })
      .onConflictDoNothing();
  }

  // ── Creator ────────────────────────────────────────────────────────────────
  const [creator] = await db
    .insert(users)
    .values({
      email: "creator@teamart.com",
      passwordHash: await bcrypt.hash("Creator123!", 12),
      role: "creator",
      status: "active",
      emailVerified: true,
    })
    .returning()
    .onConflictDoNothing();

  if (creator) {
    await db
      .insert(profiles)
      .values({
        userId: creator.id,
        firstName: "Sarah",
        lastName: "Creator",
        displayName: "Sarah Creates",
      })
      .onConflictDoNothing();
    await db
      .insert(wallets)
      .values({ userId: creator.id })
      .onConflictDoNothing();
  }

  // ── Customer ───────────────────────────────────────────────────────────────
  const [customer] = await db
    .insert(users)
    .values({
      email: "customer@teamart.com",
      passwordHash: await bcrypt.hash("Customer123!", 12),
      role: "customer",
      status: "active",
      emailVerified: true,
    })
    .returning()
    .onConflictDoNothing();

  if (customer) {
    await db
      .insert(profiles)
      .values({
        userId: customer.id,
        firstName: "Alex",
        lastName: "Customer",
        displayName: "Alex",
      })
      .onConflictDoNothing();
    await db
      .insert(wallets)
      .values({ userId: customer.id })
      .onConflictDoNothing();
    await db
      .insert(carts)
      .values({ userId: customer.id })
      .onConflictDoNothing();
  }

  // ── Categories ─────────────────────────────────────────────────────────────
  const categoryData = [
    { name: "Electronics", slug: "electronics", icon: "💻", sortOrder: 1 },
    { name: "Fashion", slug: "fashion", icon: "👗", sortOrder: 2 },
    { name: "Beauty", slug: "beauty", icon: "💄", sortOrder: 3 },
    { name: "Home & Living", slug: "home-living", icon: "🏠", sortOrder: 4 },
    { name: "Sports", slug: "sports", icon: "⚽", sortOrder: 5 },
    { name: "Food & Grocery", slug: "food-grocery", icon: "🛒", sortOrder: 6 },
    { name: "Books", slug: "books", icon: "📚", sortOrder: 7 },
    { name: "Toys & Kids", slug: "toys-kids", icon: "🧸", sortOrder: 8 },
  ];

  const insertedCategories = await db
    .insert(categories)
    .values(categoryData)
    .returning()
    .onConflictDoNothing();

  // ── Store ──────────────────────────────────────────────────────────────────
  let store = null;
  if (merchant) {
    const [s] = await db
      .insert(stores)
      .values({
        merchantId: merchant.id,
        name: "TechVibe Store",
        slug: "techvibe-store",
        description: "Premium electronics and gadgets for modern life",
        status: "active",
        verified: true,
        businessName: "TechVibe LLC",
        businessType: "retailer",
      })
      .returning()
      .onConflictDoNothing();
    store = s;
  }

  // ── Creator Profile ────────────────────────────────────────────────────────
  let creatorProfile = null;
  if (creator) {
    const [cp] = await db
      .insert(creatorProfiles)
      .values({
        userId: creator.id,
        displayName: "Sarah Creates",
        bio: "Tech enthusiast and lifestyle creator 🚀",
        followerCount: 15000,
        isVerified: true,
        affiliateCode: "SARAH10",
        commissionRate: "10",
      })
      .returning()
      .onConflictDoNothing();
    creatorProfile = cp;
  }

  // ── Products ───────────────────────────────────────────────────────────────
  if (store && insertedCategories.length > 0) {
    const electronics = insertedCategories.find((c) => c.slug === "electronics");

    const productData = [
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "ProMax Wireless Earbuds",
        slug: "promax-wireless-earbuds",
        description:
          "Premium wireless earbuds with active noise cancellation, 40-hour battery life, and crystal-clear audio quality.",
        price: "89.99",
        compareAtPrice: "129.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        ]),
        inventory: 150,
        status: "active" as const,
        isFeatured: true,
        rating: "4.8",
        reviewCount: 342,
        totalSold: 1250,
        tags: JSON.stringify(["earbuds", "wireless", "audio", "noise-canceling"]),
        affiliateCommission: "10",
      },
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "UltraSlim Laptop Stand",
        slug: "ultraslim-laptop-stand",
        description:
          "Ergonomic aluminum laptop stand with adjustable height and angle for optimal posture.",
        price: "49.99",
        compareAtPrice: "69.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800",
        ]),
        inventory: 85,
        status: "active" as const,
        isFeatured: true,
        isFlashSale: true,
        flashSalePrice: "34.99",
        flashSaleEnd: new Date(Date.now() + 24 * 60 * 60 * 1000),
        rating: "4.6",
        reviewCount: 218,
        totalSold: 890,
        tags: JSON.stringify(["laptop", "stand", "ergonomic", "workspace"]),
        affiliateCommission: "8",
      },
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "Smart Watch Pro X",
        slug: "smart-watch-pro-x",
        description:
          "Feature-packed smartwatch with health monitoring, GPS, and 7-day battery life.",
        price: "199.99",
        compareAtPrice: "279.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
        ]),
        inventory: 60,
        status: "active" as const,
        isFeatured: true,
        rating: "4.7",
        reviewCount: 156,
        totalSold: 420,
        tags: JSON.stringify(["smartwatch", "fitness", "health", "GPS"]),
        affiliateCommission: "12",
      },
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "Portable Power Bank 20000mAh",
        slug: "portable-power-bank-20000mah",
        description:
          "High-capacity power bank with fast charging support for all your devices.",
        price: "39.99",
        compareAtPrice: "59.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800",
        ]),
        inventory: 200,
        status: "active" as const,
        rating: "4.5",
        reviewCount: 89,
        totalSold: 650,
        tags: JSON.stringify(["powerbank", "charging", "portable"]),
        affiliateCommission: "8",
      },
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "4K Webcam Ultra HD",
        slug: "4k-webcam-ultra-hd",
        description:
          "Professional 4K webcam perfect for streaming, video calls, and content creation.",
        price: "129.99",
        compareAtPrice: "179.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800",
        ]),
        inventory: 45,
        status: "active" as const,
        isFlashSale: true,
        flashSalePrice: "99.99",
        flashSaleEnd: new Date(Date.now() + 12 * 60 * 60 * 1000),
        rating: "4.4",
        reviewCount: 67,
        totalSold: 230,
        tags: JSON.stringify(["webcam", "4K", "streaming", "content"]),
        affiliateCommission: "10",
      },
      {
        storeId: store.id,
        categoryId: electronics?.id,
        name: "Mechanical Gaming Keyboard",
        slug: "mechanical-gaming-keyboard",
        description:
          "RGB mechanical keyboard with tactile switches, anti-ghosting, and premium build quality.",
        price: "79.99",
        compareAtPrice: "109.99",
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800",
        ]),
        inventory: 120,
        status: "active" as const,
        isFeatured: true,
        rating: "4.9",
        reviewCount: 445,
        totalSold: 1890,
        tags: JSON.stringify(["keyboard", "gaming", "RGB", "mechanical"]),
        affiliateCommission: "9",
      },
    ];

    await db.insert(products).values(productData).onConflictDoNothing();
  }

  // ── Livestream ─────────────────────────────────────────────────────────────
  if (creatorProfile && store) {
    await db
      .insert(livestreams)
      .values({
        creatorId: creatorProfile.id,
        storeId: store.id,
        title: "Tech Deals Unboxing LIVE! 🎉",
        description: "Exclusive deals on the latest tech products!",
        thumbnail:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800",
        status: "live",
        viewerCount: 1243,
        peakViewers: 2100,
        startedAt: new Date(Date.now() - 30 * 60 * 1000),
        chatEnabled: true,
        reactionsEnabled: true,
        giftingEnabled: true,
      })
      .onConflictDoNothing();
  }

  console.log("✅ Seed complete!");
  console.log("\nTest accounts:");
  console.log("  Admin:    admin@teamart.com    / Admin123!");
  console.log("  Merchant: merchant@teamart.com / Merchant123!");
  console.log("  Creator:  creator@teamart.com  / Creator123!");
  console.log("  Customer: customer@teamart.com / Customer123!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});