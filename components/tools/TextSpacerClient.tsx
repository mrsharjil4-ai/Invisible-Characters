'use client';

import { useMemo, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Bookmark, Check, Copy, Eye, Heart, Instagram, MessageCircle, MoreHorizontal, Send, Trash2, X } from "lucide-react";

const ACCENT = "#00a884";
const INSTAGRAM_LIMIT = 2200;
const BLANK_LINE_CHAR = "\u2800";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const lower = "abcdefghijklmnopqrstuvwxyz".split("");

function buildMap(start: number, lowerStart: number): Record<string, string> {
  const map: Record<string, string> = {};
  ALPHABET.forEach((c, i) => (map[c] = String.fromCodePoint(start + i)));
  lower.forEach((c, i) => (map[c] = String.fromCodePoint(lowerStart + i)));
  return map;
}

const BOLD_MAP = buildMap(0x1d400, 0x1d41a);
const ITALIC_MAP: Record<string, string> = (() => {
  const m = buildMap(0x1d434, 0x1d44e);
  m["h"] = "\u210e";
  return m;
})();
const SCRIPT_MAP: Record<string, string> = (() => {
  const m = buildMap(0x1d49c, 0x1d4b6);
  Object.assign(m, {
    B: "\u212c", E: "\u2130", F: "\u2131", H: "\u210b", I: "\u2110",
    L: "\u2112", M: "\u2133", R: "\u211b", e: "\u212f", g: "\u210a", o: "\u2134",
  });
  return m;
})();
const DOUBLE_MAP: Record<string, string> = (() => {
  const m = buildMap(0x1d538, 0x1d552);
  Object.assign(m, {
    C: "\u2102", H: "\u210d", N: "\u2115", P: "\u2119", Q: "\u211a", R: "\u211d", Z: "\u2124",
  });
  return m;
})();
const MONO_MAP = buildMap(0x1d670, 0x1d68a);
const SANS_MAP = buildMap(0x1d5a0, 0x1d5ba);

function applyMap(text: string, map: Record<string, string>): string {
  let out = "";
  for (const ch of text) out += map[ch] ?? ch;
  return out;
}

function applyUnderline(text: string): string {
  let out = "";
  for (const ch of text) out += ch + (ch === "\n" || ch === " " ? "" : "\u0332");
  return out;
}

type StyleKey = "normal" | "bold" | "italic" | "script" | "double" | "mono" | "sans" | "underline";
type SpacingKey = "none" | "single" | "wide" | "extra-wide" | "dots";

const SPACING_OPTIONS: { key: SpacingKey; label: string; char: string }[] = [
  { key: "none", label: "None", char: "" },
  { key: "single", label: "Single", char: " " },
  { key: "wide", label: "Wide", char: "  " },
  { key: "extra-wide", label: "Extra Wide", char: "   " },
  { key: "dots", label: "Dots", char: " . " },
];

const STYLE_OPTIONS: { key: StyleKey; label: string; preview: string }[] = [
  { key: "normal", label: "Normal", preview: "Aa" },
  { key: "bold", label: "Bold", preview: "𝐀𝐚" },
  { key: "italic", label: "Italic", preview: "𝐴𝑎" },
  { key: "script", label: "Script", preview: "𝒜𝒶" },
  { key: "double", label: "Double", preview: "𝔸𝕒" },
  { key: "mono", label: "Mono", preview: "𝙰𝚊" },
  { key: "sans", label: "Sans", preview: "𝖠𝖺" },
  { key: "underline", label: "Underline", preview: "A̲a̲" },
];

function transformLine(line: string, style: StyleKey): string {
  switch (style) {
    case "bold": return applyMap(line, BOLD_MAP);
    case "italic": return applyMap(line, ITALIC_MAP);
    case "script": return applyMap(line, SCRIPT_MAP);
    case "double": return applyMap(line, DOUBLE_MAP);
    case "mono": return applyMap(line, MONO_MAP);
    case "sans": return applyMap(line, SANS_MAP);
    case "underline": return applyUnderline(line);
    default: return line;
  }
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function randomCount(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function TextSpacerTool() {
  const { toast } = useToast();
  const [input, setInput] = useState("aesthetic caption\nclean line break");
  const [copied, setCopied] = useState(false);
  const [style, setStyle] = useState<StyleKey>("normal");
  const [spacing, setSpacing] = useState<SpacingKey>("single");
  const [showPreview, setShowPreview] = useState(false);
  const [engagement] = useState(() => ({
    likes: randomCount(8000, 25000),
    comments: randomCount(500, 3000),
    shares: randomCount(1000, 9000),
    saves: randomCount(2000, 15000),
  }));

  const charCount = input.length;

  const output = useMemo(() => {
    if (!input) return "";
    const lines = input.split(/\r?\n/);
    return lines
      .map((line) => {
        if (line.trim() === "") return BLANK_LINE_CHAR;
        const styled = transformLine(line, style);
        const spacingChar = SPACING_OPTIONS.find((s) => s.key === spacing)?.char || "";
        if (!spacingChar) return styled;
        return Array.from(styled).join(spacingChar);
      })
      .join("\n");
  }, [input, style, spacing]);

  const outputCharCount = output.length;
  const remaining = useMemo(() => INSTAGRAM_LIMIT - outputCharCount, [outputCharCount]);
  const overLimit = remaining < 0;

  const clear = () => {
    setInput("");
    toast({ title: "Cleared", description: "Input and output have been reset." });
  };

  const handleCopy = async () => {
    if (!output) return;
    const success = await copyToClipboard(output);
    if (success) {
      setCopied(true);
      toast({ title: "Copied!", description: "Paste it directly into Instagram, Facebook, or any app." });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <div className="rounded-xl border bg-white p-4 flex flex-wrap gap-x-6 gap-y-3 items-center mb-2" style={{ borderColor: `${ACCENT}20` }}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground shrink-0">Font:</span>
          {STYLE_OPTIONS.map((opt) => {
            const active = style === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setStyle(opt.key)}
                data-testid={`style-${opt.key}`}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#00a884] border-[#00a884] text-white"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#3b82f647] hover:border-[#00a884]/50"
                }`}
              >
                <span>{opt.preview}</span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground shrink-0">Spacing:</span>
          {SPACING_OPTIONS.map((opt) => {
            const active = spacing === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSpacing(opt.key)}
                data-testid={`spacing-${opt.key}`}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#00a884] border-[#00a884] text-white"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#3b82f647] hover:border-[#00a884]/50"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
        <div
          className="flex flex-col rounded-2xl overflow-hidden border shadow-sm"
          style={{ borderColor: `${ACCENT}25` }}
        >
          <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}08` }}>
            <span className="text-sm font-semibold text-foreground">Input Text</span>
          </div>
          <textarea
            id="ts-input"
            data-testid="textarea-ts-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste or type your caption here…"
            className="flex-1 p-5 text-sm resize-none bg-white outline-none min-h-[300px] font-sans leading-relaxed"
          />
          <div className="px-5 py-3 border-t flex items-center justify-between gap-3" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}05` }}>
            <span className="text-xs text-muted-foreground">{charCount} characters</span>
            <div className="flex gap-2">
              <button
                data-testid="button-ts-clear"
                onClick={clear}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border bg-white hover:border-current cursor-pointer"
                style={{ borderColor: `${ACCENT}25` }}
              >
                <Trash2 className="h-3 w-3" /> Clear
              </button>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col rounded-2xl overflow-hidden border shadow-sm"
          style={{ borderColor: `${ACCENT}25` }}
        >
          <div className="px-5 py-3 border-b flex items-center justify-between" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}08` }}>
            <span className="text-sm font-semibold" style={{ color: ACCENT }}>Spaced Text</span>
            {overLimit && <span className="text-xs font-semibold text-red-600">Over Instagram limit</span>}
          </div>
          <textarea
            id="ts-output"
            data-testid="textarea-ts-output"
            readOnly
            value={output}
            placeholder="Your spaced text will appear here as you type…"
            className="flex-1 p-5 text-sm resize-none bg-white outline-none min-h-[300px] font-sans leading-relaxed whitespace-pre-wrap"
          />
          <div className="px-5 py-3 border-t flex items-center justify-between gap-3" style={{ borderColor: `${ACCENT}20`, backgroundColor: `${ACCENT}05` }}>
            <span className="text-xs text-muted-foreground">
              <strong>{outputCharCount}</strong> / {INSTAGRAM_LIMIT} —{" "}
              <span style={{ color: overLimit ? "#dc2626" : ACCENT }}>
                {overLimit ? `over by ${Math.abs(remaining)}` : `${remaining} left`}
              </span>
            </span>
            <div className="flex gap-2">
              <button
                data-testid="button-ts-preview"
                onClick={() => setShowPreview(true)}
                disabled={!output}
                className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{ borderColor: `${ACCENT}40`, color: ACCENT }}
              >
                <Eye className="h-3 w-3" /> Preview
              </button>
              <button
                data-testid="button-ts-copy"
                onClick={handleCopy}
                disabled={!output}
                className="flex items-center gap-1 text-xs text-white px-3 py-1.5 rounded-lg transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
              >
                {copied ? <><Check className="h-3 w-3" /> Copied!</> : <><Copy className="h-3 w-3" /> Copy to Clipboard</>}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl bg-white border border-slate-200 dark:border-[#3b82f647] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPreview(false)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center p-[2px]"
                  style={{ background: "conic-gradient(from 180deg, #f58529, #dd2a7b, #8134af, #515bd4, #f58529)" }}
                >
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <span className="text-[10px] font-semibold" style={{ color: ACCENT }}>T</span>
                  </div>
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-slate-900">textspacer</p>
                  <p className="text-[10px] text-slate-400">insta.text.spacer</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold" style={{ color: "#3b82f6" }}>Follow</span>
                <MoreHorizontal className="h-4 w-4 text-slate-500" />
              </div>
            </div>

            <div
              className="aspect-square w-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #f58529, #dd2a7b, #8134af, #515bd4)" }}
            >
              <Instagram className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            </div>

            <div className="flex items-center justify-between px-4 pt-3 pb-1">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-xs text-slate-700">
                  <Heart className="h-5 w-5 text-slate-800" /> {formatCount(engagement.likes)}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-700">
                  <MessageCircle className="h-5 w-5 text-slate-800" /> {formatCount(engagement.comments)}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-700">
                  <Send className="h-5 w-5 text-slate-800" /> {formatCount(engagement.shares)}
                </span>
              </div>
              <span className="flex items-center gap-1 text-xs text-slate-700">
                <Bookmark className="h-5 w-5 text-slate-800" /> {formatCount(engagement.saves)}
              </span>
            </div>

            <div className="px-4 pb-5 pt-1 max-h-40 overflow-y-auto">
              <p className="text-sm text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
                <span className="font-semibold text-slate-900 mr-1">textspacer</span>
                {output}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
