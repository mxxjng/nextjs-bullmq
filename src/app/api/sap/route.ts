import { NextResponse } from "next/server";

import { db } from "@/src/database";
import { sapTable } from "@/src/database/schema";
import { addJobToSapQueue } from "@/src/queue/job-calls/sap-calls";

export async function POST(request: Request) {
  const job = await addJobToSapQueue("1234567890", {
    name: "John Doe",
    email: "john.doe@example.com",
  });

  return NextResponse.json({ message: "Sap added to queue", job });
}

export async function GET() {
  const sap = await db.select().from(sapTable);
  return NextResponse.json(sap);
}
