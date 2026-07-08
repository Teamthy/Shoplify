import {
  pgTable,
  uuid,
  text,
  varchar,
  integer,
  decimal,
  boolean,
  timestamp,
  jsonb,
  index,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ────────────────────────────────────────────────────────

export const userRoleEnum = pgEnum("user_role", [
  "customer",
  "merchant",
  "creator",
  "admin",
  "superadmin",
]);

export const userStatusEnum = pgEnum("user_status", [
  "active",
  "inactive",
  "suspended",
  "banned",
  "pending_verification",
]);

export const storeStatusEnum = pgEnum("store_status", [
  "pending",
  "active",
  "suspended",
  "closed",
]);

export const productStatusEnum = pgEnum("product_status", [
  "draft",
  "active",
  "archived",
  "out_of_stock",
]);

export const productConditionEnum = pgEnum("product_condition", [
  "new",
  "used",
  "refurbished",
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
  "paid",
  "failed",
  "refunded",
  "partially_refunded",
]);

export const paymentProviderEnum = pgEnum("payment_provider", [
  "stripe",
  "flutterwave",
  "paystack",
  "wallet",
]);

export const shipmentStatusEnum = pgEnum("shipment_status", [
  "pending",
  "label_created",
  "picked_up",
  "in_transit",
  "out_for_delivery",
  "delivered",
  "failed",
  "returned",
]);

export const returnStatusEnum = pgEnum("return_status", [
  "requested",
  "approved",
  "rejected",
  "items_received",
  "refund_initiated",
  "refunded",
  "replacement_sent",
]);

export const returnReasonEnum = pgEnum("return_reason", [
  "defective",
  "not_as_described",
  "wrong_item",
  "changed_mind",
  "damaged_in_shipping",
  "missing_parts",
  "other",
]);

export const reviewStatusEnum = pgEnum("review_status", [
  "pending",
  "approved",
  "rejected",
  "flagged",
]);

export const creatorStatusEnum = pgEnum("creator_status", [
  "pending",
  "active",
  "suspended",
  "inactive",
]);

export const livestreamStatusEnum = pgEnum("livestream_status", [
  "scheduled",
  "live",
  "ended",
  "cancelled",
]);

export const discountTypeEnum = pgEnum("discount_type", [
  "percentage",
  "fixed",
  "free_shipping",
  "buy_x_get_y",
]);

export const notificationTypeEnum = pgEnum("notification_type", [
  "order_placed",
  "order_confirmed",
  "order_shipped",
  "order_delivered",
  "order_cancelled",
  "return_approved",
  "refund_processed",
  "new_message",
  "new_follower",
  "livestream_started",
  "flash_sale",
  "campaign_invitation",
  "affiliate_earning",
  "review_request",
  "price_drop",
  "back_in_stock",
  "system",
]);

export const kycStatusEnum = pgEnum("kyc_status", [
  "not_started",
  "pending",
  "approved",
  "rejected",
]);

export const campaignStatusEnum = pgEnum("campaign_status", [
  "draft",
  "active",
  "paused",
  "ended",
]);

// ─── Users ────────────────────────────────────────────────────────

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    phone: varchar("phone", { length: 20 }),
    passwordHash: text("password_hash").notNull(),
    role: userRoleEnum("role").notNull().default("customer"),
    status: userStatusEnum("status").notNull().default("pending_verification"),
    emailVerified: boolean("email_verified").notNull().default(false),
    phoneVerified: boolean("phone_verified").notNull().default(false),
    mfaEnabled: boolean("mfa_enabled").notNull().default(false),
    mfaSecret: text("mfa_secret"),
    lastLoginAt: timestamp("last_login_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
    phoneIdx: index("users_phone_idx").on(table.phone),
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
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  displayName: varchar("display_name", { length: 100 }),
  avatar: text("avatar"),
  bio: text("bio"),
  dateOfBirth: timestamp("date_of_birth"),
  gender: varchar("gender", { length: 30 }),
  country: varchar("country", { length: 2 }),
  language: varchar("language", { length: 10 }).default("en"),
  currency: varchar("currency", { length: 3 }).default("USD"),
  timezone: varchar("timezone", { length: 50 }),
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
    deviceName: varchar("device_name", { length: 255 }),
    deviceType: varchar("device_type", { length: 50 }),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: text("user_agent"),
    lastActiveAt: timestamp("last_active_at").notNull().defaultNow(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    tokenIdx: uniqueIndex("sessions_token_idx").on(table.token),
    userIdx: index("sessions_user_idx").on(table.userId),
    expiresIdx: index("sessions_expires_idx").on(table.expiresAt),
  })
);

export const userAddresses = pgTable(
  "user_addresses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    label: varchar("label", { length: 50 }).notNull().default("Home"),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    addressLine1: text("address_line1").notNull(),
    addressLine2: text("address_line2"),
    city: varchar("city", { length: 100 }).notNull(),
    state: varchar("state", { length: 100 }).notNull(),
    postalCode: varchar("postal_code", { length: 20 }).notNull(),
    country: varchar("country", { length: 2 }).notNull(),
    isDefault: boolean("is_default").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("user_addresses_user_idx").on(table.userId),
  })
);

export const wallets = pgTable("wallets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  balance: decimal("balance", { precision: 12, scale: 2 }).notNull().default("0"),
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
      .references(() => wallets.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 10 }).notNull(),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    description: text("description").notNull(),
    reference: varchar("reference", { length: 255 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    walletIdx: index("wallet_transactions_wallet_idx").on(table.walletId),
  })
);

export const otpCodes = pgTable(
  "otp_codes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    code: varchar("code", { length: 10 }).notNull(),
    type: varchar("type", { length: 50 }).notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    usedAt: timestamp("used_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userTypeIdx: index("otp_user_type_idx").on(table.userId, table.type),
  })
);

export const passwordResets = pgTable("password_resets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── KYC ──────────────────────────────────────────────────────────

export const kycSubmissions = pgTable("kyc_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  status: kycStatusEnum("status").notNull().default("not_started"),
  documentType: varchar("document_type", { length: 50 }),
  documentNumber: varchar("document_number", { length: 100 }),
  documentFront: text("document_front"),
  documentBack: text("document_back"),
  selfie: text("selfie"),
  businessName: varchar("business_name", { length: 255 }),
  businessRegistrationNumber: varchar("business_registration_number", { length: 100 }),
  businessDocument: text("business_document"),
  taxId: varchar("tax_id", { length: 100 }),
  reviewedBy: uuid("reviewed_by"),
  reviewedAt: timestamp("reviewed_at"),
  rejectionReason: text("rejection_reason"),
  submittedAt: timestamp("submitted_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Tenants ──────────────────────────────────────────────────────

export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  domain: varchar("domain", { length: 255 }),
  plan: varchar("plan", { length: 50 }).notNull().default("free"),
  settings: jsonb("settings"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Stores ───────────────────────────────────────────────────────

export const stores = pgTable(
  "stores",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tenantId: uuid("tenant_id").references(() => tenants.id),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description"),
    logo: text("logo"),
    banner: text("banner"),
    status: storeStatusEnum("status").notNull().default("pending"),
    plan: varchar("plan", { length: 50 }).notNull().default("free"),
    country: varchar("country", { length: 2 }).notNull().default("US"),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    timezone: varchar("timezone", { length: 50 }).notNull().default("UTC"),
    contactEmail: varchar("contact_email", { length: 255 }),
    contactPhone: varchar("contact_phone", { length: 20 }),
    website: text("website"),
    socialLinks: jsonb("social_links"),
    categories: jsonb("categories"),
    address: jsonb("address"),
    settings: jsonb("settings").notNull().default({}),
    isVerified: boolean("is_verified").notNull().default(false),
    followerCount: integer("follower_count").notNull().default(0),
    totalRevenue: decimal("total_revenue", { precision: 14, scale: 2 }).notNull().default("0"),
    totalOrders: integer("total_orders").notNull().default(0),
    averageRating: decimal("average_rating", { precision: 3, scale: 2 }).notNull().default("0"),
    totalReviews: integer("total_reviews").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("stores_slug_idx").on(table.slug),
    userIdx: index("stores_user_idx").on(table.userId),
    statusIdx: index("stores_status_idx").on(table.status),
  })
);

export const storeFollows = pgTable(
  "store_follows",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueFollow: uniqueIndex("store_follows_unique").on(table.userId, table.storeId),
  })
);

// ─── Categories ───────────────────────────────────────────────────

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description"),
    icon: text("icon"),
    image: text("image"),
    parentId: uuid("parent_id"),
    isActive: boolean("is_active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    productCount: integer("product_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("categories_slug_idx").on(table.slug),
    parentIdx: index("categories_parent_idx").on(table.parentId),
  })
);

// ─── Products ─────────────────────────────────────────────────────

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id").references(() => categories.id),
    name: varchar("name", { length: 500 }).notNull(),
    slug: varchar("slug", { length: 500 }).notNull(),
    description: text("description"),
    shortDescription: text("short_description"),
    status: productStatusEnum("status").notNull().default("draft"),
    condition: productConditionEnum("condition").notNull().default("new"),
    isFeatured: boolean("is_featured").notNull().default(false),
    isFlashSale: boolean("is_flash_sale").notNull().default(false),
    flashSalePrice: decimal("flash_sale_price", { precision: 12, scale: 2 }),
    flashSaleEndsAt: timestamp("flash_sale_ends_at"),
    tags: jsonb("tags").notNull().default([]),
    images: jsonb("images").notNull().default([]),
    weight: decimal("weight", { precision: 8, scale: 3 }),
    dimensions: jsonb("dimensions"),
    specifications: jsonb("specifications"),
    totalSold: integer("total_sold").notNull().default(0),
    totalReviews: integer("total_reviews").notNull().default(0),
    averageRating: decimal("average_rating", { precision: 3, scale: 2 }).notNull().default("0"),
    viewCount: integer("view_count").notNull().default(0),
    wishlistCount: integer("wishlist_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    storeIdx: index("products_store_idx").on(table.storeId),
    categoryIdx: index("products_category_idx").on(table.categoryId),
    statusIdx: index("products_status_idx").on(table.status),
    slugIdx: index("products_slug_idx").on(table.slug),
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
    sku: varchar("sku", { length: 255 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    price: decimal("price", { precision: 12, scale: 2 }).notNull(),
    compareAtPrice: decimal("compare_at_price", { precision: 12, scale: 2 }),
    stock: integer("stock").notNull().default(0),
    reservedStock: integer("reserved_stock").notNull().default(0),
    lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
    attributes: jsonb("attributes").notNull().default({}),
    images: jsonb("images").notNull().default([]),
    isDefault: boolean("is_default").notNull().default(false),
    isActive: boolean("is_active").notNull().default(true),
    weight: decimal("weight", { precision: 8, scale: 3 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("variants_product_idx").on(table.productId),
    skuIdx: index("variants_sku_idx").on(table.sku),
  })
);

// ─── Inventory ────────────────────────────────────────────────────

export const warehouses = pgTable("warehouses", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeId: uuid("store_id")
    .notNull()
    .references(() => stores.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  address: jsonb("address").notNull(),
  isDefault: boolean("is_default").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const stockMovements = pgTable(
  "stock_movements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    variantId: uuid("variant_id")
      .notNull()
      .references(() => productVariants.id, { onDelete: "cascade" }),
    warehouseId: uuid("warehouse_id").references(() => warehouses.id),
    type: varchar("type", { length: 50 }).notNull(),
    quantity: integer("quantity").notNull(),
    previousQuantity: integer("previous_quantity").notNull(),
    newQuantity: integer("new_quantity").notNull(),
    reference: varchar("reference", { length: 255 }),
    notes: text("notes"),
    createdBy: uuid("created_by"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    variantIdx: index("stock_movements_variant_idx").on(table.variantId),
  })
);

// ─── Wishlists ────────────────────────────────────────────────────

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
    variantId: uuid("variant_id").references(() => productVariants.id),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueWishlist: uniqueIndex("wishlists_unique").on(table.userId, table.productId),
    userIdx: index("wishlists_user_idx").on(table.userId),
  })
);

// ─── Carts ────────────────────────────────────────────────────────

export const carts = pgTable("carts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  sessionId: varchar("session_id", { length: 255 }),
  couponCode: varchar("coupon_code", { length: 100 }),
  notes: text("notes"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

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
    variantId: uuid("variant_id")
      .notNull()
      .references(() => productVariants.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    affiliateCode: varchar("affiliate_code", { length: 100 }),
    addedAt: timestamp("added_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    cartIdx: index("cart_items_cart_idx").on(table.cartId),
    uniqueCartItem: uniqueIndex("cart_items_unique").on(
      table.cartId,
      table.variantId
    ),
  })
);

// ─── Coupons ──────────────────────────────────────────────────────

export const coupons = pgTable(
  "coupons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id").references(() => stores.id, { onDelete: "cascade" }),
    code: varchar("code", { length: 100 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    discountType: discountTypeEnum("discount_type").notNull(),
    discountValue: decimal("discount_value", { precision: 10, scale: 2 }).notNull(),
    minimumOrderValue: decimal("minimum_order_value", { precision: 12, scale: 2 }),
    maximumDiscountAmount: decimal("maximum_discount_amount", { precision: 12, scale: 2 }),
    appliesTo: varchar("applies_to", { length: 50 }).notNull().default("all"),
    productIds: jsonb("product_ids"),
    categoryIds: jsonb("category_ids"),
    isActive: boolean("is_active").notNull().default(true),
    usageLimit: integer("usage_limit"),
    usageLimitPerUser: integer("usage_limit_per_user"),
    usageCount: integer("usage_count").notNull().default(0),
    isPublic: boolean("is_public").notNull().default(true),
    startsAt: timestamp("starts_at"),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    codeIdx: index("coupons_code_idx").on(table.code),
    storeIdx: index("coupons_store_idx").on(table.storeId),
  })
);

// ─── Orders ───────────────────────────────────────────────────────

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderNumber: varchar("order_number", { length: 50 }).notNull().unique(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id),
    status: orderStatusEnum("status").notNull().default("pending"),
    paymentStatus: paymentStatusEnum("payment_status").notNull().default("pending"),
    shippingAddress: jsonb("shipping_address").notNull(),
    billingAddress: jsonb("billing_address"),
    subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
    shippingCost: decimal("shipping_cost", { precision: 12, scale: 2 }).notNull().default("0"),
    tax: decimal("tax", { precision: 12, scale: 2 }).notNull().default("0"),
    discount: decimal("discount", { precision: 12, scale: 2 }).notNull().default("0"),
    total: decimal("total", { precision: 12, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    couponCode: varchar("coupon_code", { length: 100 }),
    couponDiscount: decimal("coupon_discount", { precision: 12, scale: 2 }).default("0"),
    notes: text("notes"),
    cancelledAt: timestamp("cancelled_at"),
    cancelReason: text("cancel_reason"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderNumberIdx: uniqueIndex("orders_number_idx").on(table.orderNumber),
    userIdx: index("orders_user_idx").on(table.userId),
    storeIdx: index("orders_store_idx").on(table.storeId),
    statusIdx: index("orders_status_idx").on(table.status),
    createdIdx: index("orders_created_idx").on(table.createdAt),
  })
);

export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id),
  variantId: uuid("variant_id")
    .notNull()
    .references(() => productVariants.id),
  productName: varchar("product_name", { length: 500 }).notNull(),
  variantName: varchar("variant_name", { length: 255 }).notNull(),
  sku: varchar("sku", { length: 255 }).notNull(),
  image: text("image"),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 12, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 12, scale: 2 }).notNull(),
  affiliateCode: varchar("affiliate_code", { length: 100 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orderTimeline = pgTable("order_timeline", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  status: orderStatusEnum("status").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Payments ─────────────────────────────────────────────────────

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    provider: paymentProviderEnum("provider").notNull(),
    providerTransactionId: varchar("provider_transaction_id", { length: 500 }),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    status: varchar("status", { length: 50 }).notNull().default("pending"),
    metadata: jsonb("metadata"),
    failureReason: text("failure_reason"),
    refundedAt: timestamp("refunded_at"),
    refundedAmount: decimal("refunded_amount", { precision: 12, scale: 2 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("payments_order_idx").on(table.orderId),
    userIdx: index("payments_user_idx").on(table.userId),
    providerTxIdx: index("payments_provider_tx_idx").on(table.providerTransactionId),
  })
);

// ─── Shipments ────────────────────────────────────────────────────

export const shipments = pgTable(
  "shipments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    carrier: varchar("carrier", { length: 100 }),
    trackingNumber: varchar("tracking_number", { length: 255 }),
    trackingUrl: text("tracking_url"),
    status: shipmentStatusEnum("status").notNull().default("pending"),
    labelUrl: text("label_url"),
    estimatedDelivery: timestamp("estimated_delivery"),
    shippedAt: timestamp("shipped_at"),
    deliveredAt: timestamp("delivered_at"),
    timeline: jsonb("timeline").notNull().default([]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("shipments_order_idx").on(table.orderId),
    trackingIdx: index("shipments_tracking_idx").on(table.trackingNumber),
  })
);

// ─── Shipping ─────────────────────────────────────────────────────

export const shippingZones = pgTable("shipping_zones", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeId: uuid("store_id")
    .notNull()
    .references(() => stores.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  countries: jsonb("countries").notNull().default([]),
  regions: jsonb("regions"),
  rates: jsonb("rates").notNull().default([]),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Returns ──────────────────────────────────────────────────────

export const returns = pgTable(
  "returns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    items: jsonb("items").notNull(),
    reason: returnReasonEnum("reason").notNull(),
    description: text("description"),
    evidence: jsonb("evidence").notNull().default([]),
    status: returnStatusEnum("status").notNull().default("requested"),
    refundMethod: varchar("refund_method", { length: 50 }),
    refundAmount: decimal("refund_amount", { precision: 12, scale: 2 }),
    adminNotes: text("admin_notes"),
    resolvedAt: timestamp("resolved_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderIdx: index("returns_order_idx").on(table.orderId),
    userIdx: index("returns_user_idx").on(table.userId),
    statusIdx: index("returns_status_idx").on(table.status),
  })
);

export const returnTimeline = pgTable("return_timeline", {
  id: uuid("id").primaryKey().defaultRandom(),
  returnId: uuid("return_id")
    .notNull()
    .references(() => returns.id, { onDelete: "cascade" }),
  status: returnStatusEnum("status").notNull(),
  description: text("description").notNull(),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Reviews ──────────────────────────────────────────────────────

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    orderId: uuid("order_id").references(() => orders.id),
    rating: integer("rating").notNull(),
    title: varchar("title", { length: 255 }),
    body: text("body").notNull(),
    images: jsonb("images").notNull().default([]),
    videos: jsonb("videos").notNull().default([]),
    status: reviewStatusEnum("status").notNull().default("pending"),
    isVerifiedPurchase: boolean("is_verified_purchase").notNull().default(false),
    helpfulVotes: integer("helpful_votes").notNull().default(0),
    storeReply: text("store_reply"),
    storeRepliedAt: timestamp("store_replied_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("reviews_product_idx").on(table.productId),
    userIdx: index("reviews_user_idx").on(table.userId),
    statusIdx: index("reviews_status_idx").on(table.status),
    ratingIdx: index("reviews_rating_idx").on(table.rating),
  })
);

export const reviewVotes = pgTable(
  "review_votes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reviewId: uuid("review_id")
      .notNull()
      .references(() => reviews.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    isHelpful: boolean("is_helpful").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueVote: uniqueIndex("review_votes_unique").on(table.reviewId, table.userId),
  })
);

// ─── Creator Profiles ─────────────────────────────────────────────

export const creatorProfiles = pgTable(
  "creator_profiles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" })
      .unique(),
    status: creatorStatusEnum("status").notNull().default("pending"),
    tier: varchar("tier", { length: 20 }).notNull().default("nano"),
    displayName: varchar("display_name", { length: 100 }).notNull(),
    username: varchar("username", { length: 50 }).notNull().unique(),
    avatar: text("avatar"),
    banner: text("banner"),
    bio: text("bio"),
    niche: jsonb("niche").notNull().default([]),
    socialLinks: jsonb("social_links"),
    isVerified: boolean("is_verified").notNull().default(false),
    followerCount: integer("follower_count").notNull().default(0),
    followingCount: integer("following_count").notNull().default(0),
    totalViews: integer("total_views").notNull().default(0),
    totalLikes: integer("total_likes").notNull().default(0),
    totalVideos: integer("total_videos").notNull().default(0),
    totalLivestreams: integer("total_livestreams").notNull().default(0),
    totalEarnings: decimal("total_earnings", { precision: 14, scale: 2 }).notNull().default("0"),
    settings: jsonb("settings").notNull().default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    usernameIdx: uniqueIndex("creator_username_idx").on(table.username),
    userIdx: uniqueIndex("creator_user_idx").on(table.userId),
    statusIdx: index("creator_status_idx").on(table.status),
  })
);

export const follows = pgTable(
  "follows",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    followerId: uuid("follower_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueFollow: uniqueIndex("follows_unique").on(table.followerId, table.creatorId),
    creatorIdx: index("follows_creator_idx").on(table.creatorId),
  })
);

// ─── Affiliates ───────────────────────────────────────────────────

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
    code: varchar("code", { length: 50 }).notNull().unique(),
    isActive: boolean("is_active").notNull().default(true),
    commissionType: varchar("commission_type", { length: 20 }).notNull().default("percentage"),
    commissionRate: decimal("commission_rate", { precision: 6, scale: 2 }).notNull(),
    totalClicks: integer("total_clicks").notNull().default(0),
    totalConversions: integer("total_conversions").notNull().default(0),
    totalRevenue: decimal("total_revenue", { precision: 14, scale: 2 }).notNull().default("0"),
    totalEarnings: decimal("total_earnings", { precision: 14, scale: 2 }).notNull().default("0"),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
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
    affiliateLinkId: uuid("affiliate_link_id")
      .notNull()
      .references(() => affiliateLinks.id),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    orderAmount: decimal("order_amount", { precision: 12, scale: 2 }).notNull(),
    commissionAmount: decimal("commission_amount", { precision: 12, scale: 2 }).notNull(),
    status: varchar("status", { length: 20 }).notNull().default("pending"),
    paidAt: timestamp("paid_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("affiliate_earnings_creator_idx").on(table.creatorId),
    statusIdx: index("affiliate_earnings_status_idx").on(table.status),
  })
);

// ─── Campaigns ────────────────────────────────────────────────────

export const campaigns = pgTable(
  "campaigns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    status: campaignStatusEnum("status").notNull().default("draft"),
    commissionType: varchar("commission_type", { length: 20 }).notNull().default("percentage"),
    commissionRate: decimal("commission_rate", { precision: 6, scale: 2 }).notNull(),
    budget: decimal("budget", { precision: 14, scale: 2 }),
    spent: decimal("spent", { precision: 14, scale: 2 }).notNull().default("0"),
    productIds: jsonb("product_ids").notNull().default([]),
    requirements: text("requirements"),
    targetCreatorTiers: jsonb("target_creator_tiers"),
    startDate: timestamp("start_date").notNull(),
    endDate: timestamp("end_date"),
    creatorCount: integer("creator_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    storeIdx: index("campaigns_store_idx").on(table.storeId),
    statusIdx: index("campaigns_status_idx").on(table.status),
  })
);

export const campaignCreators = pgTable(
  "campaign_creators",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    campaignId: uuid("campaign_id")
      .notNull()
      .references(() => campaigns.id, { onDelete: "cascade" }),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 30 }).notNull().default("invited"),
    affiliateLinkId: uuid("affiliate_link_id").references(() => affiliateLinks.id),
    earnings: decimal("earnings", { precision: 14, scale: 2 }).notNull().default("0"),
    sales: integer("sales").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueMembership: uniqueIndex("campaign_creators_unique").on(
      table.campaignId,
      table.creatorId
    ),
  })
);

// ─── Settlements ──────────────────────────────────────────────────

export const settlements = pgTable(
  "settlements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .notNull()
      .references(() => stores.id),
    periodStart: timestamp("period_start").notNull(),
    periodEnd: timestamp("period_end").notNull(),
    grossAmount: decimal("gross_amount", { precision: 14, scale: 2 }).notNull(),
    platformFee: decimal("platform_fee", { precision: 14, scale: 2 }).notNull(),
    netAmount: decimal("net_amount", { precision: 14, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull().default("USD"),
    status: varchar("status", { length: 30 }).notNull().default("pending"),
    paidAt: timestamp("paid_at"),
    bankDetails: jsonb("bank_details"),
    transactionReference: varchar("transaction_reference", { length: 255 }),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    storeIdx: index("settlements_store_idx").on(table.storeId),
    statusIdx: index("settlements_status_idx").on(table.status),
  })
);

// ─── Livestreams ──────────────────────────────────────────────────

export const livestreams = pgTable(
  "livestreams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id, { onDelete: "cascade" }),
    storeId: uuid("store_id").references(() => stores.id),
    title: varchar("title", { length: 500 }).notNull(),
    description: text("description"),
    thumbnail: text("thumbnail"),
    status: livestreamStatusEnum("status").notNull().default("scheduled"),
    streamKey: varchar("stream_key", { length: 255 }),
    streamUrl: text("stream_url"),
    playbackUrl: text("playback_url"),
    viewerCount: integer("viewer_count").notNull().default(0),
    peakViewerCount: integer("peak_viewer_count").notNull().default(0),
    totalViewers: integer("total_viewers").notNull().default(0),
    likeCount: integer("like_count").notNull().default(0),
    giftCount: integer("gift_count").notNull().default(0),
    duration: integer("duration"),
    tags: jsonb("tags").notNull().default([]),
    scheduledAt: timestamp("scheduled_at"),
    startedAt: timestamp("started_at"),
    endedAt: timestamp("ended_at"),
    isRecorded: boolean("is_recorded").notNull().default(false),
    replayUrl: text("replay_url"),
    settings: jsonb("settings").notNull().default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("livestreams_creator_idx").on(table.creatorId),
    statusIdx: index("livestreams_status_idx").on(table.status),
    scheduledIdx: index("livestreams_scheduled_idx").on(table.scheduledAt),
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
      .references(() => products.id),
    variantId: uuid("variant_id").references(() => productVariants.id),
    isPinned: boolean("is_pinned").notNull().default(false),
    displayOrder: integer("display_order").notNull().default(0),
    soldCount: integer("sold_count").notNull().default(0),
    pinnedAt: timestamp("pinned_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    livestreamIdx: index("livestream_products_stream_idx").on(table.livestreamId),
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
      .references(() => users.id),
    message: text("message").notNull(),
    type: varchar("type", { length: 30 }).notNull().default("message"),
    metadata: jsonb("metadata"),
    isDeleted: boolean("is_deleted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    livestreamIdx: index("livestream_chats_stream_idx").on(table.livestreamId),
    createdIdx: index("livestream_chats_created_idx").on(table.createdAt),
  })
);

export const livestreamGifts = pgTable(
  "livestream_gifts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    livestreamId: uuid("livestream_id")
      .notNull()
      .references(() => livestreams.id, { onDelete: "cascade" }),
    senderId: uuid("sender_id")
      .notNull()
      .references(() => users.id),
    giftType: varchar("gift_type", { length: 50 }).notNull(),
    quantity: integer("quantity").notNull().default(1),
    totalValue: decimal("total_value", { precision: 10, scale: 2 }).notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    livestreamIdx: index("livestream_gifts_stream_idx").on(table.livestreamId),
  })
);

// ─── Messages ─────────────────────────────────────────────────────

export const conversations = pgTable(
  "conversations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: varchar("type", { length: 50 }).notNull().default("customer_merchant"),
    participants: jsonb("participants").notNull().default([]),
    lastMessageAt: timestamp("last_message_at"),
    isArchived: boolean("is_archived").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  }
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
    type: varchar("type", { length: 30 }).notNull().default("text"),
    content: text("content").notNull(),
    metadata: jsonb("metadata"),
    isRead: boolean("is_read").notNull().default(false),
    readAt: timestamp("read_at"),
    isDeleted: boolean("is_deleted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    conversationIdx: index("messages_conversation_idx").on(table.conversationId),
    senderIdx: index("messages_sender_idx").on(table.senderId),
    createdIdx: index("messages_created_idx").on(table.createdAt),
  })
);

// ─── Notifications ────────────────────────────────────────────────

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: notificationTypeEnum("type").notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    body: text("body").notNull(),
    imageUrl: text("image_url"),
    actionUrl: text("action_url"),
    isRead: boolean("is_read").notNull().default(false),
    readAt: timestamp("read_at"),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("notifications_user_idx").on(table.userId),
    readIdx: index("notifications_read_idx").on(table.isRead),
    createdIdx: index("notifications_created_idx").on(table.createdAt),
  })
);

export const notificationPreferences = pgTable("notification_preferences", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  pushEnabled: boolean("push_enabled").notNull().default(true),
  emailEnabled: boolean("email_enabled").notNull().default(true),
  smsEnabled: boolean("sms_enabled").notNull().default(false),
  inAppEnabled: boolean("in_app_enabled").notNull().default(true),
  preferences: jsonb("preferences").notNull().default({}),
  quietHoursEnabled: boolean("quiet_hours_enabled").notNull().default(false),
  quietHoursFrom: varchar("quiet_hours_from", { length: 5 }),
  quietHoursTo: varchar("quiet_hours_to", { length: 5 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Analytics ────────────────────────────────────────────────────

export const analyticsEvents = pgTable(
  "analytics_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id),
    sessionId: varchar("session_id", { length: 255 }),
    type: varchar("type", { length: 100 }).notNull(),
    entityId: varchar("entity_id", { length: 255 }),
    entityType: varchar("entity_type", { length: 50 }),
    metadata: jsonb("metadata"),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: text("user_agent"),
    timestamp: timestamp("timestamp").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("analytics_user_idx").on(table.userId),
    typeIdx: index("analytics_type_idx").on(table.type),
    timestampIdx: index("analytics_timestamp_idx").on(table.timestamp),
  })
);

// ─── Audit Logs ───────────────────────────────────────────────────

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id),
    action: varchar("action", { length: 255 }).notNull(),
    entityType: varchar("entity_type", { length: 100 }).notNull(),
    entityId: varchar("entity_id", { length: 255 }),
    changes: jsonb("changes"),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("audit_logs_user_idx").on(table.userId),
    actionIdx: index("audit_logs_action_idx").on(table.action),
    entityIdx: index("audit_logs_entity_idx").on(table.entityType, table.entityId),
    createdIdx: index("audit_logs_created_idx").on(table.createdAt),
  })
);

// ─── Feed ─────────────────────────────────────────────────────────

export const feedItems = pgTable(
  "feed_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    creatorId: uuid("creator_id")
      .notNull()
      .references(() => creatorProfiles.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 30 }).notNull(),
    videoUrl: text("video_url"),
    thumbnailUrl: text("thumbnail_url"),
    duration: integer("duration"),
    caption: text("caption"),
    productIds: jsonb("product_ids").notNull().default([]),
    likeCount: integer("like_count").notNull().default(0),
    commentCount: integer("comment_count").notNull().default(0),
    shareCount: integer("share_count").notNull().default(0),
    viewCount: integer("view_count").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    creatorIdx: index("feed_items_creator_idx").on(table.creatorId),
    typeIdx: index("feed_items_type_idx").on(table.type),
    publishedIdx: index("feed_items_published_idx").on(table.publishedAt),
  })
);

// ─── Relations ────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, { fields: [users.id], references: [profiles.userId] }),
  sessions: many(sessions),
  addresses: many(userAddresses),
  wallet: one(wallets, { fields: [users.id], references: [wallets.userId] }),
  store: one(stores, { fields: [users.id], references: [stores.userId] }),
  creatorProfile: one(creatorProfiles, {
    fields: [users.id],
    references: [creatorProfiles.userId],
  }),
  orders: many(orders),
  reviews: many(reviews),
  notifications: many(notifications),
  wishlists: many(wishlists),
  carts: many(carts),
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
  user: one(users, { fields: [stores.userId], references: [users.id] }),
  products: many(products),
  orders: many(orders),
  coupons: many(coupons),
  campaigns: many(campaigns),
  shippingZones: many(shippingZones),
  settlements: many(settlements),
  followers: many(storeFollows),
  warehouses: many(warehouses),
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
  cartItems: many(cartItems),
  orderItems: many(orderItems),
  affiliateLinks: many(affiliateLinks),
  livestreamProducts: many(livestreamProducts),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, { fields: [orders.userId], references: [users.id] }),
  store: one(stores, { fields: [orders.storeId], references: [stores.id] }),
  items: many(orderItems),
  payments: many(payments),
  shipments: many(shipments),
  timeline: many(orderTimeline),
  returns: many(returns),
}));

export const creatorProfilesRelations = relations(
  creatorProfiles,
  ({ one, many }) => ({
    user: one(users, {
      fields: [creatorProfiles.userId],
      references: [users.id],
    }),
    followers: many(follows),
    affiliateLinks: many(affiliateLinks),
    affiliateEarnings: many(affiliateEarnings),
    livestreams: many(livestreams),
    feedItems: many(feedItems),
    campaignCreators: many(campaignCreators),
  })
);