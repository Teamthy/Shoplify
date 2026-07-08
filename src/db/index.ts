import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

// Create a lazy connection that only throws at query time, not at import time
let _db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (_db) return _db;

  if (!connectionString) {
    console.warn(
      "[db] DATABASE_URL is not set. Database queries will fail. " +
      "Set DATABASE_URL in your .env.local file."
    );
    // Return a mock that throws on use
    throw new Error(
      "DATABASE_URL is not configured. Add it to your .env.local file.\n" +
      "Example: DATABASE_URL=postgresql://user:password@localhost:5432/teamart"
    );
  }

  const client = postgres(connectionString, {
    prepare: false,
    max: process.env.NODE_ENV === "production" ? 20 : 5,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  _db = drizzle(client, {
    schema,
    logger: process.env.NODE_ENV === "development",
  });

  return _db;
}

// Proxy that lazily initializes the DB connection
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    const database = getDb();
    const value = (database as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === "function" ? value.bind(database) : value;
  },
});

export type DB = ReturnType<typeof drizzle>;
export * from "./schema";
