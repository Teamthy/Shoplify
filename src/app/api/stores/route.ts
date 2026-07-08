import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { stores } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const slug = searchParams.get("slug");

    if (id) {
      const [store] = await db.select().from(stores).where(eq(stores.id, id)).limit(1);
      if (!store) return NextResponse.json({ success: false, error: "Store not found" }, { status: 404 });
      return NextResponse.json({ success: true, data: store });
    }

    if (slug) {
      const [store] = await db.select().from(stores).where(eq(stores.slug, slug)).limit(1);
      if (!store) return NextResponse.json({ success: false, error: "Store not found" }, { status: 404 });
      return NextResponse.json({ success: true, data: store });
    }

    const data = await db.select().from(stores).where(eq(stores.status, "active")).limit(50);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Stores error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
