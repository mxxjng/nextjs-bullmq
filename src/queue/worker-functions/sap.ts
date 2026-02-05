import { sapTable } from "@/src/database/schema";
import { db } from "@/src/queue/workers/sap.worker";

// handles the create sap job
export async function createSap(sapId: string, sapData: Record<string, any>) {
  console.log("Creating sap", sapId, sapData);

  return await db.insert(sapTable).values({
    sapId: sapId,
    sapData: sapData,
  });
}
