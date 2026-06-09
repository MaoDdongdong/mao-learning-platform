import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TimelinePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="h-8 w-8 text-amber-700" />
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Historical Timeline</h1>
          <p className="text-stone-600">Explore key events chronologically</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Timeline Events</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-stone-600">Timeline events will be loaded from the database.</p>
        </CardContent>
      </Card>
    </div>
  );
}