import { Worker, Job } from "bullmq";

import { redisConnection } from "@/src/queue/queue";
import { createDatabase } from "@/src/database";
import { createSap } from "@/src/queue/worker-functions/sap";

export const db = createDatabase();

const worker = new Worker(
  "sap",
  async (job: Job) => {
    console.log(`Processing sap job ${job.id}`, job.data);

    // BullMQ automatically catches errors and marks job as failed
    // Just throw - don't wrap everything in try/catch
    //throw new Error("Test error");

    if (job.name === "create-sap") {
      await createSap(job.data.sapId, job.data.sapData);
    }

    console.log(`Sap job ${job.id} completed`);
    return { success: true };
  },
  {
    connection: redisConnection,
    concurrency: 5,
  },
);

worker.on("completed", (job) => {
  console.log(`Sap job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Sap job ${job?.id} failed:`, err);
});

console.log("📧 Sap worker started");
