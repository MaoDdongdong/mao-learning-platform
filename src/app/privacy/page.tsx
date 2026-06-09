import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 mb-8">Privacy Policy</h1>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                We collect information you provide directly, including when you create
                an account, use our chat features, or contact us. This includes your
                email address and conversation history.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How We Use Information</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                We use your information to provide and improve our services, protect
                against abuse, and comply with legal obligations. Conversation history
                is stored to enable you to continue your learning journey.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                We implement appropriate security measures to protect your personal
                information. We do not sell your data to third parties.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="text-stone-600">
              <p>
                You have the right to access, correct, or delete your personal data.
                Contact us at privacy@example.com for any privacy-related requests.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}