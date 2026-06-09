import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 mb-8">Terms of Service</h1>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                By accessing or using this platform, you agree to be bound by these
                Terms of Service. If you do not agree to these terms, please do not
                use our services.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Educational Use</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                This platform is provided for educational purposes only. You agree to
                use the platform responsibly and not for any unlawful or harmful purposes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Conduct</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                You agree not to use the platform to generate content that promotes
                violence, hatred, or illegal activities. The AI assistant is designed
                to provide educational content and will refuse requests for harmful
                instructions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                The platform is provided &quot;as is&quot; without warranties of any kind.
                We do not guarantee the accuracy of AI-generated content. Users should
                verify information against reliable historical sources.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                We reserve the right to modify these terms at any time. Continued use
                of the platform after changes constitutes acceptance of the modified terms.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}