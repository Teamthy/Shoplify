import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Try to import and use db only if DATABASE_URL is set
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({
        success: false,
        status: "degraded",
        message: "DATABASE_URL not configured",
        timestamp: new Date().toISOString(),
      }, { status: 200 });
    }

    const { db } = await import("@/db");
    const { sql } = await import("drizzle-orm");
    await db.execute(sql`SELECT 1`);

    return NextResponse.json({
      success: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      status: "unhealthy",
      message: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    }, { status: 503 });
  }
}
