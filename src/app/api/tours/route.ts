import { NextResponse } from "next/server";

import { tourPreviews } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({ data: tourPreviews });
}
