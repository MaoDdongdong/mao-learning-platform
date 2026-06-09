import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ChatPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <MessageSquare className="h-8 w-8 text-amber-700" />
        <div>
          <h1 className="text-3xl font-bold text-stone-900">AI Learning Assistant</h1>
          <p className="text-stone-600">Chat with an AI tutor about course topics</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Chat Interface</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-stone-600">Chat functionality requires database configuration. Please ensure DATABASE_URL is set and migrations are run.</p>
        </CardContent>
      </Card>
    </div>
  );
}