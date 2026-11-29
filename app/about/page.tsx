import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { StructuredData } from "@/components/StructuredData";
import { Shield, Heart, Zap, Globe, ArrowRight, BookOpen, Mail } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — InvisibleCharacters.io",
  description:
    "Learn about InvisibleCharacters.io and our mission to provide free, private, in-browser invisible text, Unicode font, and text formatting tools for everyone.",
  alternates: {
    canonical: "https://invisiblecharacters.io/about",
  },
  openGraph: {
    title: "About Us — InvisibleCharacters.io",
    description:
      "Learn about InvisibleCharacters.io and our mission to provide free, private, in-browser invisible text, Unicode font, and text formatting tools for everyone.",
    url: "https://invisiblecharacters.io/about",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "About InvisibleCharacters.io" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — InvisibleCharacters.io",
    description:
      "Learn about InvisibleCharacters.io and our free, client-side Unicode and invisible character utilities.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About InvisibleCharacters.io",
  url: "https://invisiblecharacters.io/about",
  description:
    "InvisibleCharacters.io provides free, fast, browser-based invisible Unicode character generators, text repeaters, spacers, and font converters.",
  mainEntity: {
    "@type": "Organization",
    name: "InvisibleCharacters.io",
    url: "https://invisiblecharacters.io",
    email: "support@invisiblecharacters.io",
  },
};

const tools = [
  {
    title: "Invisible Text Generator",
    href: "/",
    desc: "Generate blank characters (Hangul Filler U+3164, Zero Width Space, Braille Blank) with one click.",
  },
  {
    title: "Free Fire Name Spacer",
    href: "/free-fire-text",
    desc: "Create invisible in-game names, badge tags, and spaced clan handles for Free Fire & FF MAX.",
  },
  {
    title: "Unicode Font Converter",
    href: "/unicode-text-converter",
    desc: "Transform plain letters into cursive, gothic fraktur, bold, monospace, and bubble fonts.",
  },
  {
    title: "Text Spacer",
    href: "/text-spacer",
    desc: "Insert clean invisible line breaks and spacing for Instagram bios, captions, and social posts.",
  },
  {
    title: "100K Text Repeater",
    href: "/text-repeater",
    desc: "Repeat any text, emoji, or invisible character up to 100,000 times with custom separators.",
  },
  {
    title: "Reverse Text Generator",
    href: "/reverse-text",
    desc: "Flip sentences backwards, reverse word order, or mirror character sequences instantly.",
  },
  {
    title: "Upside Down Text Generator",
    href: "/upside-down-text",
    desc: "Flip letters 180 degrees vertically using authentic inverted Unicode glyphs.",
  },
  {
    title: "Mirror Text Generator",
    href: "/mirror-text-generator",
    desc: "Create true left-to-right reflected mirror typography and backwards flip text.",
  },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12 py-5 sm:py-8">
      <StructuredData schema={aboutSchema} />

      {/* Hero Section */}
      <div className="text-center space-y-3 sm:space-y-4">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md bg-emerald-50 text-[#00a884] text-xs sm:text-sm font-semibold border border-emerald-200 shadow-xs">
          <Heart className="h-4 w-4 shrink-0" />
          <span>Built for Creators, Gamers &amp; Communicators</span>
        </div>

        <h1 className="text-[1.65rem] sm:text-5xl font-semibold tracking-tight text-slate-900">
          About <span className="text-[#00a884]">InvisibleCharacters.io</span>
        </h1>

        <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Your reliable, free online toolkit for invisible characters, Unicode fonts, and modern text utilities.
        </p>
      </div>

      {/* Story Section */}
      <Card className="p-4 sm:p-8 border border-slate-200 bg-white shadow-sm space-y-5 sm:space-y-6">
        <div className="space-y-3 sm:space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
          <h2 className="text-lg sm:text-2xl font-semibold text-slate-900 leading-snug">Welcome to InvisibleCharacters.io</h2>
          <p>
            We are a team of software engineers, typographers, and gaming enthusiasts who believe that everyday text formatting tools should be fast, 100% free, and accessible to everyone without paywalls or registration forms.
          </p>
          <p>
            We built InvisibleCharacters.io to solve everyday digital frustrations: whether it is sending an empty message on WhatsApp, setting an invisible or spaced nickname in Garena Free Fire, adding clean line breaks to an Instagram bio, repeating patterns cleanly, or styling Unicode fonts without installing extra apps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-slate-100">
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="p-2 rounded-lg bg-emerald-100 text-[#00a884] w-fit">
              <Zap className="h-4 w-4" />
            </div>
            <h3 className="font-semibold text-sm text-slate-900">Instant &amp; Light</h3>
            <p className="text-xs text-slate-500">Zero loading screens. Conversions happen in real time directly in your browser.</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="p-2 rounded-lg bg-emerald-100 text-[#00a884] w-fit">
              <Shield className="h-4 w-4" />
            </div>
            <h3 className="font-semibold text-sm text-slate-900">100% Private</h3>
            <p className="text-xs text-slate-500">
              Your text stays on your device. Read our{" "}
              <Link href="/privacy-policy" className="text-[#00a884] underline font-medium">
                Privacy Policy
              </Link>{" "}
              to learn how we protect your privacy.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="p-2 rounded-lg bg-emerald-100 text-[#00a884] w-fit">
              <Globe className="h-4 w-4" />
            </div>
            <h3 className="font-semibold text-sm text-slate-900">Unicode Standards</h3>
            <p className="text-xs text-slate-500">Compliant with official Unicode Consortium character definitions and web standards.</p>
          </div>
        </div>
      </Card>

      {/* Tools overview */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-[1.55rem] sm:text-2xl font-semibold text-slate-900">What We Offer</h2>
          <Link href="/text-tools" className="text-sm font-semibold text-[#00a884] hover:underline inline-flex items-center gap-1">
            View Full Tools Directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {tools.map((tool) => (
            <Link key={tool.title} href={tool.href} className="group">
              <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white hover:border-[#00a884] transition-all h-full">
                <h3 className="font-semibold text-base text-slate-900 group-hover:text-[#00a884] transition-colors flex items-center justify-between">
                  <span>{tool.title}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#00a884] group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-2">{tool.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Resources & Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <Link href="/blog" className="group">
          <Card className="p-4 sm:p-6 border border-slate-200 bg-white hover:border-[#00a884] transition-all h-full space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-[#00a884]">
              <BookOpen className="h-5 w-5 text-[#00a884]" />
              <span>Unicode Guides &amp; Blog</span>
            </div>
            <p className="text-sm text-slate-600">
              Explore technical guides on Unicode spaces, blank characters, and formatting tutorials.
            </p>
          </Card>
        </Link>

        <Link href="/contact" className="group">
          <Card className="p-4 sm:p-6 border border-slate-200 bg-white hover:border-[#00a884] transition-all h-full space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-[#00a884]">
              <Mail className="h-5 w-5 text-[#00a884]" />
              <span>Need Help or Feedback?</span>
            </div>
            <p className="text-sm text-slate-600">
              Reach out through our contact form or email{" "}
              <span className="font-semibold text-[#00a884]">support@invisiblecharacters.io</span>.
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
