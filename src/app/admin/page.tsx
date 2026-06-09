import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Calendar, FileText, Library } from "lucide-react";

const adminLinks = [
  { href: "/admin/topics", label: "Manage Topics", icon: FileText },
  { href: "/admin/timeline", label: "Manage Timeline", icon: Calendar },
  { href: "/admin/glossary", label: "Manage Glossary", icon: BookOpen },
  { href: "/admin/sources", label: "Manage Sources", icon: Library },
];

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminLinks.map((link) => (
          <Card key={link.href} className="hover:border-amber-300 transition-colors">
            <a href={link.href}>
              <CardHeader>
                <link.icon className="h-8 w-8 text-amber-700 mb-2" />
                <CardTitle className="text-lg">{link.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-stone-600">Click to manage {link.label.toLowerCase()}</p>
              </CardContent>
            </a>
          </Card>
        ))}
      </div>

     <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-stone-600">Admin statistics will be displayed here once the database is configured.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}