import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { livestreams, creatorProfiles, livestreamProducts, products } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const status = searchParams.get("status") ?? "live";

    if (id) {
      const [stream] = await db
        .select({
          stream: livestreams,
          creator: { id: creatorProfiles.id, displayName: creatorProfiles.displayName, username: creatorProfiles.username, avatar: creatorProfiles.avatar, isVerified: creatorProfiles.isVerified },
        })
        .from(livestreams)
        .leftJoin(creatorProfiles, eq(creatorProfiles.id, livestreams.creatorId))
        .where(eq(livestreams.id, id))
        .limit(1);

      if (!stream) return NextResponse.json({ success: false, error: "Livestream not found" }, { status: 404 });

      const streamProducts = await db
        .select({
          id: livestreamProducts.id,
          isPinned: livestreamProducts.isPinned,
          displayOrder: livestreamProducts.displayOrder,
          soldCount: livestreamProducts.soldCount,
          product: { id: products.id, name: products.name, images: products.images },
        })
        .from(livestreamProducts)
        .innerJoin(products, eq(products.id, livestreamProducts.productId))
        .where(eq(livestreamProducts.livestreamId, id))
        .orderBy(livestreamProducts.displayOrder);

      return NextResponse.json({ success: true, data: { ...stream.stream, creator: stream.creator, products: streamProducts } });
    }

    const data = await db
      .select({
        id: livestreams.id,
        title: livestreams.title,
        thumbnail: livestreams.thumbnail,
        status: livestreams.status,
        viewerCount: livestreams.viewerCount,
        scheduledAt: livestreams.scheduledAt,
        startedAt: livestreams.startedAt,
        creator: { id: creatorProfiles.id, displayName: creatorProfiles.displayName, username: creatorProfiles.username, avatar: creatorProfiles.avatar, isVerified: creatorProfiles.isVerified },
      })
      .from(livestreams)
      .leftJoin(creatorProfiles, eq(creatorProfiles.id, livestreams.creatorId))
      .where(eq(livestreams.status, status as "live" | "scheduled" | "ended" | "cancelled"))
      .orderBy(desc(livestreams.startedAt))
      .limit(20);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Livestreams error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
