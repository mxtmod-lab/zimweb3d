import { NextResponse } from "next/server";

import { storyPreviews } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({ data: storyPreviews });
}
