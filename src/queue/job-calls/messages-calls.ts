import { messagesQueue } from "@/src/queue/queue";

export async function addJobToMessagesQueue(message: string) {
  return await messagesQueue.add(
    "create-message",
    {
      message: message,
    },
    {
      attempts: 3,
    },
  );
}
