import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const chatRequestSchema = z.object({
  message: z.string().min(1).max(5000),
  conversationId: z.string().optional(),
  mode: z.enum(["quick", "study", "multi_perspective"]).default("quick"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = chatRequestSchema.parse(body);

    // Placeholder response - AI integration requires database connection
    return NextResponse.json({
      conversationId: validated.conversationId || "new-conversation-id",
      answer: "AI chat functionality requires database configuration. Please ensure DATABASE_URL is set and migrations are run.",
      sources: [],
      riskLevel: "low",
      quota: { remaining: 0, limit: 0 },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request", details: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}