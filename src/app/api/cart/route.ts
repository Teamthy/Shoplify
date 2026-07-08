import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { carts, cartItems, products, productVariants } from "@/db/schema";
import { getCurrentUser } from "@/db/auth";
import { eq, and } from "drizzle-orm";

async function getOrCreateCart(userId: string) {
  const [existing] = await db.select().from(carts).where(eq(carts.userId, userId)).limit(1);
  if (existing) return existing;
  const [created] = await db.insert(carts).values({ userId }).returning();
  return created;
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const cart = await getOrCreateCart(user.id);

    const items = await db
      .select({
        id: cartItems.id,
        quantity: cartItems.quantity,
        affiliateCode: cartItems.affiliateCode,
        product: { id: products.id, name: products.name, slug: products.slug, images: products.images, storeId: products.storeId, isFlashSale: products.isFlashSale, flashSalePrice: products.flashSalePrice, flashSaleEndsAt: products.flashSaleEndsAt },
        variant: { id: productVariants.id, name: productVariants.name, sku: productVariants.sku, price: productVariants.price, compareAtPrice: productVariants.compareAtPrice, stock: productVariants.stock, attributes: productVariants.attributes },
      })
      .from(cartItems)
      .innerJoin(products, eq(products.id, cartItems.productId))
      .innerJoin(productVariants, eq(productVariants.id, cartItems.variantId))
      .where(eq(cartItems.cartId, cart.id));

    return NextResponse.json({ success: true, data: { cart, items } });
  } catch (error) {
    console.error("Cart GET error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { productId, variantId, quantity = 1, affiliateCode } = await req.json();
    if (!productId || !variantId) {
      return NextResponse.json({ success: false, error: "productId and variantId are required" }, { status: 400 });
    }

    const [variant] = await db.select().from(productVariants).where(eq(productVariants.id, variantId)).limit(1);
    if (!variant || variant.stock < quantity) {
      return NextResponse.json({ success: false, error: "Insufficient stock" }, { status: 400 });
    }

    const cart = await getOrCreateCart(user.id);

    const [existing] = await db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.variantId, variantId)))
      .limit(1);

    if (existing) {
      await db.update(cartItems).set({ quantity: existing.quantity + quantity }).where(eq(cartItems.id, existing.id));
    } else {
      await db.insert(cartItems).values({ cartId: cart.id, productId, variantId, quantity, affiliateCode });
    }

    return NextResponse.json({ success: true, message: "Added to cart" });
  } catch (error) {
    console.error("Cart POST error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { itemId, quantity } = await req.json();
    if (!itemId || quantity === undefined) {
      return NextResponse.json({ success: false, error: "itemId and quantity required" }, { status: 400 });
    }

    if (quantity <= 0) {
      await db.delete(cartItems).where(eq(cartItems.id, itemId));
    } else {
      await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, itemId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart PUT error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const itemId = searchParams.get("itemId");
    const clearAll = searchParams.get("clear") === "true";

    if (clearAll) {
      const [cart] = await db.select().from(carts).where(eq(carts.userId, user.id)).limit(1);
      if (cart) await db.delete(cartItems).where(eq(cartItems.cartId, cart.id));
    } else if (itemId) {
      await db.delete(cartItems).where(eq(cartItems.id, itemId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart DELETE error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
