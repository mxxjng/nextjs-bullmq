import { Queue } from "bullmq";
import "dotenv/config";
import IORedis from "ioredis";
import { addJobToImportQueue } from "./job-calls/import-calls";

export const redisConnection = new IORedis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: null,
  password: process.env.REDIS_PASSWORD!,
});

export const sapQueue = new Queue("sap", { connection: redisConnection });
export const messagesQueue = new Queue("messages", {
  connection: redisConnection,
});
export const importQueue = new Queue("import", {
  connection: redisConnection,
});

async function initCronjob() {
  await addJobToImportQueue();
}

initCronjob();
