import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 mb-8">About the Platform</h1>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                This platform is designed to help users understand modern Chinese history
                through AI-powered conversations, timelines, and structured lessons.
                We aim to provide balanced, source-aware educational content.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Educational Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                This platform is an educational AI tool based on public historical sources.
                It does not represent any government, political party, or official institution.
                AI-generated responses may contain errors and should be verified against
                reliable historical sources.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Use This Platform</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                Start by exploring the timeline to understand key events, then use the
                AI chat to ask questions and deepen your understanding. Topics provide
                structured lessons, and the glossary helps with key terms.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}