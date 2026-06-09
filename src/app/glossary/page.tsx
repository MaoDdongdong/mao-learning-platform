import { BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GlossaryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <BookOpen className="h-8 w-8 text-amber-700" />
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Historical Glossary</h1>
          <p className="text-stone-600">Chinese historical terms and definitions</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Glossary Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-stone-600">Glossary terms will be listed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}