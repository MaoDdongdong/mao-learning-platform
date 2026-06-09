import { NextResponse } from "next/server";

export async function GET() {
  // Placeholder - requires database connection
  return NextResponse.json({
    topics: [],
    message: "Topics API requires database configuration. Please ensure DATABASE_URL is set.",
  });
}