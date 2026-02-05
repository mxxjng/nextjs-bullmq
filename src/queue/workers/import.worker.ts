import { Worker, Job } from "bullmq";

import { redisConnection } from "@/src/queue/queue";
import { createDatabase } from "@/src/database";

export const db = createDatabase();

const worker = new Worker(
  "import",
  async (job: Job) => {
    console.log(`Processing import job ${job.id}`, job.data);

    if (job.name === "import-data") {
      console.log("Importing data");
      // await importData();
    }

    console.log(`Import job ${job.id} completed`);
    return { success: true };
  },
  {
    connection: redisConnection,
    concurrency: 5,
  },
);

worker.on("completed", (job) => {
  console.log(`Import job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Import job ${job?.id} failed:`, err);
});

console.log("📧 Import worker started");
