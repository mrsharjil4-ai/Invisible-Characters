'use client';

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { UNICODE_PAGES_DATA, UnicodeCharPageData } from "@/lib/unicode-pages-data";
import {
  Copy,
  Check,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  XCircle,
  HelpCircle,
  Trash2,
} from "lucide-react";

const ACCENT = "#00a884";

export function UnicodeCharacterPage({ slug }: { slug: string }) {
  const data: UnicodeCharPageData = UNICODE_PAGES_DATA[slug];
  const { toast } = useToast();

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [repeatCount, setRepeatCount] = useState<number>(1);
  const [testValue, setTestValue] = useState<string>("");

  if (!data) return null;

  const otherChars = Object.values(UNICODE_PAGES_DATA).filter((item) => item.slug !== slug);

  const handleCopy = async (value: string, label: string, key: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      toast({
        title: "Copied to Clipboard!",
        description: `${label} copied and ready to paste.`,
      });
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleTestPreset = () => {
    const repeated = data.char.repeat(repeatCount);
    setTestValue(`Hello${repeated}World`);
  };

  const codePointBreakdown = Array.from(testValue).slice(0, 24).map((ch) => {
    const cp = ch.codePointAt(0) ?? 0;
    return `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;
  });

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-2 sm:px-4 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
        <Link href="/" className="hover:text-[#00a884] font-medium transition-colors inline-flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" />
          Invisible Characters
        </Link>
        <span>/</span>
        <Link href="/#unicode-table" className="hover:text-[#00a884] transition-colors">
          Unicode Space Table
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">{data.codePoint} {data.name}</span>
      </nav>

      {/* Hero Section */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-[#00a884] border border-emerald-200 text-xs font-mono font-semibold">
          <span>{data.codePoint}</span>
          <span>•</span>
          <span>{data.unicodeBlock}</span>
        </div>

        <h1 className="text-[1.65rem] sm:text-4xl font-display font-semibold tracking-tight text-slate-900">
          {data.shortTitle}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          {data.heroSummary}
        </p>
      </section>

      {/* Interactive Copy & Preview Tool */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Copy Box */}
        <Card className="border-2 border-emerald-200/80 bg-white shadow-sm overflow-hidden" style={{ borderTop: `4px solid ${ACCENT}` }}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2 text-xl">
              <span>Copy {data.name} ({data.codePoint})</span>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                {data.htmlDecimal}
              </span>
            </CardTitle>
            <CardDescription>
              Select how many characters you want and copy cleanly to your clipboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Visual Bracket Preview */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Character Preview Inside Brackets ({repeatCount}x)
              </div>
              <div
                className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 select-all py-2 overflow-x-auto"
                aria-label="Invisible character bracket preview"
              >
                [{data.char.repeat(repeatCount)}]
              </div>
              <div className="text-xs text-slate-500">{data.widthLabel}</div>
            </div>

            {/* Quantity Presets */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Repeat Count
              </span>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 5, 10, 20].map((qty) => (
                  <Button
                    key={qty}
                    type="button"
                    size="sm"
                    variant={repeatCount === qty ? "default" : "outline"}
                    onClick={() => setRepeatCount(qty)}
                    style={repeatCount === qty ? { backgroundColor: ACCENT } : undefined}
                    className={repeatCount === qty ? "text-white" : ""}
                  >
                    {qty}x
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() =>
                  handleCopy(
                    data.char.repeat(repeatCount),
                    `${repeatCount}x ${data.name} (${data.codePoint})`,
                    "main-char"
                  )
                }
                className="text-white font-semibold shadow-sm"
                style={{ backgroundColor: ACCENT }}
              >
                {copiedKey === "main-char" ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy {repeatCount > 1 ? `${repeatCount}x Character` : "Character"}
                  </>
                )}
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() =>
                  handleCopy(
                    data.htmlNamed.startsWith("&") ? data.htmlNamed : data.htmlDecimal,
                    "HTML entity",
                    "html-entity"
                  )
                }
              >
                {copiedKey === "html-entity" ? (
                  <>
                    <Check className="h-4 w-4 mr-2 text-[#00a884]" />
                    Copied HTML!
                  </>
                ) : (
                  <>
                    <Code2 className="h-4 w-4 mr-2" />
                    Copy {data.htmlNamed.startsWith("&") ? data.htmlNamed : data.htmlDecimal}
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Live Tester Box */}
        <Card className="border border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5 text-[#00a884]" />
              Live Space &amp; Codepoint Tester
            </CardTitle>
            <CardDescription>
              Paste below to verify the invisible character width or inspect its Unicode code points.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={testValue}
              onChange={(e) => setTestValue(e.target.value)}
              placeholder={`Paste ${data.name} (${data.codePoint}) here or insert a sample...`}
              className="min-h-[120px] font-mono text-sm bg-slate-50"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <Button type="button" size="sm" variant="outline" onClick={handleTestPreset}>
                  Insert Sample
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setTestValue("")}
                  disabled={!testValue}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1" />
                  Clear
                </Button>
              </div>
              <span className="text-xs font-mono text-slate-500">
                Length: {Array.from(testValue).length} chars
              </span>
            </div>

            {testValue && (
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  Detected Code Points {Array.from(testValue).length > 24 ? "(first 24)" : ""}
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {codePointBreakdown.map((cp, idx) => (
                    <span
                      key={`${cp}-${idx}`}
                      className={`px-1.5 py-0.5 rounded border ${
                        cp === data.codePoint
                          ? "bg-emerald-50 border-emerald-300 text-[#00a884] font-semibold"
                          : "bg-white border-slate-200 text-slate-600"
                      }`}
                    >
                      {cp}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Technical Specifications */}
      <Card className="border border-slate-200 bg-white shadow-sm overflow-hidden">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-xl">Technical Specifications &amp; Encoding</CardTitle>
          <CardDescription>
            Reference codes for HTML, CSS, JavaScript, UTF-8, UTF-16, and URL encoding.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {[
              { label: "Unicode Code Point", value: data.codePoint, copyable: true },
              { label: "Official Unicode Name", value: data.name, copyable: false },
              { label: "Unicode Block", value: data.unicodeBlock, copyable: false },
              { label: "General Category", value: data.category, copyable: false },
              { label: "Typographic Width", value: data.widthRatio, copyable: false },
              { label: "HTML Decimal Entity", value: data.htmlDecimal, copyable: true },
              { label: "HTML Named Entity", value: data.htmlNamed, copyable: data.htmlNamed.startsWith("&") },
              { label: "CSS Escape", value: data.cssEscape, copyable: true },
              { label: "JavaScript / JSON Escape", value: data.jsEscape, copyable: true },
              { label: "UTF-8 Byte Sequence", value: data.utf8Hex, copyable: true },
              { label: "UTF-16 Code Unit", value: data.utf16Hex, copyable: true },
              { label: "URL Percent Encoding", value: data.urlEncoded, copyable: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-3.5 hover:bg-slate-50/70 transition-colors"
              >
                <span className="text-sm font-medium text-slate-600">{row.label}</span>
                <div className="flex items-center gap-2">
                  <code className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 text-xs sm:text-sm font-mono">
                    {row.value}
                  </code>
                  {row.copyable && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-slate-500 hover:text-[#00a884]"
                      onClick={() => handleCopy(row.value, row.label, `spec-${row.label}`)}
                      aria-label={`Copy ${row.label}`}
                    >
                      {copiedKey === `spec-${row.label}` ? (
                        <Check className="h-3.5 w-3.5 text-[#00a884]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Overview + Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border border-slate-200 bg-white shadow-sm p-6 space-y-4">
          <h2 className="text-[1.55rem] sm:text-2xl font-display font-semibold text-slate-900">
            How {data.name} ({data.codePoint}) Works
          </h2>
          {data.overview.map((paragraph, i) => (
            <p key={i} className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {paragraph}
            </p>
          ))}
        </Card>

        <Card className="border border-emerald-200 bg-emerald-50/50 shadow-sm p-6 space-y-3">
          <h3 className="font-semibold text-slate-900 text-base sm:text-lg">Comparison Note</h3>
          <p className="text-sm text-slate-700 leading-relaxed">{data.comparisonNote}</p>
          <div className="pt-2">
            <Link
              href="/text-spacer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00a884] hover:underline"
            >
              Try Text Spacer Tool
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Card>
      </div>

      {/* Use Cases */}
      <section className="space-y-4">
        <h2 className="text-[1.55rem] sm:text-2xl font-display font-semibold text-slate-900">Common Use Cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.useCases.map((uc) => (
            <Card key={uc.title} className="border border-slate-200 bg-white p-5 space-y-1.5 shadow-xs">
              <h3 className="font-semibold text-slate-900 text-base">{uc.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{uc.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Platform Compatibility */}
      <section className="space-y-4">
        <h2 className="text-[1.55rem] sm:text-2xl font-display font-semibold text-slate-900">Platform Compatibility</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.compatibility.map((item) => (
            <Card key={item.platform} className="border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900 text-base">{item.platform}</h3>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-md border ${
                    item.status === "Supported"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : item.status === "Partial"
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-rose-50 text-rose-700 border-rose-200"
                  }`}
                >
                  {item.status === "Supported" && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {item.status === "Partial" && <AlertCircle className="h-3.5 w-3.5" />}
                  {item.status === "Stripped" && <XCircle className="h-3.5 w-3.5" />}
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.note}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Related Guide / Tools */}
      {data.relatedBlog && (
        <Card className="border border-blue-200 bg-blue-50/60 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <BookOpen className="h-3.5 w-3.5" />
              Detailed Guide
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-slate-900">{data.relatedBlog.title}</h3>
            <p className="text-sm text-slate-600">{data.relatedBlog.description}</p>
          </div>
          <Link
            href={`/blog/${data.relatedBlog.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white shrink-0 transition-opacity hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            Read Guide
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      )}

      {/* FAQs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#00a884]" />
          <h2 className="text-[1.55rem] sm:text-2xl font-display font-bold text-slate-900">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {data.faqs.map((faq) => (
            <Card key={faq.question} className="border border-slate-200 bg-white p-5 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Explore Related Space Characters */}
      <section className="space-y-4 pt-4 border-t border-slate-200">
        <h2 className="text-[1.55rem] sm:text-xl font-display font-bold text-slate-900">
          Other Unicode Space Characters
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {otherChars.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-[#00a884] transition-all flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-mono font-semibold text-[#00a884]">{item.codePoint}</div>
                <div className="font-bold text-sm text-slate-900 group-hover:text-[#00a884] transition-colors">
                  {item.name}
                </div>
                <div className="text-xs text-slate-500">{item.widthRatio}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#00a884] group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
