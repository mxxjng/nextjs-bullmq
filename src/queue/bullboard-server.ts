import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { HonoAdapter } from "@bull-board/hono";
import { serveStatic } from "@hono/node-server/serve-static";
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { importQueue, messagesQueue, sapQueue } from "./queue";

export const serverAdapter = new HonoAdapter(serveStatic);

const sapQueueAdapter = new BullMQAdapter(sapQueue);
const importQueueAdapter = new BullMQAdapter(importQueue);
const messagesQueueAdapter = new BullMQAdapter(messagesQueue);

createBullBoard({
  queues: [sapQueueAdapter, importQueueAdapter, messagesQueueAdapter],
  serverAdapter,
});

serverAdapter.setBasePath("/ui");

const app = new Hono();

app.route("/ui", serverAdapter.registerPlugin() as unknown as Hono);

const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3002");

serve(
  {
    hostname,
    port,
    fetch: app.fetch,
  },
  ({ port }) => {
    console.log("BullMQ Initialized. Queues are ready to use.");
    console.log(`BullMQ UI is available at http://${hostname}:${port}/ui`);
  },
);
