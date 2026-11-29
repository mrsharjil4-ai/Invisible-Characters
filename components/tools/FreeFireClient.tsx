'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Check, Copy, Flame, Minus, Plus, Shield, Zap } from "lucide-react";

const ACCENT = "#00a884";

const MODES = {
  generatorA: {
    label: "Generator A",
    char: "\u3164",
    unicode: "U+3164",
    name: "Hangul Filler",
  },
  generatorB: {
    label: "Generator B",
    char: "\u2800",
    unicode: "U+2800",
    name: "Braille Pattern Blank",
  },
  safeMode: {
    label: "Safe Mode",
    char: "\u0020",
    unicode: "U+0020",
    name: "Standard Space",
  },
};

type ModeKey = keyof typeof MODES;

const FF_CHARS = [
  {
    code: "U+3164",
    char: "\u3164",
    name: "Hangul Filler",
    hint: "(invisible)",
    label: "★ BEST FOR FF",
    badge: "TOP PICK",
  },
  {
    code: "U+FFA0",
    char: "\uffa0",
    name: "HW Hangul Filler",
    hint: "(half-width)",
    label: "HALF-WIDTH",
    badge: null,
  },
  {
    code: "U+200B",
    char: "\u200b",
    name: "Zero-Width Space",
    hint: "(zero-width)",
    label: "ZERO-WIDTH",
    badge: null,
  },
  {
    code: "U+00A0",
    char: "\u00a0",
    name: "No-Break Space",
    hint: "(no-break)",
    label: "NO-BREAK SPACE",
    badge: null,
  },
  {
    code: "U+2003",
    char: "\u2003",
    name: "Em Space",
    hint: "(em)",
    label: "EM SPACE (WIDE)",
    badge: null,
  },
  {
    code: "U+2800",
    char: "\u2800",
    name: "Braille Blank",
    hint: "(braille)",
    label: "✅ BEST FALLBACK",
    badge: null,
  },
  {
    code: "U+200E",
    char: "\u200e",
    name: "LTR Mark",
    hint: "(LTR mark)",
    label: "DIRECTION MARK",
    badge: null,
  },
  {
    code: "U+3000",
    char: "\u3000",
    name: "Ideographic Space",
    hint: "(CJK)",
    label: "IDEOGRAPHIC",
    badge: null,
  },
];

const PUBG_CHARS = [
  {
    code: "U+3164",
    char: "\u3164",
    name: "Hangul Filler",
    hint: "(invisible)",
    label: "★ BEST FOR PUBG",
    badge: "TOP PICK",
  },
  {
    code: "U+200B",
    char: "\u200b",
    name: "Zero-Width Space",
    hint: "(zero-width)",
    label: "ZERO-WIDTH",
    badge: null,
  },
  {
    code: "U+2800",
    char: "\u2800",
    name: "Braille Blank",
    hint: "(braille)",
    label: "✅ BEST FALLBACK",
    badge: null,
  },
  {
    code: "U+2009",
    char: "\u2009",
    name: "Thin Space",
    hint: "(thin)",
    label: "THIN SPACE",
    badge: null,
  },
  {
    code: "U+200A",
    char: "\u200a",
    name: "Hair Space",
    hint: "(hair)",
    label: "HAIR SPACE",
    badge: null,
  },
  {
    code: "U+2007",
    char: "\u2007",
    name: "Figure Space",
    hint: "(figure)",
    label: "FIGURE SPACE",
    badge: null,
  },
];

export function FreeFireGeneratorCard() {
  const { toast } = useToast();
  const [length, setLength] = useState(1);
  const [mode, setMode] = useState<ModeKey>("generatorA");
  const [generatedText, setGeneratedText] = useState(MODES.generatorA.char);
  const [copied, setCopied] = useState(false);

  const increment = () => {
    const next = Math.min(length + 1, 200);
    setLength(next);
    setGeneratedText(MODES[mode].char.repeat(next));
  };

  const decrement = () => {
    const next = Math.max(length - 1, 1);
    setLength(next);
    setGeneratedText(MODES[mode].char.repeat(next));
  };

  const handleGenerate = () => {
    const char = MODES[mode].char;
    const text = char.repeat(length);
    setGeneratedText(text);
    toast({
      title: "Invisible Text Generated!",
      description: `${length} ${MODES[mode].name} characters ready to copy.`,
    });
  };

  const handleCopy = async () => {
    const textToCopy = generatedText || MODES[mode].char.repeat(length);
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Paste it directly into your Free Fire nickname field.",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card
      className="glass-card overflow-hidden shadow-lg"
      style={{ border: "1.5px solid #00a88430" }}
    >
      <CardContent className="p-6 space-y-6">
        {/* Step 1 */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 1: Choose Mode &amp; Length
          </p>
          <div
            className="rounded-xl border-2 border-solid p-4 space-y-4"
            style={{ borderColor: "#00a88440" }}
          >
            <Tabs
              value={mode}
              onValueChange={(v) => {
                const nextMode = v as ModeKey;
                setMode(nextMode);
                setGeneratedText(MODES[nextMode].char.repeat(length));
              }}
            >
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="generatorA" data-testid="tab-generator-a">
                  <Zap className="h-3.5 w-3.5 mr-1.5" /> Gen A
                </TabsTrigger>
                <TabsTrigger value="generatorB" data-testid="tab-generator-b">
                  <Shield className="h-3.5 w-3.5 mr-1.5" /> Gen B
                </TabsTrigger>
                <TabsTrigger value="safeMode" data-testid="tab-safe-mode">
                  Safe Mode
                </TabsTrigger>
              </TabsList>
              <TabsContent value="generatorA">
                <p
                  className="text-xs text-muted-foreground mt-2 p-2 rounded-lg border"
                  style={{
                    backgroundColor: "#00a88410",
                    borderColor: "#00a88430",
                  }}
                >
                  <strong className="text-foreground">
                    Hangul Filler ({MODES.generatorA.unicode})
                  </strong>{" "}
                  — best compatibility with Free Fire.
                </p>
              </TabsContent>
              <TabsContent value="generatorB">
                <p className="text-xs text-muted-foreground mt-2 p-2 bg-blue-50 rounded-lg border border-blue-100">
                  <strong className="text-foreground">
                    Braille Pattern Blank ({MODES.generatorB.unicode})
                  </strong>{" "}
                  — alternative if Gen A is rejected.
                </p>
              </TabsContent>
              <TabsContent value="safeMode">
                <p className="text-xs text-muted-foreground mt-2 p-2 bg-gray-50 rounded-lg border border-gray-200">
                  <strong className="text-foreground">
                    Standard Space ({MODES.safeMode.unicode})
                  </strong>{" "}
                  — for testing text formatting.
                </p>
              </TabsContent>
            </Tabs>

            <div className="flex gap-2 w-full">
              <Button
                type="button"
                size="icon"
                onClick={decrement}
                data-testid="button-ff-decrement"
                className="text-white flex-shrink-0"
                style={{
                  backgroundColor: "#00a884",
                  borderColor: "#00a884",
                }}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="ff-length"
                data-testid="input-ff-length"
                type="number"
                value={length}
                onChange={(e) =>
                  setLength(Math.min(200, Math.max(1, Number(e.target.value))))
                }
                className="text-lg font-mono text-center flex-1"
                min={1}
                max={200}
              />
              <Button
                type="button"
                size="icon"
                onClick={increment}
                data-testid="button-ff-increment"
                className="text-white flex-shrink-0"
                style={{
                  backgroundColor: "#00a884",
                  borderColor: "#00a884",
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground">
              Recommended: 15–30 characters for a fully blank nickname
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 2: Generate Text
          </p>
          <Button
            type="button"
            data-testid="button-ff-generate"
            onClick={handleGenerate}
            className="text-white w-full shadow-md"
            style={{ backgroundColor: "#00a884" }}
          >
            <Flame className="mr-2 h-4 w-4" />
            Generate Invisible Text
          </Button>
        </div>

        {/* Step 3 */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 3: Copy &amp; Paste into Free Fire
          </p>
          <div className="rounded-md border border-input bg-muted/20 overflow-hidden">
            <div className="relative">
              {generatedText && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none px-3 py-2 pr-24 text-sm font-mono leading-relaxed break-all whitespace-pre-wrap select-none overflow-hidden"
                >
                  <span className="bg-[#00a88426] text-transparent rounded-[2px] box-decoration-clone py-0.5">
                    {"x".repeat(generatedText.length)}
                  </span>
                </div>
              )}
              <Textarea
                readOnly
                data-testid="textarea-ff-output"
                value={generatedText}
                placeholder="Your invisible text will appear here..."
                className={`relative z-10 min-h-[90px] border-0 bg-transparent shadow-none resize-none font-mono text-sm leading-relaxed pr-24 focus-visible:ring-0 transition-colors ${
                  generatedText
                    ? "text-transparent selection:bg-[#00a884]/25"
                    : "text-foreground"
                }`}
              />
              {generatedText && (
                <span className="absolute z-20 top-2 right-2 text-xs text-muted-foreground bg-background/90 backdrop-blur px-2 py-1 rounded border border-border tabular-nums">
                  {generatedText.length} chars
                </span>
              )}
            </div>
            {generatedText && (
              <div className="h-1.5 w-full bg-slate-200/70" aria-hidden="true">
                <div
                  className="h-full bg-[#00a884] transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(1, (generatedText.length / 200) * 100)
                    )}%`,
                  }}
                />
              </div>
            )}
          </div>
          <Button
            onClick={handleCopy}
            data-testid="button-ff-copy"
            disabled={!generatedText}
            size="lg"
            className="w-full text-white"
            style={{
              backgroundColor: copied ? "#16a34a" : "#00a884",
            }}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" /> Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" /> Copy Invisible Text
              </>
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Paste directly into your Free Fire nickname field
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function FreeFireGameCards() {
  const { toast } = useToast();
  const [copiedCard, setCopiedCard] = useState<string | null>(null);
  const [openGameSection, setOpenGameSection] = useState<string | null>("ff");

  const toggleGameSection = (game: string) => {
    setOpenGameSection((prev) => (prev === game ? null : game));
  };

  const handleCopyCard = async (char: string, code: string, label: string) => {
    const success = await copyToClipboard(char);
    if (success) {
      setCopiedCard(code);
      toast({
        title: "Copied!",
        description: `${label} character copied to clipboard.`,
      });
      setTimeout(() => setCopiedCard(null), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto border-t border-border pt-10">
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {[
          {
            key: "ff",
            label: "Free Fire",
            icon: <Flame className="h-4 w-4" />,
          },
          {
            key: "pubg",
            label: "PUBG",
            icon: <Shield className="h-4 w-4" />,
          },
        ].map(({ key, label, icon }) => {
          const isOpen = openGameSection === key;
          return (
            <button
              key={key}
              onClick={() => toggleGameSection(key)}
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 cursor-pointer"
              style={{
                backgroundColor: isOpen ? "#019270" : ACCENT,
                color: "#fff",
              }}
            >
              {icon} {label}
            </button>
          );
        })}
      </div>

      {openGameSection === "ff" && (
        <div className="mb-8">
          <h2 className="text-[1.55rem] sm:text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <Flame className="h-6 w-6" style={{ color: ACCENT }} />
            Free Fire Invisible Space — One Click Copy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FF_CHARS.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-border bg-white p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: ACCENT }}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded text-white"
                      style={{ backgroundColor: ACCENT }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="rounded-lg border-2 border-dashed border-border bg-muted/30 px-4 py-3 text-center">
                  <span className="text-sm text-muted-foreground italic">
                    {item.hint}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.code} — {item.name}
                </p>
                <Button
                  className="w-full text-white mt-auto"
                  style={{
                    backgroundColor:
                      copiedCard === item.code ? "#16a34a" : ACCENT,
                  }}
                  onClick={() => handleCopyCard(item.char, item.code, item.name)}
                >
                  {copiedCard === item.code ? (
                    <>
                      <Check className="mr-2 h-4 w-4" /> Copied!
                    </>
                  ) : (
                    <>Copy {item.name}</>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {openGameSection === "pubg" && (
        <div className="mb-8">
          <h2 className="text-[1.55rem] sm:text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <Shield className="h-6 w-6" style={{ color: ACCENT }} />
            PUBG Invisible Space — One Click Copy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PUBG_CHARS.map((item) => (
              <div
                key={"pubg-" + item.code}
                className="rounded-xl border border-border bg-white p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: ACCENT }}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded text-white"
                      style={{ backgroundColor: ACCENT }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="rounded-lg border-2 border-dashed border-border bg-muted/30 px-4 py-3 text-center">
                  <span className="text-sm text-muted-foreground italic">
                    {item.hint}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.code} — {item.name}
                </p>
                <Button
                  className="w-full text-white mt-auto"
                  style={{
                    backgroundColor:
                      copiedCard === "pubg-" + item.code ? "#16a34a" : ACCENT,
                  }}
                  onClick={() =>
                    handleCopyCard(item.char, "pubg-" + item.code, item.name)
                  }
                >
                  {copiedCard === "pubg-" + item.code ? (
                    <>
                      <Check className="mr-2 h-4 w-4" /> Copied!
                    </>
                  ) : (
                    <>Copy {item.name}</>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
