import { Worker, Job } from "bullmq";

import { redisConnection } from "@/src/queue/queue";
import { createDatabase } from "@/src/database";
import { createMessage } from "@/src/queue/worker-functions/message";

export const db = createDatabase();

const worker = new Worker(
  "messages",
  async (job: Job) => {
    console.log(`Processing messages job ${job.id}`, job.data);

    if (job.name === "create-message") {
      await createMessage(job.data.message);
    }

    console.log(`Message job ${job.id} completed`);
    return { success: true };
  },
  {
    connection: redisConnection,
    concurrency: 5,
  },
);

worker.on("completed", (job) => {
  console.log(`Messages job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Messages job ${job?.id} failed:`, err);
});

console.log("📧 Messages worker started");
