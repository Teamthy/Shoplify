import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/db";
import { users, sessions } from "@/db/schema";
import { eq, and, gt } from "drizzle-orm";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "teamart-go-next-super-secret-key-change-in-prod"
);

const ACCESS_TOKEN_EXPIRY = "24h";
const SESSION_TOKEN_EXPIRY_DAYS = 30;

// ─── Password Hashing ────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ─── JWT Tokens ──────────────────────────────────────────

export async function createAccessToken(payload: {
  userId: string;
  email: string;
  role: string;
}): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .sign(JWT_SECRET);
  return token;
}

export async function verifyAccessToken(
  token: string
): Promise<{ userId: string; email: string; role: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as { userId: string; email: string; role: string };
  } catch {
    return null;
  }
}

// ─── Session Management ──────────────────────────────────

export async function createSession(userId: string): Promise<string> {
  const sessionToken = crypto.randomUUID() + crypto.randomUUID();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + SESSION_TOKEN_EXPIRY_DAYS);

  await db.insert(sessions).values({
    userId,
    token: sessionToken,
    expiresAt,
  });

  return sessionToken;
}

export async function setSessionCookie(sessionToken: string) {
  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_TOKEN_EXPIRY_DAYS * 24 * 60 * 60,
    path: "/",
  });
}

export async function getSessionFromCookie(): Promise<{
  userId: string;
  token: string;
} | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session")?.value;
  if (!sessionToken) return null;

  const sessionRecords = await db
    .select({ userId: sessions.userId, token: sessions.token })
    .from(sessions)
    .where(
      and(eq(sessions.token, sessionToken), gt(sessions.expiresAt, new Date()))
    )
    .limit(1);

  if (sessionRecords.length === 0) return null;
  return sessionRecords[0];
}

export async function deleteSession() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session")?.value;
  if (sessionToken) {
    await db.delete(sessions).where(eq(sessions.token, sessionToken));
  }
  cookieStore.delete("session");
}

// ─── Auth Helper ─────────────────────────────────────────

export async function getCurrentUser(): Promise<{
  id: string;
  email: string;
  role: string;
  status: string;
} | null> {
  const session = await getSessionFromCookie();
  if (!session) return null;

  const userRecords = await db
    .select({
      id: users.id,
      email: users.email,
      role: users.role,
      status: users.status,
    })
    .from(users)
    .where(eq(users.id, session.userId))
    .limit(1);

  if (userRecords.length === 0) return null;
  return userRecords[0];
}
