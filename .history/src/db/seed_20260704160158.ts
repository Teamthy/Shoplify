import { db } from "@/db";
import {
  users,
  profiles,
  stores,
  categories,
  products,
  creatorProfiles,
  livestreams,
  livestreamProducts,
} from "@/db/schema";
import { slugify } from "@/lib/utils";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("🌱 Seeding database...");

  // ─── Create Users ────────────────────────────────────
  const adminPassword = await bcrypt.hash("Admin123!", 12);
  const merchantPassword = await bcrypt.hash("Merchant123!", 12);
  const creatorPassword = await bcrypt.hash("Creator123!", 12);
  const customerPassword = await bcrypt.hash("Customer123!", 12);

  const [admin] = await db
    .insert(users)
    .values({
      email: "admin@teamart.com",
      passwordHash: adminPassword,
      role: "admin",
      status: "active",
      emailVerified: true,
    })
    .returning();

  const [merchant1] = await db
    .insert(users)
    .values({
      email: "merchant@teamart.com",
      passwordHash: merchantPassword,
      role: "merchant",
      status: "active",
      emailVerified: true,
    })
    .returning();

  const [merchant2] = await db
    .insert(users)
    .values({
      email: "seller@teamart.com",
      passwordHash: merchantPassword,
      role: "merchant",
      status: "active",
      emailVerified: true,
    })
    .returning();

  const [creator1] = await db
    .insert(users)
    .values({
      email: "creator@teamart.com",
      passwordHash: creatorPassword,
      role: "creator",
      status: "active",
      emailVerified: true,
    })
    .returning();

  const [creator2] = await db
    .insert(users)
    .values({
      email: "influencer@teamart.com",
      passwordHash: creatorPassword,
      role: "creator",
      status: "active",
      emailVerified: true,
    })
    .returning();

  const [customer] = await db
    .insert(users)
    .values({
      email: "customer@teamart.com",
      passwordHash: customerPassword,
      role: "customer",
      status: "active",
      emailVerified: true,
    })
    .returning();

  console.log("✅ Users created");

  // ─── Create Profiles ─────────────────────────────────
  await db.insert(profiles).values([
    { userId: admin.id, firstName: "Admin", lastName: "User", country: "US" },
    { userId: merchant1.id, firstName: "John", lastName: "Merchant", country: "US" },
    { userId: merchant2.id, firstName: "Sarah", lastName: "Seller", country: "UK" },
    { userId: creator1.id, firstName: "Alex", lastName: "Creator", country: "US" },
    { userId: creator2.id, firstName: "Mia", lastName: "Influencer", country: "CA" },
    { userId: customer.id, firstName: "Jane", lastName: "Doe", country: "US" },
  ]);

  // ─── Create Stores ───────────────────────────────────
  const [store1] = await db
    .insert(stores)
    .values({
      ownerId: merchant1.id,
      name: "TechVibe Store",
      slug: slugify("TechVibe Store"),
      description: "Premium tech gadgets and accessories",
      status: "active",
      rating: "4.8",
      totalSales: 1250,
      followersCount: 5200,
    })
    .returning();

  const [store2] = await db
    .insert(stores)
    .values({
      ownerId: merchant2.id,
      name: "StyleHaus",
      slug: slugify("StyleHaus"),
      description: "Curated fashion and lifestyle products",
      status: "active",
      rating: "4.6",
      totalSales: 890,
      followersCount: 3100,
    })
    .returning();

  console.log("✅ Stores created");

  // ─── Create Categories ───────────────────────────────
  const cats = await db
    .insert(categories)
    .values([
      { name: "Electronics", slug: "electronics", sortOrder: 1 },
      { name: "Fashion", slug: "fashion", sortOrder: 2 },
      { name: "Beauty", slug: "beauty", sortOrder: 3 },
      { name: "Home & Living", slug: "home-living", sortOrder: 4 },
      { name: "Sports", slug: "sports", sortOrder: 5 },
      { name: "Books", slug: "books", sortOrder: 6 },
      { name: "Toys", slug: "toys", sortOrder: 7 },
      { name: "Food", slug: "food", sortOrder: 8 },
    ])
    .returning();

  console.log("✅ Categories created");

  // ─── Create Products ─────────────────────────────────
  const productData = [
    {
      name: "Wireless Noise Cancelling Headphones",
      slug: "wireless-noise-cancelling-headphones-1",
      storeId: store1.id,
      categoryId: cats[0].id,
      price: "299.99",
      compareAtPrice: "399.99",
      description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality.",
      inventory: 150,
      rating: "4.8",
      reviewCount: 342,
      totalSold: 1205,
      isFeatured: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["electronics", "audio", "headphones"]),
    },
    {
      name: "Smart Watch Pro X",
      slug: "smart-watch-pro-x-2",
      storeId: store1.id,
      categoryId: cats[0].id,
      price: "199.99",
      compareAtPrice: "249.99",
      description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery life.",
      inventory: 200,
      rating: "4.7",
      reviewCount: 189,
      totalSold: 856,
      isFeatured: true,
      isFlashSale: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["electronics", "wearable", "smartwatch"]),
    },
    {
      name: "Minimalist Leather Backpack",
      slug: "minimalist-leather-backpack-3",
      storeId: store2.id,
      categoryId: cats[1].id,
      price: "89.99",
      compareAtPrice: "129.99",
      description: "Handcrafted genuine leather backpack with laptop compartment.",
      inventory: 75,
      rating: "4.9",
      reviewCount: 256,
      totalSold: 634,
      isFeatured: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["fashion", "bag", "leather"]),
    },
    {
      name: "Premium Sunglasses",
      slug: "premium-sunglasses-4",
      storeId: store2.id,
      categoryId: cats[1].id,
      price: "159.99",
      description: "UV400 polarized sunglasses with titanium frame.",
      inventory: 120,
      rating: "4.5",
      reviewCount: 98,
      totalSold: 445,
      isFeatured: false,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["fashion", "accessories", "sunglasses"]),
    },
    {
      name: "Organic Skincare Set",
      slug: "organic-skincare-set-5",
      storeId: store2.id,
      categoryId: cats[2].id,
      price: "49.99",
      compareAtPrice: "69.99",
      description: "Complete organic skincare routine with cleanser, toner, and moisturizer.",
      inventory: 300,
      rating: "4.7",
      reviewCount: 412,
      totalSold: 2100,
      isFeatured: true,
      isFlashSale: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["beauty", "skincare", "organic"]),
    },
    {
      name: "Mechanical Keyboard RGB",
      slug: "mechanical-keyboard-rgb-6",
      storeId: store1.id,
      categoryId: cats[0].id,
      price: "149.99",
      description: "Hot-swappable mechanical keyboard with per-key RGB lighting.",
      inventory: 80,
      rating: "4.6",
      reviewCount: 167,
      totalSold: 523,
      isFeatured: false,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["electronics", "keyboard", "gaming"]),
    },
    {
      name: "Ceramic Plant Pot Set",
      slug: "ceramic-plant-pot-set-7",
      storeId: store2.id,
      categoryId: cats[3].id,
      price: "34.99",
      description: "Set of 3 handcrafted ceramic pots in minimalist design.",
      inventory: 200,
      rating: "4.4",
      reviewCount: 87,
      totalSold: 312,
      isFeatured: false,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["home", "decor", "plants"]),
    },
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium-8",
      storeId: store2.id,
      categoryId: cats[4].id,
      price: "59.99",
      compareAtPrice: "79.99",
      description: "Extra thick, non-slip yoga mat with alignment marks.",
      inventory: 150,
      rating: "4.8",
      reviewCount: 203,
      totalSold: 789,
      isFeatured: false,
      isFlashSale: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["sports", "yoga", "fitness"]),
    },
    {
      name: "Portable Bluetooth Speaker",
      slug: "portable-bluetooth-speaker-9",
      storeId: store1.id,
      categoryId: cats[0].id,
      price: "79.99",
      compareAtPrice: "99.99",
      description: "Waterproof portable speaker with 20-hour battery and deep bass.",
      inventory: 250,
      rating: "4.5",
      reviewCount: 321,
      totalSold: 1567,
      isFeatured: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["electronics", "audio", "speaker"]),
    },
    {
      name: "Designer Silk Scarf",
      slug: "designer-silk-scarf-10",
      storeId: store2.id,
      categoryId: cats[1].id,
      price: "119.99",
      description: "100% Mulberry silk scarf with hand-printed design.",
      inventory: 45,
      rating: "4.9",
      reviewCount: 56,
      totalSold: 178,
      isFeatured: false,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["fashion", "accessories", "silk"]),
    },
    {
      name: "Wireless Charging Pad",
      slug: "wireless-charging-pad-11",
      storeId: store1.id,
      categoryId: cats[0].id,
      price: "39.99",
      description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
      inventory: 400,
      rating: "4.3",
      reviewCount: 145,
      totalSold: 2345,
      isFeatured: false,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["electronics", "charging", "wireless"]),
    },
    {
      name: "Aromatherapy Candle Collection",
      slug: "aromatherapy-candle-collection-12",
      storeId: store2.id,
      categoryId: cats[3].id,
      price: "44.99",
      compareAtPrice: "59.99",
      description: "Set of 4 soy wax candles with essential oils.",
      inventory: 180,
      rating: "4.7",
      reviewCount: 198,
      totalSold: 876,
      isFeatured: true,
      isFlashSale: true,
      status: "active" as const,
      images: JSON.stringify(["https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600&h=600&fit=crop"]),
      tags: JSON.stringify(["home", "candles", "aromatherapy"]),
    },
  ];

  const createdProducts = await db.insert(products).values(productData).returning();

  console.log("✅ Products created");

  // ─── Create Creator Profiles ─────────────────────────
  await db.insert(creatorProfiles).values([
    {
      userId: creator1.id,
      displayName: "Alex Tech Reviews",
      bio: "Tech enthusiast reviewing the latest gadgets daily",
      followersCount: 125000,
      totalEarnings: "15420.50",
      commissionRate: "8.5",
      isVerified: true,
      niche: "Technology",
    },
    {
      userId: creator2.id,
      displayName: "Mia Lifestyle",
      bio: "Fashion, beauty, and lifestyle content creator",
      followersCount: 89000,
      totalEarnings: "8750.00",
      commissionRate: "10.0",
      isVerified: true,
      niche: "Fashion & Beauty",
    },
  ]);

  console.log("✅ Creator profiles created");

  // ─── Create Livestreams ──────────────────────────────
  const creators = await db.select().from(creatorProfiles);

  const [ls1] = await db
    .insert(livestreams)
    .values({
      creatorId: creators[0].id,
      storeId: store1.id,
      title: "🔥 Flash Sale: Tech Deals Live!",
      description: "Exclusive deals on headphones, smartwatches and more!",
      status: "live",
      startedAt: new Date(),
      viewerPeakCount: 12500,
      totalViewers: 45000,
      totalLikes: 89000,
      totalGifts: 450,
      totalSales: "12500.00",
    })
    .returning();

  await db
    .insert(livestreams)
    .values({
      creatorId: creators[1].id,
      storeId: store2.id,
      title: "✨ Spring Fashion Haul + Try-On",
      description: "New arrivals try-on session with exclusive discounts!",
      status: "scheduled",
      scheduledAt: new Date(Date.now() + 3600000),
    });

  await db
    .insert(livestreams)
    .values({
      creatorId: creators[0].id,
      storeId: store1.id,
      title: "Unboxing: Latest Tech Gadgets",
      description: "Unboxing the newest releases from top brands",
      status: "ended",
      startedAt: new Date(Date.now() - 86400000),
      endedAt: new Date(Date.now() - 82800000),
      viewerPeakCount: 8500,
      totalViewers: 23000,
      totalLikes: 45000,
      totalGifts: 200,
      totalSales: "5600.00",
      replayUrl: "/replays/unboxing-tech-gadgets",
    });

  console.log("✅ Livestreams created");

  // ─── Link products to livestream ─────────────────────
  if (ls1 && createdProducts.length >= 11) {
    await db.insert(livestreamProducts).values([
      { livestreamId: ls1.id, productId: createdProducts[0].id, isPinned: true, sortOrder: 1 },
      { livestreamId: ls1.id, productId: createdProducts[1].id, isPinned: false, sortOrder: 2 },
      { livestreamId: ls1.id, productId: createdProducts[5].id, isPinned: false, sortOrder: 3 },
      { livestreamId: ls1.id, productId: createdProducts[8].id, isPinned: false, sortOrder: 4 },
      { livestreamId: ls1.id, productId: createdProducts[10].id, isPinned: false, sortOrder: 5 },
    ]);
  }

  console.log("✅ Livestream products linked");
  console.log("🎉 Seeding complete!");
  console.log("\n📋 Test Accounts:");
  console.log("  Admin:     admin@teamart.com / Admin123!");
  console.log("  Merchant:  merchant@teamart.com / Merchant123!");
  console.log("  Creator:   creator@teamart.com / Creator123!");
  console.log("  Customer:  customer@teamart.com / Customer123!");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  });
