import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  role: z.enum(["customer", "merchant", "creator"]).default("customer"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const productSchema = z.object({
  name: z.string().min(1).max(500),
  description: z.string().optional(),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid price"),
  compareAtPrice: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .optional(),
  inventory: z.number().int().min(0),
  categoryId: z.string().uuid().optional(),
  images: z.array(z.string().url()).default([]),
  tags: z.array(z.string()).default([]),
  status: z.enum(["active", "inactive", "draft", "archived"]).default("draft"),
  isFeatured: z.boolean().default(false),
  isFlashSale: z.boolean().default(false),
  affiliateCommission: z.string().optional(),
});

export const addressSchema = z.object({
  label: z.string().optional(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  line1: z.string().min(1),
  line2: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().length(2).default("US"),
  phone: z.string().optional(),
  isDefault: z.boolean().default(false),
});

export const checkoutSchema = z.object({
  shippingAddress: addressSchema,
  paymentMethod: z.enum([
    "stripe",
    "flutterwave",
    "paystack",
    "wallet",
    "apple_pay",
    "google_pay",
    "cash_on_delivery",
  ]),
  couponCode: z.string().optional(),
});

export const reviewSchema = z.object({
  productId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  title: z.string().max(255).optional(),
  body: z.string().optional(),
  images: z.array(z.string()).default([]),
});

export const storeSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
});

export const livestreamSchema = z.object({
  title: z.string().min(1).max(300),
  description: z.string().optional(),
  scheduledAt: z.string().datetime().optional(),
  productIds: z.array(z.string().uuid()).default([]),
  chatEnabled: z.boolean().default(true),
  reactionsEnabled: z.boolean().default(true),
  giftingEnabled: z.boolean().default(true),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type StoreInput = z.infer<typeof storeSchema>;
export type LivestreamInput = z.infer<typeof livestreamSchema>;