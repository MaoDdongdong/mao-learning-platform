import { Library } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SourcesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Library className="h-8 w-8 text-amber-700" />
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Source Library</h1>
          <p className="text-stone-600">Historical sources with reliability ratings</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Knowledge Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-stone-600">Sources will be listed here with reliability levels.</p>
        </CardContent>
      </Card>
    </div>
  );
}