import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900 mb-8">Your Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600 mb-2">Sign in to access your dashboard</p>
            <Badge variant="outline">Guest</Badge>
          </CardContent>
        </Card>

        {/* Subscription Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Subscription</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600 mb-2">Current plan</p>
            <Badge className="bg-amber-700">Free</Badge>
          </CardContent>
        </Card>

        {/* Usage Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600 mb-2">Daily conversations</p>
            <p className="text-2xl font-bold text-stone-900">0 / 5</p>
          </CardContent>
        </Card>

        {/* Recent Conversations Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600">No conversations yet. Start chatting to see your history here.</p>
          </CardContent>
        </Card>

        {/* Saved Topics Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Saved Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600">No saved topics yet.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}