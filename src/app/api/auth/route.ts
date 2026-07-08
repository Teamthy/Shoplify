import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { success: false, error: "Database not configured" },
      { status: 503 }
    );
  }

  try {
    const { db } = await import("@/db");
    const { users, profiles } = await import("@/db/schema");
    const { hashPassword, verifyPassword, createSession, setSessionCookie } = await import("@/db/auth");
    const { eq } = await import("drizzle-orm");
    const { z } = await import("zod");

    const body = await req.json();
    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action") ?? "login";

    if (action === "register") {
      const schema = z.object({
        email: z.string().email(),
        password: z.string().min(8),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        role: z.enum(["customer", "merchant", "creator"]).optional().default("customer"),
      });

      const parsed = schema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: "Invalid input", errors: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const { email, password, firstName, lastName, role } = parsed.data;

      const [existing] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

      if (existing) {
        return NextResponse.json(
          { success: false, error: "Email already registered" },
          { status: 409 }
        );
      }

      const passwordHash = await hashPassword(password);
      const [user] = await db
        .insert(users)
        .values({ email, passwordHash, role })
        .returning({ id: users.id, email: users.email, role: users.role });

      await db.insert(profiles).values({ userId: user.id, firstName, lastName });

      const { sessionToken } = await createSession(user.id, {
        ipAddress: req.headers.get("x-forwarded-for") ?? undefined,
        userAgent: req.headers.get("user-agent") ?? undefined,
      });

      await setSessionCookie(sessionToken);

      return NextResponse.json(
        { success: true, data: { id: user.id, email: user.email, role: user.role } },
        { status: 201 }
      );
    }

    // Login
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(1),
      rememberMe: z.boolean().optional(),
    });

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid input" },
        { status: 400 }
      );
    }

    const { email, password, rememberMe } = parsed.data;

    const [user] = await db
      .select({
        id: users.id,
        email: users.email,
        role: users.role,
        status: users.status,
        passwordHash: users.passwordHash,
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (user.status === "suspended" || user.status === "banned") {
      return NextResponse.json(
        { success: false, error: "Account suspended. Contact support." },
        { status: 403 }
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const { sessionToken } = await createSession(user.id, {
      ipAddress: req.headers.get("x-forwarded-for") ?? undefined,
      userAgent: req.headers.get("user-agent") ?? undefined,
      rememberMe,
    });

    await setSessionCookie(sessionToken, rememberMe);

    return NextResponse.json({
      success: true,
      data: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error("Auth POST error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const { getSessionCookie, deleteSession, deleteSessionCookie } = await import("@/db/auth");
    const sessionToken = await getSessionCookie();
    if (sessionToken) await deleteSession(sessionToken);
    await deleteSessionCookie();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Auth DELETE error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
