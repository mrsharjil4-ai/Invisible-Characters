'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlignVerticalSpaceAround,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Flame,
  FlipHorizontal,
  Gamepad2,
  Layers,
  Repeat,
  Search,
  Sparkles,
  Type,
  X,
} from "lucide-react";

type ToolCategory = "all" | "blank-gaming" | "flip-reverse" | "formatting-bulk";

export interface ToolDirectoryItem {
  id: string;
  href: string;
  title: string;
  category: Exclude<ToolCategory, "all">;
  description: string;
  platforms: string;
  capability: string;
  accentColor: string;
  iconName:
    | "eye-off"
    | "flame"
    | "repeat"
    | "arrow-up-down"
    | "arrow-left-right"
    | "flip-horizontal"
    | "sparkles"
    | "spacer";
  keywords: string[];
}

export interface DirectoryFaqItem {
  question: string;
  answer: string;
}

const TOOLS: ToolDirectoryItem[] = [
  {
    id: "invisible-text",
    href: "/",
    title: "Invisible Text Generator",
    category: "blank-gaming",
    description:
      "Copy verified blank Unicode characters for empty WhatsApp messages, Discord names, and clean profile bios.",
    platforms: "WhatsApp, Discord, Instagram, TikTok",
    capability: "Instant empty character copy",
    accentColor: "#00a884",
    iconName: "eye-off",
    keywords: ["blank", "empty", "space", "hangul", "whatsapp", "discord"],
  },
  {
    id: "free-fire-text",
    href: "/free-fire-text",
    title: "Free Fire Invisible Name",
    category: "blank-gaming",
    description:
      "Create blank nicknames, custom clan tags, and spaced in-game IDs tailored for Free Fire and FF MAX.",
    platforms: "Free Fire, FF MAX, PUBG, BGMI",
    capability: "Game-safe blank spaces",
    accentColor: "#ea580c",
    iconName: "flame",
    keywords: ["ff", "gaming", "nickname", "guild", "tag", "space", "pubg"],
  },
  {
    id: "text-repeater",
    href: "/text-repeater",
    title: "Text Repeater (100K)",
    category: "formatting-bulk",
    description:
      "Multiply any word, phrase, emoji, or line up to 100,000 times with custom separators, numbering, and TXT export.",
    platforms: "WhatsApp, Discord, QA Testing, Docs",
    capability: "Up to 100,000 repetitions",
    accentColor: "#0d9488",
    iconName: "repeat",
    keywords: ["duplicate", "multiply", "100k", "bulk", "repeat", "numbering", "txt"],
  },
  {
    id: "upside-down-text",
    href: "/upside-down-text",
    title: "Upside Down Text",
    category: "flip-reverse",
    description:
      "Flip letters, numbers, and punctuation 180 degrees vertically using crisp Unicode glyphs with upright preview.",
    platforms: "Instagram Bios, Discord, X, Trivia",
    capability: "4 rotation & flip modes",
    accentColor: "#00a884",
    iconName: "arrow-up-down",
    keywords: ["flip", "180", "inverted", "rotate", "unicode", "spoiler"],
  },
  {
    id: "reverse-text",
    href: "/reverse-text",
    title: "Reverse Text Generator",
    category: "flip-reverse",
    description:
      "Reverse full character strings, invert sentence word order, or flip individual words backwards in real time.",
    platforms: "Puzzles, Coding Checks, Social Posts",
    capability: "Character & word reversal",
    accentColor: "#7c3aed",
    iconName: "arrow-left-right",
    keywords: ["backwards", "reverse", "word order", "palindrome"],
  },
  {
    id: "mirror-text",
    href: "/mirror-text-generator",
    title: "Mirror Text Generator",
    category: "flip-reverse",
    description:
      "Generate horizontally reflected mirror lettering with clean Unicode lookalikes for bios, stickers, and headers.",
    platforms: "Stickers, Bios, Discord, Design Mockups",
    capability: "Horizontal text reflection",
    accentColor: "#0891b2",
    iconName: "flip-horizontal",
    keywords: ["reflect", "horizontal", "mirror", "backward", "bio"],
  },
  {
    id: "unicode-converter",
    href: "/unicode-text-converter",
    title: "Unicode Font Converter",
    category: "formatting-bulk",
    description:
      "Transform plain text into bold, cursive script, gothic, monospace, and bubble fonts that paste anywhere.",
    platforms: "Instagram, YouTube, X, LinkedIn",
    capability: "Stylish Unicode font styles",
    accentColor: "#2563eb",
    iconName: "sparkles",
    keywords: ["font", "bold", "cursive", "gothic", "stylish"],
  },
  {
    id: "text-spacer",
    href: "/text-spacer",
    title: "Aesthetic Text Spacer",
    category: "formatting-bulk",
    description:
      "Add clean wide spacing, invisible line breaks, and dot dividers so social captions preserve your layout.",
    platforms: "Instagram Captions, TikTok, Bios",
    capability: "Caption line-break fixer",
    accentColor: "#059669",
    iconName: "spacer",
    keywords: ["caption", "instagram", "line break", "wide", "aesthetic", "spacing"],
  },
];

const CATEGORIES: { id: ToolCategory; label: string }[] = [
  { id: "all", label: "All Tools" },
  { id: "blank-gaming", label: "Blank & Gaming" },
  { id: "flip-reverse", label: "Flip & Reverse" },
  { id: "formatting-bulk", label: "Fonts & Bulk" },
];

function renderToolIcon(iconName: ToolDirectoryItem["iconName"], color: string) {
  const props = { className: "h-5 w-5", style: { color } };
  switch (iconName) {
    case "eye-off":
      return <EyeOff {...props} />;
    case "flame":
      return <Flame {...props} />;
    case "repeat":
      return <Repeat {...props} />;
    case "arrow-up-down":
      return <ArrowUpDown {...props} />;
    case "arrow-left-right":
      return <ArrowLeftRight {...props} />;
    case "flip-horizontal":
      return <FlipHorizontal {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "spacer":
      return <AlignVerticalSpaceAround {...props} />;
  }
}

export function TextToolsDirectory({ faqs }: { faqs: DirectoryFaqItem[] }) {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.platforms.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const isFiltered = activeCategory !== "all" || searchQuery.trim().length > 0;

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-12 space-y-12 sm:space-y-20">
      {/* Centered Hero & Unified Filter Bar */}
      <section className="space-y-6 sm:space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#047857]">
            InvisibleCharacters.io Suite
          </p>

          <h1 className="text-[1.65rem] sm:text-5xl font-display font-semibold tracking-tight text-slate-900 text-balance leading-[1.15] sm:leading-[1.1]">
            Text Tools &amp; <span className="text-[#00a884]">Unicode Utilities</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Fast browser-based utilities for invisible characters, Free Fire nicknames, Unicode fonts, text flipping, spacing, and 100K repetition.
          </p>
        </div>

        {/* Clean Responsive Filter + Search Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 sm:gap-3 max-w-4xl mx-auto bg-white p-2.5 sm:p-2 rounded-2xl border border-slate-200/80 shadow-xs">
          <div
            role="tablist"
            aria-label="Filter text tools by category"
            className="grid grid-cols-2 sm:flex sm:items-center gap-1.5 sm:gap-1"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884] ${
                    active
                      ? "bg-[#00a884] text-white shadow-xs"
                      : "bg-slate-50 sm:bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="relative md:w-64 shrink-0">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools..."
              aria-label="Search text tools"
              className="w-full h-10 pl-9 pr-8 rounded-xl border border-slate-200/80 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#00a884] focus:ring-2 focus:ring-[#00a884]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Tools Cards Grid */}
        {filteredTools.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-2xl border border-slate-200/80 bg-white p-10 text-center space-y-3 shadow-xs">
            <p className="text-base font-semibold text-slate-900">
              No tool matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-slate-500">
              Try searching for invisible, Free Fire, repeat, flip, font, or spacer.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#00a884] text-white text-sm font-semibold hover:bg-[#009675] transition-colors cursor-pointer"
            >
              Show All Tools
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {isFiltered && (
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="tabular-nums">
                  Showing {filteredTools.length} of {TOOLS.length} utilities
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="text-[#00a884] font-semibold hover:underline cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {filteredTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/85 bg-white p-4 sm:p-6 shadow-xs hover:border-[#00a884]/60 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-3 sm:gap-3.5">
                        <div
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                          style={{ backgroundColor: `${tool.accentColor}14` }}
                        >
                          {renderToolIcon(tool.iconName, tool.accentColor)}
                        </div>
                        <h2 className="text-base sm:text-xl font-semibold text-slate-900 group-hover:text-[#00a884] transition-colors leading-snug">
                          {tool.title}
                        </h2>
                      </div>

                      <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-[#00a884] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 font-medium">{tool.capability}</span>
                    <span className="font-semibold text-[#00a884] group-hover:underline whitespace-nowrap shrink-0">
                      Open tool
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Clean Comparison Table */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Quick Tool Comparison
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Find the exact utility suited for your messaging app, game profile, or formatting task.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/85 bg-white shadow-xs">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-700 font-semibold">
                <th className="py-3.5 px-5">Tool</th>
                <th className="py-3.5 px-5">Best Platforms</th>
                <th className="py-3.5 px-5">Key Feature</th>
                <th className="py-3.5 px-5 text-right">Launch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TOOLS.map((tool) => (
                <tr key={tool.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                    <Link href={tool.href} className="hover:text-[#00a884] transition-colors">
                      {tool.title}
                    </Link>
                  </td>
                  <td className="py-3.5 px-5 text-slate-600">{tool.platforms}</td>
                  <td className="py-3.5 px-5 text-slate-600">{tool.capability}</td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <Link
                      href={tool.href}
                      aria-label={`Open ${tool.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#00a884] hover:underline"
                    >
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Multi-Tool Workflows */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Combine Tools for Better Results
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Practical ways creators, gamers, and developers pair these utilities together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200/85 bg-white p-4 sm:p-6 shadow-xs hover:border-[#00a884]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Gamepad2 className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500">Gaming Profiles</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                Invisible &amp; Styled Clan Names
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pair invisible spaces from our{" "}
                <Link href="/free-fire-text" className="text-[#00a884] font-normal hover:underline">
                  Free Fire Invisible Name
                </Link>{" "}
                tool with clean lettering from the{" "}
                <Link href="/unicode-text-converter" className="text-[#00a884] font-normal hover:underline">
                  Unicode Font Converter
                </Link>
                .
              </p>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#00a884]">
              <Link href="/free-fire-text" className="inline-flex items-center gap-1 hover:underline">
                <span>Free Fire Name</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/unicode-text-converter" className="inline-flex items-center gap-1 hover:underline">
                <span>Unicode Fonts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/85 bg-white p-4 sm:p-6 shadow-xs hover:border-[#00a884]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#00a884] flex items-center justify-center shrink-0">
                  <Type className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500">Social Media Bios</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                Clean Social Bio Formatting
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Keep line breaks intact in Instagram bios via{" "}
                <Link href="/text-spacer" className="text-[#00a884] font-normal hover:underline">
                  Aesthetic Text Spacer
                </Link>{" "}
                and stand out with{" "}
                <Link href="/upside-down-text" className="text-[#00a884] font-normal hover:underline">
                  Upside Down Text
                </Link>
                .
              </p>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#00a884]">
              <Link href="/text-spacer" className="inline-flex items-center gap-1 hover:underline">
                <span>Text Spacer</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/upside-down-text" className="inline-flex items-center gap-1 hover:underline">
                <span>Upside Down</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/85 bg-white p-4 sm:p-6 shadow-xs hover:border-[#00a884]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Layers className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500">QA &amp; Bulk Formatting</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                Bulk &amp; String Testing
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Generate up to 100,000 repeated lines in{" "}
                <Link href="/text-repeater" className="text-[#00a884] font-normal hover:underline">
                  Text Repeater
                </Link>{" "}
                or test character reversal edge cases with{" "}
                <Link href="/reverse-text" className="text-[#00a884] font-normal hover:underline">
                  Reverse Text
                </Link>
                .
              </p>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#00a884]">
              <Link href="/text-repeater" className="inline-flex items-center gap-1 hover:underline">
                <span>Text Repeater</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/reverse-text" className="inline-flex items-center gap-1 hover:underline">
                <span>Reverse Text</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto py-8 border-t border-border">
        <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="border faq-item rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/30 transition-colors cursor-pointer"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span className="font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-blue-200 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
