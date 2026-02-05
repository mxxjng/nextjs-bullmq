import { db } from "@/src/queue/workers/messages.worker";
import { messagesTable } from "@/src/database/schema";

/* Handles the create message job */
export async function createMessage(message: string) {
  console.log("Creating message", message);

  return await db.insert(messagesTable).values({
    content: message,
  });
}
