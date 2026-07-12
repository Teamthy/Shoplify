import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { db } from "@/db";
import { sessions, users, profiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || "your-super-secret-key-change-in-production"
);
const SESSION_COOKIE = "teamart_session";
const SESSION_DURATION_DAYS = 30;

export interface TokenPayload {
    userId: string;
    email: string;
    role: string;
}

export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

export async function createAccessToken(payload: TokenPayload): Promise<string> {
    return new SignJWT({ ...payload })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(JWT_SECRET);
}

export async function verifyAccessToken(
    token: string
): Promise<TokenPayload | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as unknown as TokenPayload;
    } catch {
        return null;
    }
}

export async function createSession(userId: string): Promise<string> {
    const token =
        crypto.randomUUID() + "-" + crypto.randomUUID() + "-" + Date.now();
    const expiresAt = new Date(
        Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000
    );

    await db.insert(sessions).values({
        userId,
        token,
        expiresAt,
    });

    return token;
}

export async function setSessionCookie(token: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_DURATION_DAYS * 24 * 60 * 60,
    });
}

export async function deleteSession(): Promise<void> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (token) {
        await db.delete(sessions).where(eq(sessions.token, token));
        cookieStore.delete(SESSION_COOKIE);
    }
}

export interface CurrentUser {
    id: string;
    email: string;
    role: string;
    status: string;
    profile?: {
        firstName: string | null;
        lastName: string | null;
        displayName: string | null;
        avatar: string | null;
    };
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(SESSION_COOKIE)?.value;
        if (!token) return null;

        const sessionRecords = await db
            .select({
                session: sessions,
                user: {
                    id: users.id,
                    email: users.email,
                    role: users.role,
                    status: users.status,
                },
                profile: {
                    firstName: profiles.firstName,
                    lastName: profiles.lastName,
                    displayName: profiles.displayName,
                    avatar: profiles.avatar,
                },
            })
            .from(sessions)
            .leftJoin(users, eq(sessions.userId, users.id))
            .leftJoin(profiles, eq(sessions.userId, profiles.userId))
            .where(eq(sessions.token, token))
            .limit(1);

        if (sessionRecords.length === 0) return null;

        const record = sessionRecords[0];
        if (!record.user) return null;

        if (new Date() > record.session.expiresAt) {
            await db.delete(sessions).where(eq(sessions.token, token));
            return null;
        }

        if (record.user.status !== "active") return null;

        return {
            id: record.user.id,
            email: record.user.email,
            role: record.user.role,
            status: record.user.status,
            profile: record.profile
                ? {
                    firstName: record.profile.firstName,
                    lastName: record.profile.lastName,
                    displayName: record.profile.displayName,
                    avatar: record.profile.avatar,
                }
                : undefined,
        };
    } catch {
        return null;
    }
}