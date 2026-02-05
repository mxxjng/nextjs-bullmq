import { db } from "@/src/database";
import { messagesTable } from "@/src/database/schema";
import { addJobToMessagesQueue } from "@/src/queue/job-calls/messages-calls";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const job = await addJobToMessagesQueue("Hello, world!");

  return NextResponse.json({ message: "Message added to queue", job });
}

export async function GET() {
  const messages = await db.select().from(messagesTable);
  return NextResponse.json(messages);
}
