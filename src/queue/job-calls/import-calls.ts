import { importQueue } from "@/src/queue/queue";

export async function addJobToImportQueue() {
  return await importQueue.upsertJobScheduler("import-data", {
    every: 50000,
  });
}
