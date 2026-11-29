'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { generateInvisibleText } from "@/lib/generator";
import { Check, Copy, EyeOff, Minus, Plus } from "lucide-react";

const ACCENT = "#00a884";

const INVISIBLE_CHARS = [
  {
    code: "U+3164",
    char: "\u3164",
    name: "Hangul Filler",
    badge: "Gamers Favorite",
    badgeColor: ACCENT,
    description:
      "Highly requested for gaming names (Free Fire, BGMI, WhatsApp, Discord). Counts as a valid standard letter but renders fully invisible.",
  },
  {
    code: "U+200B",
    char: "\u200b",
    name: "Zero Width Space",
    badge: "Web/Devs Standard",
    badgeColor: "#6366f1",
    description:
      "Zero-width space. Invisible layout helper that sits between letters to break words, bypass message filters, or separate texts.",
  },
  {
    code: "U+2800",
    char: "\u2800",
    name: "Braille Pattern Blank",
    badge: "Social Blank",
    badgeColor: ACCENT,
    description:
      "Represents a completely empty Braille cell. Excellent for empty comment sections, social posts, and WhatsApp status spacing.",
  },
  {
    code: "U+205F",
    char: "\u205f",
    name: "Mathematical Space",
    badge: "Alternative Space",
    badgeColor: "#6366f1",
    description:
      "Medium mathematical space. A specialized blank character that works wonders when modern filter blockers scan zero-width codes.",
  },
  {
    code: "U+1680",
    char: "\u1680",
    name: "Ogham Space Mark",
    badge: "Glyph Space",
    badgeColor: "#6366f1",
    description:
      "Ogham glyph divider. In modern browsers, it behaves and renders as an invisible spacing divider suitable for name styling.",
  },
  {
    code: "U+200C",
    char: "\u200c",
    name: "Zero Width Non-Joiner",
    badge: "Text Formatter",
    badgeColor: "#f59e0b",
    description:
      "Prevents two adjacent characters from forming a ligature or joining. Invisible yet effective for bypassing word-join detection in usernames and bios.",
  },
];

export function InvisibleGeneratorCard() {
  const { toast } = useToast();
  const [charLength, setCharLength] = useState<number>(1);
  const [generatedText, setGeneratedText] = useState("");
  const [copied, setCopied] = useState(false);

  const increment = () => {
    setCharLength((prev) => Math.min(prev + 1, 5000));
  };

  const decrement = () => {
    setCharLength((prev) => Math.max(prev - 1, 1));
  };

  const handleLengthChange = (val: number) => {
    if (!Number.isFinite(val)) {
      setCharLength(1);
      return;
    }
    const num = Math.floor(Math.max(1, Math.min(val, 5000)));
    setCharLength(num);
  };

  const handleGenerate = () => {
    const text = generateInvisibleText(charLength, "hangul");
    const actualLength = Array.from(text).length;

    setGeneratedText(text);
    setCopied(false);

    toast({
      title: "Text Generated!",
      description: `${actualLength} invisible character${actualLength !== 1 ? "s" : ""} generated and ready to copy.`,
    });
  };

  const handleCopy = async () => {
    if (!generatedText) return;
    const success = await copyToClipboard(generatedText);
    if (success) {
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Invisible text copied to clipboard successfully.",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="bg-[#fdfcff] rounded-2xl border border-[#d5eeea] shadow-[0_4px_16px_rgba(0,0,0,0.04)] p-4 sm:p-6"
      style={{ border: `1.5px solid ${ACCENT}30` }}
    >
      {/* Step 1 */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
          STEP 1: SET CHARACTER LENGTH
        </p>

        <div className="rounded-2xl border border-[#b2e2d8] p-4 sm:p-5 bg-white space-y-4">
          {/* Character Counter */}
          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              size="icon"
              onClick={decrement}
              disabled={charLength <= 1}
              aria-label="Decrease character count"
              className="w-9 h-9 min-w-9 rounded-lg bg-[#00a884] hover:bg-[#009374] disabled:opacity-40 text-white flex-shrink-0 shadow-none"
            >
              <Minus className="h-4 w-4" />
            </Button>

            <Input
              id="length"
              type="number"
              min={1}
              max={5000}
              step={1}
              value={charLength}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "") return;
                handleLengthChange(Number(value));
              }}
              onBlur={() => {
                if (!charLength || charLength < 1) {
                  setCharLength(1);
                }
              }}
              aria-label="Number of invisible characters"
              className="h-8 text-center text-base font-mono text-slate-800 rounded-lg border border-slate-200 bg-white flex-1 shadow-none focus-visible:ring-1 focus-visible:ring-[#00a884] focus-visible:border-[#00a884]"
            />

            <Button
              type="button"
              size="icon"
              onClick={increment}
              disabled={charLength >= 5000}
              aria-label="Increase character count"
              className="w-9 h-9 min-w-9 rounded-lg bg-[#00a884] hover:bg-[#009374] disabled:opacity-40 text-white flex-shrink-0 shadow-none"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-xs text-center text-slate-500">
            Choose 1–5000 invisible characters · Hangul Filler (U+3164)
          </p>

          {/* Step 2 */}
          <div className="pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              STEP 2: GENERATE TEXT
            </p>

            <Button
              type="button"
              onClick={handleGenerate}
              className="w-full h-10 rounded-md bg-[#00a884] hover:bg-[#009374] text-white text-sm sm:text-base shadow-[0_4px_14px_rgba(0,168,132,0.25)] transition-all flex items-center justify-center gap-2"
            >
              <EyeOff className="h-4 w-4" />
              Generate Invisible Text
            </Button>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
          STEP 3: COPY RESULT
        </p>

        {/* Output */}
        <div className="relative rounded-xl border border-[#b2e2d8] bg-white min-h-[125px] shadow-sm overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[119px]">
            {generatedText.length > 0 && (
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none px-4 py-3 pr-28 text-base font-mono leading-relaxed break-all whitespace-pre-wrap select-none overflow-hidden"
              >
                <span className="bg-[#d9f3eb] text-transparent rounded-[2px] box-decoration-clone py-0.5">
                  {generatedText.slice(0, 600)}
                </span>
              </div>
            )}

            <Textarea
              readOnly
              value={generatedText}
              placeholder="Your invisible text will appear here..."
              aria-label="Generated invisible text output"
              className="relative z-10 min-h-[119px] w-full resize-none border-0 bg-transparent shadow-none rounded-none px-4 py-3 pr-28 text-base font-mono leading-relaxed break-all text-transparent caret-slate-700 placeholder:text-slate-400 focus-visible:ring-0 selection:bg-[#00a884]/25"
            />

            {generatedText.length > 0 && (
              <span className="absolute z-20 top-3 right-3 text-xs text-slate-500 border border-slate-200 bg-white/95 rounded-md px-2.5 py-1 tabular-nums">
                {generatedText.length} chars
              </span>
            )}
          </div>

          {generatedText.length > 0 && (
            <div className="h-1.5 w-full bg-slate-100" aria-hidden="true">
              <div
                className="h-full bg-[#00a884] transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(1, (generatedText.length / 5000) * 100)
                  )}%`,
                }}
              />
            </div>
          )}
        </div>

        {/* Copy */}
        <Button
          type="button"
          onClick={handleCopy}
          disabled={!generatedText}
          className={`w-full h-11 rounded-lg text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 mt-4 transition-all ${
            generatedText
              ? "bg-[#00a884] hover:bg-[#009374] shadow-[0_4px_14px_rgba(0,168,132,0.25)]"
              : "bg-[#80d0c0] opacity-70 cursor-not-allowed"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-5 w-5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-5 w-5" />
              Copy to Clipboard
            </>
          )}
        </Button>

        <p className="text-xs sm:text-sm text-center text-slate-500 mt-4">
          Paste it anywhere — WhatsApp, Instagram, Discord, games &amp; more
        </p>
      </div>
    </div>
  );
}

export function InvisibleCharCards() {
  const { toast } = useToast();
  const [copiedChar, setCopiedChar] = useState<string | null>(null);

  const handleCopyChar = async (char: string, code: string) => {
    const success = await copyToClipboard(char);
    if (success) {
      setCopiedChar(code);
      toast({
        title: "Copied!",
        description: `${code} invisible character copied to clipboard.`,
      });
      setTimeout(() => setCopiedChar(null), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {INVISIBLE_CHARS.map((item) => (
        <div
          key={item.code}
          className="rounded-xl border border-border dark:border-[#3b82f647] bg-white p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">
              {item.code}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-white"
              style={{ backgroundColor: item.badgeColor }}
            >
              {item.badge}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground leading-tight">
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
            {item.description}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 rounded-md border border-border dark:border-[#3b82f647] bg-muted/30 px-3 py-2 text-sm text-muted-foreground font-mono text-center select-none">
              [ Copy Space Invisible ]
            </div>
            <Button
              size="sm"
              className="text-white shrink-0 gap-1.5"
              style={{
                backgroundColor: copiedChar === item.code ? "#16a34a" : ACCENT,
              }}
              onClick={() => handleCopyChar(item.char, item.code)}
            >
              {copiedChar === item.code ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BlankSpaceTester() {
  const [testInput, setTestInput] = useState("");

  return (
    <Card className="shadow-md border-1 border-[#bfdbfe] bg-[#fcfeff]">
      <CardContent className="p-6 space-y-4">
        <Textarea
          value={testInput}
          onChange={(e) => setTestInput(e.target.value)}
          placeholder="Paste invisible text here..."
          className="min-h-[120px] font-mono resize-none"
        />

        <div className="text-sm text-muted-foreground">
          Character count:{" "}
          <span className="font-semibold">{testInput.length}</span>
        </div>
      </CardContent>
    </Card>
  );
}
