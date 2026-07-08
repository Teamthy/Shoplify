import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders, orderItems, cartItems, carts, products, productVariants, payments } from "@/db/schema";
import { getCurrentUser } from "@/db/auth";
import { eq, desc } from "drizzle-orm";
import { generateOrderNumber } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { shippingAddress, paymentProvider = "stripe" } = await req.json();

    const [cart] = await db.select().from(carts).where(eq(carts.userId, user.id)).limit(1);
    if (!cart) return NextResponse.json({ success: false, error: "Cart not found" }, { status: 404 });

    const items = await db
      .select({
        cartItem: cartItems,
        product: products,
        variant: productVariants,
      })
      .from(cartItems)
      .innerJoin(products, eq(products.id, cartItems.productId))
      .innerJoin(productVariants, eq(productVariants.id, cartItems.variantId))
      .where(eq(cartItems.cartId, cart.id));

    if (!items.length) return NextResponse.json({ success: false, error: "Cart is empty" }, { status: 400 });

    const subtotal = items.reduce((sum, i) => sum + parseFloat(i.variant.price) * i.cartItem.quantity, 0);
    const shipping = 0;
    const tax = 0;
    const total = subtotal + shipping + tax;
    const storeId = items[0].product.storeId;
    const orderNumber = generateOrderNumber();

    const [order] = await db.insert(orders).values({
      orderNumber,
      userId: user.id,
      storeId,
      status: "pending",
      paymentStatus: "pending",
      shippingAddress: shippingAddress ?? {},
      subtotal: subtotal.toFixed(2),
      shippingCost: shipping.toFixed(2),
      tax: tax.toFixed(2),
      discount: "0",
      total: total.toFixed(2),
      currency: "USD",
    }).returning();

    await db.insert(orderItems).values(
      items.map((i) => ({
        orderId: order.id,
        productId: i.product.id,
        variantId: i.variant.id,
        productName: i.product.name,
        variantName: i.variant.name,
        sku: i.variant.sku,
        image: (i.product.images as string[])?.[0] ?? null,
        quantity: i.cartItem.quantity,
        unitPrice: i.variant.price,
        totalPrice: (parseFloat(i.variant.price) * i.cartItem.quantity).toFixed(2),
      }))
    );

    await db.insert(payments).values({
      orderId: order.id,
      userId: user.id,
      provider: paymentProvider as "stripe" | "flutterwave" | "paystack" | "wallet",
      amount: total.toFixed(2),
      currency: "USD",
      status: "pending",
    });

    await db.delete(cartItems).where(eq(cartItems.cartId, cart.id));

    return NextResponse.json({ success: true, data: { orderId: order.id, orderNumber: order.orderNumber, total } }, { status: 201 });
  } catch (error) {
    console.error("Order POST error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, user.id))
      .orderBy(desc(orders.createdAt));

    return NextResponse.json({ success: true, data: userOrders });
  } catch (error) {
    console.error("Order GET error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
