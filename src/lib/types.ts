// Common types for the application

export type ChatMode = "QUICK" | "STUDY" | "MULTI_PERSPECTIVE";

export interface SourceCard {
  id: string;
  title: string;
  author?: string;
  year?: number;
  type: string;
  reliabilityLevel: "A" | "B" | "C" | "D" | "E";
  url?: string;
  summary?: string;
}

export interface ChatResponse {
  conversationId: string;
  answer: string;
  sources: SourceCard[];
  riskLevel: "low" | "medium" | "high";
  quota: {
    remaining: number;
    limit: number;
  };
}