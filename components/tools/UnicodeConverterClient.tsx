'use client';

import { type ReactNode, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Check, Copy, Trash2 } from "lucide-react";

const ACCENT = "#00a884";

function toMathFont(
  text: string,
  upOff: number,
  loOff: number,
  digOff?: number,
  exceptions?: Record<string, string>
): string {
  return text.replace(/[A-Za-z0-9]/g, (c) => {
    if (exceptions && exceptions[c]) return exceptions[c];
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(upOff + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(loOff + code - 97);
    if (digOff && code >= 48 && code <= 57) return String.fromCodePoint(digOff + code - 48);
    return c;
  });
}

const ITALIC_EXCEPTIONS: Record<string, string> = {
  h: "\u210E",
};

const SCRIPT_EXCEPTIONS: Record<string, string> = {
  B: "\u212C",
  E: "\u2130",
  F: "\u2131",
  H: "\u210B",
  I: "\u2110",
  L: "\u2112",
  M: "\u2133",
  R: "\u211B",
  e: "\u212F",
  g: "\u210A",
  o: "\u2134",
};

const FRAKTUR_EXCEPTIONS: Record<string, string> = {
  C: "\u212D",
  H: "\u210C",
  I: "\u2111",
  R: "\u211C",
  Z: "\u2128",
};

const DOUBLE_STRUCK_EXCEPTIONS: Record<string, string> = {
  C: "\u2102",
  H: "\u210D",
  N: "\u2115",
  P: "\u2119",
  Q: "\u211A",
  R: "\u211D",
  Z: "\u2124",
};

const smallCapsMap: Record<string, string> = {
  a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ꜰ", g: "ɢ", h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ",
  n: "ɴ", o: "ᴏ", p: "ᴘ", q: "q", r: "ʀ", s: "s", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
};

function toSmallCaps(text: string): string {
  return text.split("").map((c) => smallCapsMap[c.toLowerCase()] ?? c).join("");
}

function toCircled(text: string): string {
  return text.replace(/[A-Za-z0-9]/g, (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + code - 97);
    if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + code - 49);
    if (code === 48) return "⓪";
    return c;
  });
}

function toFullwidth(text: string): string {
  return text.replace(/[A-Za-z0-9 ]/g, (c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0xff21 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0xff41 + code - 97);
    if (code >= 48 && code <= 57) return String.fromCodePoint(0xff10 + code - 48);
    if (c === " ") return "\u3000";
    return c;
  });
}

function withCombining(text: string, comb: string): string {
  return text.split("").map((c) => (c === " " ? c : c + comb)).join("");
}

function toStrikethrough(text: string): string {
  return withCombining(text, "\u0336");
}
function toUnderline(text: string): string {
  return withCombining(text, "\u0332");
}
function toAlt(text: string): string {
  return text.split("").map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase())).join("");
}
function toUnicodeEscape(text: string): string {
  return text.split("").map((c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`).join("");
}
function toHtmlEntities(text: string): string {
  return text.split("").map((c) => `&#${c.charCodeAt(0)};`).join("");
}
function toBase64(text: string): string {
  try {
    return btoa(unescape(encodeURIComponent(text)));
  } catch {
    return "";
  }
}

const STYLISH_STYLES = [
  { label: "Bold", fn: (t: string) => toMathFont(t, 0x1d400, 0x1d41a, 0x1d7ce) },
  { label: "Italic", fn: (t: string) => toMathFont(t, 0x1d434, 0x1d44e, undefined, ITALIC_EXCEPTIONS) },
  { label: "Bold Italic", fn: (t: string) => toMathFont(t, 0x1d468, 0x1d482) },
  { label: "Script", fn: (t: string) => toMathFont(t, 0x1d49c, 0x1d4b6, undefined, SCRIPT_EXCEPTIONS) },
  { label: "Fraktur", fn: (t: string) => toMathFont(t, 0x1d504, 0x1d51e, undefined, FRAKTUR_EXCEPTIONS) },
  { label: "Monospace", fn: (t: string) => toMathFont(t, 0x1d670, 0x1d68a, 0x1d7f6) },
  { label: "Double Struck", fn: (t: string) => toMathFont(t, 0x1d538, 0x1d552, 0x1d7d8, DOUBLE_STRUCK_EXCEPTIONS) },
  { label: "Small Caps", fn: toSmallCaps },
];

const FANCY_STYLES = [
  { label: "Circled", fn: toCircled },
  { label: "Fullwidth", fn: toFullwidth },
  { label: "Strikethrough", fn: toStrikethrough },
  { label: "Underline", fn: toUnderline },
];

const CASE_STYLES = [
  { label: "UPPERCASE", fn: (t: string) => t.toUpperCase() },
  { label: "lowercase", fn: (t: string) => t.toLowerCase() },
  { label: "Title Case", fn: (t: string) => t.replace(/\b\w/g, (c) => c.toUpperCase()) },
  { label: "aLtErNaTiNg", fn: toAlt },
  { label: "Inverse Case", fn: (t: string) => t.split("").map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("") },
];

const ENCODE_STYLES = [
  { label: "Unicode Escape", fn: toUnicodeEscape },
  { label: "HTML Entities", fn: toHtmlEntities },
  { label: "Base64", fn: toBase64 },
  { label: "Reverse", fn: (t: string) => t.split("").reverse().join("") },
];

function StyleCard({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    if (!value) return;
    const success = await copyToClipboard(value);
    if (success) {
      setCopied(true);
      toast({ title: "Copied!", description: `${label} style copied to clipboard.` });
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="rounded-xl border p-4 flex flex-col gap-2 bg-white"
      style={{ borderColor: `${ACCENT}25` }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${ACCENT}15`, color: ACCENT }}
        >
          {label}
        </span>
        <Button
          size="sm"
          onClick={handleCopy}
          disabled={!value}
          className="h-7 px-3.5 rounded-full text-xs font-semibold text-white shadow-xs hover:shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
          style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
          data-testid={`copy-style-${label.replace(/\s+/g, "-").toLowerCase()}`}
        >
          {copied ? <><Check className="h-3 w-3 mr-1" />Copied</> : <><Copy className="h-3 w-3 mr-1" />Copy</>}
        </Button>
      </div>
      <p
        className="text-sm break-all min-h-[24px] text-foreground leading-relaxed"
        style={{ fontFamily: "var(--font-outfit), var(--font-noto-math), 'Cambria Math', 'Segoe UI Symbol', 'Apple Symbols', sans-serif" }}
      >
        {value || <span className="text-muted-foreground italic text-xs">Preview will appear here…</span>}
      </p>
    </div>
  );
}

export function UnicodeConverterWorkbench({ heroLeft }: { heroLeft: ReactNode }) {
  const { toast } = useToast();
  const [input, setInput] = useState("Cool Unicode Style");
  const [openGroup, setOpenGroup] = useState<string | null>("Stylish Fonts");
  const stylesRef = useRef<HTMLDivElement>(null);

  const toggleGroup = (group: string) => {
    setOpenGroup((prev) => {
      const next = prev === group ? null : group;
      if (next) {
        setTimeout(() => stylesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
      return next;
    });
  };

  const CATEGORIES = [
    { group: "Stylish Fonts", styles: STYLISH_STYLES },
    { group: "Fancy Styles", styles: FANCY_STYLES },
    { group: "Case Styles", styles: CASE_STYLES },
    { group: "Encode / Transform", styles: ENCODE_STYLES },
  ];

  const activeStyles = CATEGORIES.find((c) => c.group === openGroup)?.styles ?? [];
  const totalStylesCount = STYLISH_STYLES.length + FANCY_STYLES.length + CASE_STYLES.length + ENCODE_STYLES.length;

  const handleCopyAllOpen = async () => {
    const allText = activeStyles.map((s) => `${s.label}:\n${s.fn(input)}`).join("\n\n");
    const success = await copyToClipboard(allText);
    if (success) {
      toast({ title: "Copied!", description: "All visible styles copied to clipboard." });
    }
  };

  return (
    <>
      <div className="py-3 sm:py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
          {heroLeft}

          <div>
            <div
              className="rounded-2xl bg-white shadow-lg overflow-hidden"
              style={{ border: `1.5px solid ${ACCENT}30` }}
            >
              <div className="p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Step 1: Enter Your Text
                </p>
                <div
                  className="rounded-xl border-2 border-solid p-3"
                  style={{ borderColor: `${ACCENT}40` }}
                >
                  <Textarea
                    id="uc-input"
                    data-testid="textarea-uc-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your text here — all font styles update instantly…"
                    className="min-h-[130px] resize-none text-sm focus-visible:ring-0 border-0 bg-transparent p-[6px]"
                  />
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{input.length} characters</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 m-[4px] border-1 border-neutral-200 text-xs hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => setInput("")}
                      data-testid="button-uc-clear"
                    >
                      <Trash2 className="h-3 w-3 mr-1" /> Clear
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-center text-muted-foreground">
                  All {totalStylesCount} font styles update as you type ↓
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-border pt-8" ref={stylesRef}>
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {CATEGORIES.map(({ group }) => {
            const isOpen = openGroup === group;
            return (
              <button
                key={group}
                onClick={() => toggleGroup(group)}
                className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 cursor-pointer"
                style={{ backgroundColor: isOpen ? "#019270" : ACCENT, color: "#fff" }}
              >
                {group}
              </button>
            );
          })}
        </div>

        {openGroup && (
          <div className="rounded-2xl overflow-hidden border shadow-sm" style={{ borderColor: `${ACCENT}25` }}>
            <div className="px-5 py-3 border-b flex items-center justify-between" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}08` }}>
              <span className="text-sm font-semibold" style={{ color: ACCENT }}>{openGroup}</span>
              <button
                onClick={handleCopyAllOpen}
                disabled={!input}
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border bg-white hover:bg-emerald-50 transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
                style={{ borderColor: `${ACCENT}40`, color: ACCENT }}
              >
                <Copy className="h-3 w-3" /> Copy All
              </button>
            </div>
            <div className="p-5 bg-white grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeStyles.map((s) => (
                <StyleCard key={`${openGroup}-${s.label}`} label={s.label} value={input ? s.fn(input) : ""} />
              ))}
            </div>
            <div className="px-5 py-3 border-t text-xs text-muted-foreground" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}05` }}>
              {activeStyles.length} styles shown
            </div>
          </div>
        )}
      </div>
    </>
  );
}
