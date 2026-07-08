export {
  hashPassword,
  verifyPassword,
  createAccessToken,
  verifyAccessToken,
  createSession,
  setSessionCookie,
  getSessionCookie,
  deleteSessionCookie,
  getCurrentUser,
  deleteSession,
  deleteAllUserSessions,
} from "@/db/auth";

export type CurrentUser = Awaited<ReturnType<typeof import("@/db/auth").getCurrentUser>>;
