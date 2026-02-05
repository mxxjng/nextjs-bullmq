import { db } from "@/src/database";
import { importTable } from "@/src/database/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const importData = await db.select().from(importTable);

  return NextResponse.json(importData);
}
