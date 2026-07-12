import {
  pgTable,
  text,
  varchar,
  integer,
  decimal,
  boolean,
  timestamp,
  jsonb,
  uuid,
  pgEnum,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ────────────────────────────────────────────────────────────────────

export const userRoleEnum = pgEnum("user_role", [
  "customer",
  "merchant",
  "creator",
  "admin",
]);

export const userStatusEnum = pgEnum("user_status", [
  "active",
  "suspended",
  "pending",
  "banned",
]);

export const storeStatusEnum = pgEnum("store_status", [
  "active",
  "inactive",
  "pending",
  "suspended",
]);

export const productStatusEnum = pgEnum("product_status", [
  "active",
  "inactive",
  "draft",
  "archived",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "packed",
  "ready_to_ship",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
  "refunded",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "completed",
  "failed",
  "refunded",
  "cancelled",
]);

export const paymentMethodEnum = pgEnum("payment_method", [
  "stripe",
  "flutterwave",
  "paystack",
  "wallet",
  "apple_pay",
  "google_pay",
  "cash_on_delivery",
]);

export const livestreamStatusEnum = pgEnum("livestream_status", [
  "scheduled",
  "live",
  "ended",
  "cancelled",
]);

export const returnStatusEnum = pgEnum("return_status", [
  "requested",
  "approved",
  "rejected",
  "completed",
]);

export const notificationTypeEnum = pgEnum("notification_type", [
  "order",
  "livestream",
  "promotion",
  "message",
  "system",
  "affiliate",
]);

export const couponTypeEnum = pgEnum("coupon_type", [
  "percentage",
  "fixed",
  "free_shipping",
]);

export const shipmentStatusEnum = pgEnum("shipment_status", [
  "pending",
  "picked_up",
  "in_transit",
  "out_for_delivery",
  "delivered",
  "failed",
  "returned",
]);

export const campaignStatusEnum = pgEnum("campaign_status", [
  "draft",
  "active",
  "paused",
  "ended",
]);

export const messageStatusEnum = pgEnum("message_status", [
  "sent",
  "delivered",
  "read",
]);

// ─── Core Tables ──────────────────────────────────────────────────────────────

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    role: userRoleEnum("role").notNull().default("customer"),
    status: userStatusEnum("status").notNull().default("active"),
    emailVerified: boolean("email_verified").notNull().default(false),
    phone: varchar("phone", { length: 20 }),
    phoneVerified: boolean("phone_verified").notNull().default(false),
    mfaEnabled: boolean("mfa_enabled").notNull().default(false),
    mfaSecret: text("mfa_secret"),
    lastLoginAt: timestamp("last_login_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
    roleIdx: index("users_role_idx").on(table.role),
    statusIdx: index("users_status_idx").on(table.status),
  })
);

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  displayName: varchar("display_name", { length: 100 }),
  bio: text("bio"),
  avatar: text("avatar"),
  coverImage: text("cover_image"),
  location: varchar("location", { length: 200 }),
  website: varchar("website", { length: 255 }),
  socialLinks: jsonb("social_links").$type<Record<string, string>>(),
  preferences: jsonb("preferences").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token: text("token").notNull().unique(),
    deviceInfo: jsonb("device_info").$type<Record<string, string>>(),
    ipAddress: varchar("ip_address", { length: 45 }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    tokenIdx: uniqueIndex("sessions_token_idx").on(table.token),
    userIdx: index("sessions_user_idx").on(table.userId),
  })
);

export const addresses = pgTable(
  "addresses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    label: varchar("label", { length: 50 }).default("Home"),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    company: varchar("company", { length: 200 }),
    line1: text("line1").notNull(),
    line2: text("line2"),
    city: varchar("city", { length: 100 }).notNull(),
    state: varchar("state", { length: 100 }).notNull(),
    postalCode: varchar("postal_code", { length: 20 }).notNull(),
    country: varchar("country", { length: 2 }).notNull().default("US"),
    phone: varchar("phone", { length: 20 }),
    isDefault: boolean("is_default").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("addresses_user_idx").on(table.userId),
  })
);

// ─── Store & Merchant ─────────────────────────────────────────────────────────

export const stores = pgTable(
  "stores",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    merchantId: uuid("merchant_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    description: text("description"),
    logo: text("logo"),
    coverImage: text("cover_image"),
    email: varchar("email", { length: 255 }),
    phone: varchar("phone", { length: 20 }),
    website: varchar("website", { length: 255 }),
    status: storeStatusEnum("status").notNull().default("pending"),
    verified: boolean("verified").notNull().default(false),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
    reviewCount: integer("review_count").notNull().default(0),
    totalSales: integer("total_sales").notNull().default(0),
    totalRevenue: decimal("total_revenue", { precision: 12, scale: 2 }).default("0"),
    businessName: varchar("business_name", { length: 200 }),
    businessType: varchar("business_type", { length: 100 }),
    taxId: varchar("tax_id", { length: 100 }),
    bankInfo: jsonb("bank_info").$type<Record<string, string>>(),
    shippingPolicy: text("shipping_policy"),
    returnPolicy: text("return_policy"),
    socialLinks: jsonb("social_links").$type<Record<string, string>>(),
    settings: jsonb("settings").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("stores_slug_idx").on(table.slug),
    merchantIdx: index("stores_merchant_idx").on(table.merchantId),
    statusIdx: index("stores_status_idx").on(table.status),
  })
);

// ─── Categories ───────────────────────────────────────────────────────────────

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    parentId: uuid("parent_id"),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    description: text("description"),
    image: text("image"),
    icon: varchar("icon", { length: 50 }),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    productCount: integer("product_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("categories_slug_idx").on(table.slug),
    parentIdx: index("categories_parent_idx").on(table.parentId),
  })
);

// ─── Products ─────────────────────────────────────────────────────────────────

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id").references(() => categories.id, {
      onDelete: "set null",
    }),
    name: varchar("name", { length: 500 }).notNull(),
    slug: varchar("slug", { length: 500 }).notNull().unique(),
    description: text("description"),
    shortDescription: text("short_description"),
    sku: varchar("sku", { length: 100 }),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
    cost: decimal("cost", { precision: 10, scale: 2 }),
    images: jsonb("images").$type<string[]>().default([]),
    video: text("video"),
    tags: jsonb("tags").$type<string[]>().default([]),
    specifications: jsonb("specifications").$type<Record<string, string>>(),
    inventory: integer("inventory").notNull().default(0),
    lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
    weight: decimal("weight", { precision: 8, scale: 3 }),
    dimensions: jsonb("dimensions").$type<{
      length: number;
      width: number;
      height: number;
    }>(),
    status: productStatusEnum("status").notNull().default("draft"),
    isFeatured: boolean("is_featured").notNull().default(false),
    isFlashSale: boolean("is_flash_sale").notNull().default(false),
    flashSalePrice: decimal("flash_sale_price", { precision: 10, scale: 2 }),
    flashSaleEnd: timestamp("flash_sale_end"),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
    reviewCount: integer("review_count").notNull().default(0),
    totalSold: integer("total_sold").notNull().default(0),
    totalViews: integer("total_views").notNull().default(0),
    affiliateCommission: decimal("affiliate_commission", {
      precision: 5,
      scale: 2,
    }),
    shippingClass: varchar("shipping_class", { length: 50 }),
    metaTitle: varchar("meta_title", { length: 255 }),
    metaDescription: text("meta_description"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("products_slug_idx").on(table.slug),
    storeIdx: index("products_store_idx").on(table.storeId),
    categoryIdx: index("products_category_idx").on(table.categoryId),
    statusIdx: index("products_status_idx").on(table.status),
    featuredIdx: index("products_featured_idx").on(table.isFeatured),
    flashSaleIdx: index("products_flash_sale_idx").on(table.isFlashSale),
  })
);

export const productVariants = pgTable(
  "product_variants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 200 }).notNull(),
    sku: varchar("sku", { length: 100 }),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
    inventory: integer("inventory").notNull().default(0),
    image: text("image"),
    attributes: jsonb("attributes")
      .$type<Record<string, string>>()
      .notNull()
      .default({}),
    isDefault: boolean("is_default").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("variants_product_idx").on(table.productId),
  })
);

// ─── Orders ───────────────────────────────────────────────────────────────────

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderNumber: varchar("order_number", { length: 20 }).notNull().unique(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => users.id),
    status: orderStatusEnum("status").notNull().default("pending"),
    subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
    shippingCost: decimal("shipping_cost", { precision: 10, scale: 2 }).notNull().default("0"),
    tax: decimal("tax", { precision: 10, scale: 2 }).notNull().default("0"),
    discount: decimal("discount", { precision: 10, scale: 2 }).notNull().default("0"),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    shippingAddress: jsonb("shipping_address")
      .$type<{
        firstName: string;
        lastName: string;
        line1: string;
        line2?: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
        phone?: string;
      }>()
      .notNull(),
    billingAddress: jsonb("billing_address").$type<{
      firstName: string;
      lastName: string;
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    }>(),
    couponId: uuid("coupon_id"),
    couponDiscount: decimal("coupon_discount", { precision: 10, scale: 2 }),
    affiliateId: uuid("affiliate_id"),
    notes: text("notes"),
    internalNotes: text("internal_notes"),
    cancelReason: text("cancel_reason"),
    refundAmount: decimal("refund_amount", { precision: 10, scale: 2 }),
    deliveredAt: timestamp("delivered_at"),
    cancelledAt: timestamp("cancelled_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderNumberIdx: uniqueIndex("orders_number_idx").on(table.orderNumber),
    customerIdx: index("orders_customer_idx").on(table.customerId),
    statusIdx: index("orders_status_idx").on(table.status),
    createdAtIdx: index("orders_created_at_idx").on(table.createdAt),
  })
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    variantId: uuid("variant_id"),
    storeId: uuid("store_id").references(() => stores.id, {
      onDelete: "set null",
    }),
    name: varchar("name", { length: 500 }).notNull(),
    sku: varchar("sku", { length: 100 }),
    image: text("image"),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    quantity: integer("quantity").notNull(),
    subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
    affiliateCommission: decimal("affiliate_commission", {
      precision: 10,
      scale: 2,
    }),
    attributes: jsonb("attributes").$type<Record<string, string>>(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("order_items_order_idx").on(table.orderId),
    storeIdx: index("order_items_store_idx").on(table.storeId),
  })
);

export const orderTimeline = pgTable("order_timeline", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 50 }).notNull(),
  message: text("message"),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Payments ─────────────────────────────────────────────────────────────────

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    method: paymentMethodEnum("method").notNull(),
    status: paymentStatusEnum("status").notNull().default("pending"),
    providerRef: varchar("provider_ref", { length: 255 }),
    providerData: jsonb("provider_data").$type<Record<string, unknown>>(),
    failureReason: text("failure_reason"),
    refundedAmount: decimal("refunded_amount", { precision: 10, scale: 2 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("payments_order_idx").on(table.orderId),
  })
);

// ─── Shipments ────────────────────────────────────────────────────────────────

export const shipments = pgTable(
  "shipments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    carrier: varchar("carrier", { length: 100 }),
    trackingNumber: varchar("tracking_number", { length: 200 }),
    trackingUrl: text("tracking_url"),
    status: shipmentStatusEnum("status").notNull().default("pending"),
    estimatedDelivery: timestamp("estimated_delivery"),
    shippedAt: timestamp("shipped_at"),
    deliveredAt: timestamp("delivered_at"),
    label: text("label"),
    events: jsonb("events")
      .$type<
        Array<{
          status: string;
          message: string;
          location?: string;
          timestamp: string;
        }>
      >()
      .default([]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("shipments_order_idx").on(table.orderId),
  })
);

// ─── Returns ──────────────────────────────────────────────────────────────────

export const returns = pgTable(
  "returns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => users.id),
    status: returnStatusEnum("status").notNull().default("requested"),
    reason: text("reason").notNull(),
    description: text("description"),
    evidence: jsonb("evidence").$type<string[]>().default([]),
    refundAmount: decimal("refund_amount", { precision: 10, scale: 2 }),
    resolution: text("resolution"),
    resolvedAt: timestamp("resolved_at"),
    resolvedBy: uuid("resolved_by"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("returns_order_idx").on(table.orderId),
    customerIdx: index("returns_customer_idx").on(table.customerId),
  })
);

// ─── Coupons ──────────────────────────────────────────────────────────────────

export const coupons = pgTable(
  "coupons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id").references(() => stores.id, {
      onDelete: "cascade",
    }),
    code: varchar("code", { length: 50 }).notNull().unique(),
    type: couponTypeEnum("type").notNull(),
    value: decimal("value", { precision: 10, scale: 2 }).notNull(),
    minOrderAmount: decimal("min_order_amount", { precision: 10, scale: 2 }),
    maxDiscount: decimal("max_discount", { precision: 10, scale: 2 }),
    usageLimit: integer("usage_limit"),
    usageCount: integer("usage_count").notNull().default(0),
    perUserLimit: integer("per_user_limit").notNull().default(1),
    isActive: boolean("is_active").notNull().default(true),
    startsAt: timestamp("starts_at"),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    codeIdx: uniqueIndex("coupons_code_idx").on(table.code),
    storeIdx: index("coupons_store_idx").on(table.storeId),
  })
);

// ─── Cart ─────────────────────────────────────────────────────────────────────

export const carts = pgTable(
  "carts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" })
      .unique(),
    couponId: uuid("coupon_id"),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: uniqueIndex("carts_user_idx").on(table.userId),
  })
);

export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    cartId: uuid("cart_id")
      .notNull()
      .references(() => carts.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    variantId: uuid("variant_id"),
    quantity: integer("quantity").notNull().default(1),
    addedAt: timestamp("added_at").notNull().defaultNow(),
  },
  (table) => ({
    cartIdx: index("cart_items_cart_idx").on(table.cartId),
    productIdx: index("cart_items_product_idx").on(table.productId),
  })
);

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    rating: integer("rating").notNull(),
    title: varchar("title", { length: 255 }),
    body: text("body"),
    images: jsonb("images").$type<string[]>().default([]),
    videos: jsonb("videos").$type<string[]>().default([]),
    isVerified: boolean("is_verified").notNull().default(false),
    isApproved: boolean("is_approved").notNull().default(true),
    helpfulCount: integer("helpful_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("reviews_product_idx").on(table.productId),
    userIdx: index("reviews_user_idx").on(table.userId),
  })
);

// ─── Creator & Affiliate ──────────────────────────────────────────────────────

export const creatorProfiles = pgTable(
  "creator_profiles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" })
      .unique(),
    displayName: varchar("display_name", { length: 100 }).notNull(),
    bio: text("bio"),
    avatar: text("avatar"),
    coverImage: text("cover_image"),
    category: varchar("category", { length: 100 }),
    tags: jsonb("tags").$type<string[]>().default([]),
    followerCount: integer("follower_count").notNull().default(0),
    followingCount: integer("following_count").notNull().default(0),
    totalEarnings: decimal("total_earnings", { precision: 12, scale: 2 }).default("0"),
    pendingEarnings: decimal("pending_earnings", { precision: 12, scale: 2 }).default("0"),
    totalLivestreams: integer("total_livestreams").notNull().default(0),
    totalViews: integer("total_views").notNull().default(0),
    isVerified: boolean("is_verified").notNull().default(false),
    affiliateCode: varchar("affiliate_code", { length: 20 }).unique(),
    commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).default("10"),
    socialLinks: jsonb("social_links").$type<Record<string, string>>(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: uniqueIndex("creator_profiles_user_idx").on(table.userId),
    affiliateCodeIdx: uniqueIndex("creator_profiles_affiliate_code_idx").on(
      table.affiliateCode
    ),
  })
);

export const follows = pgTable(
  "follows",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    followerId: uuid("follower_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    followingId: uuid("following_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    followerIdx: index("follows_follower_idx").on(table.followerId),
    followingIdx: index("follows_following_idx").on(table.followingId),
  })
);

export const affiliateLinks = pgTable(
  "affiliate_links",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    campaignId: uuid("campaign_id"),
    code: varchar("code", { length: 20 }).notNull().unique(),
    clicks: integer("clicks").notNull().default(0),
    conversions: integer("conversions").notNull().default(0),
    earnings: decimal("earnings", { precision: 12, scale: 2 }).default("0"),
    commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    codeIdx: uniqueIndex("affiliate_links_code_idx").on(table.code),
    creatorIdx: index("affiliate_links_creator_idx").on(table.creatorId),
  })
);

export const affiliateEarnings = pgTable(
  "affiliate_earnings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id),
    orderId: uuid("order_id").references(() => orders.id),
    orderItemId: uuid("order_item_id"),
    affiliateLinkId: uuid("affiliate_link_id"),
    amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
    status: varchar("status", { length: 20 }).notNull().default("pending"),
    paidAt: timestamp("paid_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("affiliate_earnings_creator_idx").on(table.creatorId),
  })
);

// ─── Campaigns ────────────────────────────────────────────────────────────────

export const campaigns = pgTable(
  "campaigns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description"),
    status: campaignStatusEnum("status").notNull().default("draft"),
    budget: decimal("budget", { precision: 12, scale: 2 }),
    spent: decimal("spent", { precision: 12, scale: 2 }).default("0"),
    commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).notNull(),
    productIds: jsonb("product_ids").$type<string[]>().default([]),
    requirements: text("requirements"),
    startsAt: timestamp("starts_at"),
    endsAt: timestamp("ends_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    storeIdx: index("campaigns_store_idx").on(table.storeId),
    statusIdx: index("campaigns_status_idx").on(table.status),
  })
);

export const campaignCreators = pgTable("campaign_creators", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaigns.id, { onDelete: "cascade" }),
  creatorId: uuid("creator_id")
    .notNull()
    .references(() => creatorProfiles.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 20 }).notNull().default("invited"),
  earnings: decimal("earnings", { precision: 12, scale: 2 }).default("0"),
  joinedAt: timestamp("joined_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Livestreams ──────────────────────────────────────────────────────────────

export const livestreams = pgTable(
  "livestreams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id),
    storeId: uuid("store_id").references(() => stores.id, {
      onDelete: "set null",
    }),
    title: varchar("title", { length: 300 }).notNull(),
    description: text("description"),
    thumbnail: text("thumbnail"),
    streamKey: varchar("stream_key", { length: 100 }),
    streamUrl: text("stream_url"),
    playbackUrl: text("playback_url"),
    status: livestreamStatusEnum("status").notNull().default("scheduled"),
    viewerCount: integer("viewer_count").notNull().default(0),
    peakViewers: integer("peak_viewers").notNull().default(0),
    totalViewers: integer("total_viewers").notNull().default(0),
    chatEnabled: boolean("chat_enabled").notNull().default(true),
    reactionsEnabled: boolean("reactions_enabled").notNull().default(true),
    giftingEnabled: boolean("gifting_enabled").notNull().default(true),
    scheduledAt: timestamp("scheduled_at"),
    startedAt: timestamp("started_at"),
    endedAt: timestamp("ended_at"),
    duration: integer("duration"),
    replayUrl: text("replay_url"),
    totalSales: decimal("total_sales", { precision: 12, scale: 2 }).default("0"),
    totalOrders: integer("total_orders").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("livestreams_creator_idx").on(table.creatorId),
    statusIdx: index("livestreams_status_idx").on(table.status),
  })
);

export const livestreamProducts = pgTable(
  "livestream_products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    livestreamId: uuid("livestream_id")
      .notNull()
      .references(() => livestreams.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    isPinned: boolean("is_pinned").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    specialPrice: decimal("special_price", { precision: 10, scale: 2 }),
    addedAt: timestamp("added_at").notNull().defaultNow(),
  },
  (table) => ({
    livestreamIdx: index("ls_products_livestream_idx").on(table.livestreamId),
  })
);

export const livestreamChats = pgTable(
  "livestream_chats",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    livestreamId: uuid("livestream_id")
      .notNull()
      .references(() => livestreams.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    message: text("message").notNull(),
    type: varchar("type", { length: 20 }).notNull().default("message"),
    isDeleted: boolean("is_deleted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    livestreamIdx: index("ls_chats_livestream_idx").on(table.livestreamId),
    createdAtIdx: index("ls_chats_created_at_idx").on(table.createdAt),
  })
);

export const livestreamGifts = pgTable("livestream_gifts", {
  id: uuid("id").primaryKey().defaultRandom(),
  livestreamId: uuid("livestream_id")
    .notNull()
    .references(() => livestreams.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  giftType: varchar("gift_type", { length: 50 }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Messaging ────────────────────────────────────────────────────────────────

export const conversations = pgTable(
  "conversations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    participantIds: jsonb("participant_ids")
      .$type<string[]>()
      .notNull()
      .default([]),
    lastMessage: text("last_message"),
    lastMessageAt: timestamp("last_message_at"),
    unreadCounts: jsonb("unread_counts")
      .$type<Record<string, number>>()
      .default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    lastMessageAtIdx: index("conversations_last_message_at_idx").on(
      table.lastMessageAt
    ),
  })
);

export const messages = pgTable(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    senderId: uuid("sender_id")
      .notNull()
      .references(() => users.id),
    content: text("content").notNull(),
    type: varchar("type", { length: 20 }).notNull().default("text"),
    attachments: jsonb("attachments").$type<string[]>().default([]),
    status: messageStatusEnum("status").notNull().default("sent"),
    isDeleted: boolean("is_deleted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    conversationIdx: index("messages_conversation_idx").on(table.conversationId),
    senderIdx: index("messages_sender_idx").on(table.senderId),
    createdAtIdx: index("messages_created_at_idx").on(table.createdAt),
  })
);

// ─── Notifications ────────────────────────────────────────────────────────────

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: notificationTypeEnum("type").notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    message: text("message").notNull(),
    data: jsonb("data").$type<Record<string, unknown>>(),
    isRead: boolean("is_read").notNull().default(false),
    readAt: timestamp("read_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("notifications_user_idx").on(table.userId),
    isReadIdx: index("notifications_is_read_idx").on(table.isRead),
    createdAtIdx: index("notifications_created_at_idx").on(table.createdAt),
  })
);

// ─── Wishlists ────────────────────────────────────────────────────────────────

export const wishlists = pgTable(
  "wishlists",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    addedAt: timestamp("added_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("wishlists_user_idx").on(table.userId),
    productIdx: index("wishlists_product_idx").on(table.productId),
  })
);

// ─── Analytics ────────────────────────────────────────────────────────────────

export const analyticsEvents = pgTable(
  "analytics_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id"),
    sessionId: varchar("session_id", { length: 100 }),
    event: varchar("event", { length: 100 }).notNull(),
    entityType: varchar("entity_type", { length: 50 }),
    entityId: uuid("entity_id"),
    properties: jsonb("properties").$type<Record<string, unknown>>(),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    eventIdx: index("analytics_event_idx").on(table.event),
    entityIdx: index("analytics_entity_idx").on(table.entityType, table.entityId),
    createdAtIdx: index("analytics_created_at_idx").on(table.createdAt),
  })
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id),
    action: varchar("action", { length: 100 }).notNull(),
    entityType: varchar("entity_type", { length: 50 }),
    entityId: uuid("entity_id"),
    oldData: jsonb("old_data").$type<Record<string, unknown>>(),
    newData: jsonb("new_data").$type<Record<string, unknown>>(),
    ipAddress: varchar("ip_address", { length: 45 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("audit_logs_user_idx").on(table.userId),
    actionIdx: index("audit_logs_action_idx").on(table.action),
    createdAtIdx: index("audit_logs_created_at_idx").on(table.createdAt),
  })
);

// ─── Wallets ──────────────────────────────────────────────────────────────────

export const wallets = pgTable("wallets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  balance: decimal("balance", { precision: 12, scale: 2 }).notNull().default("0"),
  pendingBalance: decimal("pending_balance", { precision: 12, scale: 2 }).notNull().default("0"),
  currency: varchar("currency", { length: 3 }).notNull().default("USD"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const walletTransactions = pgTable(
  "wallet_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    walletId: uuid("wallet_id")
      .notNull()
      .references(() => wallets.id),
    type: varchar("type", { length: 20 }).notNull(),
    amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
    balance: decimal("balance", { precision: 10, scale: 2 }).notNull(),
    description: varchar("description", { length: 255 }),
    reference: varchar("reference", { length: 100 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    walletIdx: index("wallet_tx_wallet_idx").on(table.walletId),
    createdAtIdx: index("wallet_tx_created_at_idx").on(table.createdAt),
  })
);

// ─── Video Feed ───────────────────────────────────────────────────────────────

export const feedVideos = pgTable(
  "feed_videos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id),
    storeId: uuid("store_id").references(() => stores.id),
    title: varchar("title", { length: 300 }),
    description: text("description"),
    videoUrl: text("video_url").notNull(),
    thumbnailUrl: text("thumbnail_url"),
    duration: integer("duration"),
    pinnedProductIds: jsonb("pinned_product_ids").$type<string[]>().default([]),
    tags: jsonb("tags").$type<string[]>().default([]),
    likeCount: integer("like_count").notNull().default(0),
    commentCount: integer("comment_count").notNull().default(0),
    shareCount: integer("share_count").notNull().default(0),
    viewCount: integer("view_count").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("feed_videos_creator_idx").on(table.creatorId),
    createdAtIdx: index("feed_videos_created_at_idx").on(table.createdAt),
  })
);

// ─── Relations ────────────────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, { fields: [users.id], references: [profiles.userId] }),
  stores: many(stores),
  orders: many(orders),
  sessions: many(sessions),
  notifications: many(notifications),
  wishlist: many(wishlists),
  wallet: one(wallets, { fields: [users.id], references: [wallets.userId] }),
  creatorProfile: one(creatorProfiles, {
    fields: [users.id],
    references: [creatorProfiles.userId],
  }),
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
  merchant: one(users, {
    fields: [stores.merchantId],
    references: [users.id],
  }),
  products: many(products),
  campaigns: many(campaigns),
  coupons: many(coupons),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  store: one(stores, { fields: [products.storeId], references: [stores.id] }),
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  variants: many(productVariants),
  reviews: many(reviews),
  wishlists: many(wishlists),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(users, {
    fields: [orders.customerId],
    references: [users.id],
  }),
  items: many(orderItems),
  payment: one(payments, {
    fields: [orders.id],
    references: [payments.orderId],
  }),
  shipment: one(shipments, {
    fields: [orders.id],
    references: [shipments.orderId],
  }),
  timeline: many(orderTimeline),
}));

export const livestreamsRelations = relations(livestreams, ({ one, many }) => ({
  creator: one(creatorProfiles, {
    fields: [livestreams.creatorId],
    references: [creatorProfiles.id],
  }),
  store: one(stores, {
    fields: [livestreams.storeId],
    references: [stores.id],
  }),
  products: many(livestreamProducts),
  chats: many(livestreamChats),
  gifts: many(livestreamGifts),
}));

// ─── Type Exports ─────────────────────────────────────────────────────────────

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Profile = typeof profiles.$inferSelect;
export type Store = typeof stores.$inferSelect;
export type Product = typeof products.$inferSelect;
export type ProductVariant = typeof productVariants.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Payment = typeof payments.$inferSelect;
export type Shipment = typeof shipments.$inferSelect;
export type Return = typeof returns.$inferSelect;
export type Coupon = typeof coupons.$inferSelect;
export type Cart = typeof carts.$inferSelect;
export type CartItem = typeof cartItems.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type CreatorProfile = typeof creatorProfiles.$inferSelect;
export type Livestream = typeof livestreams.$inferSelect;
export type LivestreamChat = typeof livestreamChats.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type Wishlist = typeof wishlists.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Campaign = typeof campaigns.$inferSelect;
export type AffiliateLink = typeof affiliateLinks.$inferSelect;
export type FeedVideo = typeof feedVideos.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;