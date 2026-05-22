import { NextResponse } from "next/server";

import { featuredArtifacts } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({ data: featuredArtifacts });
}
