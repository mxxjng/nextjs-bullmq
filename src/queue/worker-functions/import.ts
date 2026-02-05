import { db } from "@/src/queue/workers/import.worker";
import { importTable } from "@/src/database/schema";

// handles the import data job
export async function importData() {
  console.log("Importing data");

  return await db.insert(importTable).values({
    data: "data",
  });
}
