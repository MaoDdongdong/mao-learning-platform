import Link from "next/link";
import { BookMarked } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/pricing", label: "Pricing" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold text-stone-900 mb-4">
              <BookMarked className="h-5 w-5 text-amber-700" />
              <span>Mao & Modern China</span>
            </Link>
            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              An educational AI platform for exploring modern Chinese history.
              Our AI historical guide helps users understand historical events through
              conversations, timelines, and multi-perspective analysis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-stone-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-600 hover:text-amber-700 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Educational Resources */}
          <div>
            <h3 className="font-semibold text-stone-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/topics" className="text-sm text-stone-600 hover:text-amber-700 transition-colors">Topics</Link></li>
              <li><Link href="/timeline" className="text-sm text-stone-600 hover:text-amber-700 transition-colors">Timeline</Link></li>
              <li><Link href="/glossary" className="text-sm text-stone-600 hover:text-amber-700 transition-colors">Glossary</Link></li>
              <li><Link href="/sources" className="text-sm text-stone-600 hover:text-amber-700 transition-colors">Sources</Link></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-stone-200 mt-8 pt-8">
          <p className="text-xs text-stone-500 leading-relaxed">
            This platform is an educational AI tool based on public historical sources.
            It does not represent any government, political party, or official institution.
            AI-generated responses may contain errors and should be verified against reliable
            historical sources. Content is for educational purposes only.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-4 pt-4 border-t border-stone-100">
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} Mao & Modern China Learning Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}