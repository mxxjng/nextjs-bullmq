import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

// Used in the nextjs application to interact with the database
export const db = drizzle(process.env.DATABASE_URL!);

// Used in the workers to interact with the database
export function createDatabase() {
  return drizzle(process.env.DATABASE_URL!);
}
