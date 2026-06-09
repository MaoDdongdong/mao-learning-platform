import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TopicsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <GraduationCap className="h-8 w-8 text-amber-700" />
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Topic Lessons</h1>
          <p className="text-stone-600">Structured learning materials</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Available Topics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-stone-600">Topic lessons will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}