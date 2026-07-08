import bcrypt from "bcryptjs";
import * as jose from "jose";
import { cookies } from "next/headers";
import { db } from "./index";
import { users, sessions, profiles } from "./schema";
import { eq, and, gt } from "drizzle-orm";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "fallback-dev-secret-change-in-production"
);
const COOKIE_NAME = process.env.COOKIE_NAME ?? "teamart_session";
const COOKIE_MAX_AGE = parseInt(process.env.COOKIE_MAX_AGE ?? "604800");

// ─── Password ─────────────────────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ─── JWT ──────────────────────────────────────────────────────────

export async function createAccessToken(payload: {
  userId: string;
  email: string;
  role: string;
  sessionId: string;
}): Promise<string> {
  return new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_EXPIRES_IN ?? "15m")
    .sign(JWT_SECRET);
}

export async function verifyAccessToken(token: string): Promise<{
  userId: string;
  email: string;
  role: string;
  sessionId: string;
} | null> {
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET);
    return payload as {
      userId: string;
      email: string;
      role: string;
      sessionId: string;
    };
  } catch {
    return null;
  }
}

// ─── Session ──────────────────────────────────────────────────────

export async function createSession(
  userId: string,
  options?: {
    deviceName?: string;
    deviceType?: string;
    ipAddress?: string;
    userAgent?: string;
    rememberMe?: boolean;
  }
): Promise<{ sessionToken: string; accessToken: string }> {
  const sessionToken = crypto.randomUUID();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + (options?.rememberMe ? 30 : 7));

  await db.insert(sessions).values({
    userId,
    token: sessionToken,
    deviceName: options?.deviceName,
    deviceType: options?.deviceType,
    ipAddress: options?.ipAddress,
    userAgent: options?.userAgent,
    expiresAt,
  });

  const [user] = await db
    .select({ email: users.email, role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  const accessToken = await createAccessToken({
    userId,
    email: user.email,
    role: user.role,
    sessionId: sessionToken,
  });

  return { sessionToken, accessToken };
}

export async function setSessionCookie(
  sessionToken: string,
  rememberMe?: boolean
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: (process.env.COOKIE_SAME_SITE as "lax" | "strict" | "none") ?? "lax",
    maxAge: rememberMe ? 30 * 24 * 60 * 60 : COOKIE_MAX_AGE,
    path: "/",
  });
}

export async function getSessionCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

export async function deleteSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser() {
  const sessionToken = await getSessionCookie();
  if (!sessionToken) return null;

  const [session] = await db
    .select()
    .from(sessions)
    .where(and(eq(sessions.token, sessionToken), gt(sessions.expiresAt, new Date())))
    .limit(1);

  if (!session) return null;

  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      role: users.role,
      status: users.status,
      emailVerified: users.emailVerified,
      profile: {
        firstName: profiles.firstName,
        lastName: profiles.lastName,
        displayName: profiles.displayName,
        avatar: profiles.avatar,
      },
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(eq(users.id, session.userId))
    .limit(1);

  if (!user) return null;

  await db
    .update(sessions)
    .set({ lastActiveAt: new Date() })
    .where(eq(sessions.token, sessionToken));

  return user;
}

export async function deleteSession(sessionToken: string): Promise<void> {
  await db.delete(sessions).where(eq(sessions.token, sessionToken));
}

export async function deleteAllUserSessions(userId: string): Promise<void> {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}
