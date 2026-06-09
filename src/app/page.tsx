import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Calendar, GraduationCap, BookOpen, Library, ArrowRight } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "AI Learning Assistant",
    description: "Chat with an AI tutor to understand key concepts, events, and historical contexts.",
  },
  {
    icon: Calendar,
    title: "Interactive Timeline",
    description: "Explore chronological events with filtering and search capabilities.",
  },
  {
    icon: GraduationCap,
    title: "Structured Lessons",
    description: "Learn through comprehensive topic-based lessons with multiple perspectives.",
  },
  {
    icon: BookOpen,
    title: "Reference Glossary",
    description: "Understand key terms with definitions, origins, and usage examples.",
  },
  {
    icon: Library,
    title: "Source Library",
    description: "Access cited sources with reliability ratings for research.",
  },
];

const exampleQuestions = [
  "What are the key topics covered in this course?",
  "Can you explain the main concepts?",
  "What resources are available for further study?",
  "How is this topic assessed?",
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-b from-stone-100 to-stone-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              AI-Powered Learning Platform
            </h1>
            <p className="text-lg md:text-xl text-stone-600 mb-8 leading-relaxed">
              An interactive learning platform that helps you understand key concepts,
              events, and developments through AI-powered conversations, timelines,
              and multi-perspective analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chat">
                <Button size="lg" className="bg-amber-700 hover:bg-amber-800 text-white w-full sm:w-auto">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Start Free Conversation
                </Button>
              </Link>
              <Link href="/timeline">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Calendar className="mr-2 h-5 w-5" />
                  Explore Timeline
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              How the Platform Works
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Our platform combines AI technology with structured content to provide
              an engaging and educational experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-stone-200">
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-amber-700 mb-2" />
                  <CardTitle className="text-xl text-stone-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Example Questions Section */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-8 text-center">
              Sample Questions to Explore
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {exampleQuestions.map((question) => (
                <Card key={question} className="bg-white border-stone-200 hover:border-amber-300 transition-colors">
                  <CardContent className="flex items-center gap-3 p-4">
                    <MessageSquare className="h-5 w-5 text-amber-700 flex-shrink-0" />
                    <span className="text-stone-700">{question}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/chat">
                <Button variant="outline" className="border-amber-700 text-amber-700 hover:bg-amber-50">
                  Try These Questions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Perspective Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
                Multi-Perspective Analysis
              </h2>
              <p className="text-stone-600 mb-4 leading-relaxed">
                Learning topics are complex and multifaceted. Our platform presents
                information from multiple analytical perspectives to give you a balanced
                understanding.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-700 mt-2 flex-shrink-0" />
                  <span className="text-stone-600">Historical context and background</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-700 mt-2 flex-shrink-0" />
                  <span className="text-stone-600">Key facts and established timeline</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-700 mt-2 flex-shrink-0" />
                  <span className="text-stone-600">Different scholarly viewpoints</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-700 mt-2 flex-shrink-0" />
                  <span className="text-stone-600">Primary source references</span>
                </li>
              </ul>
            </div>
            <div className="bg-stone-100 rounded-lg p-8">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                  <p className="text-sm font-medium text-stone-700 mb-1">Historical View</p>
                  <p className="text-sm text-stone-600">Background and context of events</p>
                </div>
                <div className="bg-white p-4 rounded border-l-4 border-green-500">
                  <p className="text-sm font-medium text-stone-700 mb-1">Academic Analysis</p>
                  <p className="text-sm text-stone-600">Scholarly interpretations and debates</p>
                </div>
                <div className="bg-white p-4 rounded border-l-4 border-purple-500">
                  <p className="text-sm font-medium text-stone-700 mb-1">Source Evaluation</p>
                  <p className="text-sm text-stone-600">Reliability ratings and source types</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-amber-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Learning Today
          </h2>
          <p className="text-amber-100 mb-8 max-w-2xl mx-auto">
            Begin your educational journey with our AI-powered learning platform.
            Free to get started with limited conversations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-white text-amber-700 hover:bg-amber-50 w-full sm:w-auto">
                Create Free Account
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-amber-800 w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}