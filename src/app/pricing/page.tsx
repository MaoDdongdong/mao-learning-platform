import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Basic access for learning",
    features: ["5 daily AI conversations", "Basic timeline access", "First 3 topics", "Glossary access"],
    badge: null,
  },
  {
    name: "Pro",
    price: "Coming soon",
    description: "Full learning experience",
    features: ["More daily conversations", "All topics", "Multi-perspective analysis", "Source-backed answers"],
    badge: "Popular",
  },
  {
    name: "Premium",
    price: "Coming soon",
    description: "Advanced research tools",
    features: ["Unlimited conversations", "Exportable notes", "Research outlines", "Priority access"],
    badge: null,
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-stone-900 mb-4">Pricing Plans</h1>
        <p className="text-stone-600 max-w-2xl mx-auto">
          Choose the plan that fits your learning needs. All plans include access to our educational content.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <Card key={plan.name} className="relative">
            {plan.badge && (
              <Badge className="absolute -top-3 right-4 bg-amber-700">{plan.badge}</Badge>
            )}
            <CardHeader>
              <CardTitle className="text-xl">{plan.name}</CardTitle>
              <p className="text-2xl font-bold text-stone-900">{plan.price}</p>
              <p className="text-sm text-stone-600">{plan.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-sm text-stone-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}