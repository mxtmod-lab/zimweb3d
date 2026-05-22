import { NextResponse } from "next/server";

import { heritageLocations } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({ data: heritageLocations });
}
