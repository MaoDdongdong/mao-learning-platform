import { NextResponse } from "next/server";

export async function GET() {
  // Placeholder - requires database connection
  return NextResponse.json({
    courses: [],
    message: "Courses will be loaded from the database after configuration.",
  });
}