import { NextResponse } from "next/server";

import { eventPreviews } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({ data: eventPreviews });
}
