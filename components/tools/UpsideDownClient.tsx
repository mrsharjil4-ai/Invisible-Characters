'use client';

import { type ReactNode, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { ArrowUp, Check, Copy, Eye, RotateCcw, Trash2 } from "lucide-react";

const ACCENT = "#00a884";

type FlipMode = "upside-down" | "flip-only" | "each-word" | "reverse-only";
type GlyphCategory = "all" | "lowercase" | "uppercase" | "symbols";

interface GlyphEntry {
  normal: string;
  flipped: string;
  category: Exclude<GlyphCategory, "all">;
  codePoint: string;
}

const GLYPH_ENTRIES: GlyphEntry[] = [
  { normal: "a", flipped: "ɐ", category: "lowercase", codePoint: "U+0250" },
  { normal: "b", flipped: "q", category: "lowercase", codePoint: "U+0071" },
  { normal: "c", flipped: "ɔ", category: "lowercase", codePoint: "U+0254" },
  { normal: "d", flipped: "p", category: "lowercase", codePoint: "U+0070" },
  { normal: "e", flipped: "ǝ", category: "lowercase", codePoint: "U+01DD" },
  { normal: "f", flipped: "ɟ", category: "lowercase", codePoint: "U+025F" },
  { normal: "g", flipped: "ƃ", category: "lowercase", codePoint: "U+0183" },
  { normal: "h", flipped: "ɥ", category: "lowercase", codePoint: "U+0265" },
  { normal: "i", flipped: "ᴉ", category: "lowercase", codePoint: "U+1D09" },
  { normal: "j", flipped: "ɾ", category: "lowercase", codePoint: "U+027E" },
  { normal: "k", flipped: "ʞ", category: "lowercase", codePoint: "U+029E" },
  { normal: "l", flipped: "l", category: "lowercase", codePoint: "U+006C" },
  { normal: "m", flipped: "ɯ", category: "lowercase", codePoint: "U+026F" },
  { normal: "n", flipped: "u", category: "lowercase", codePoint: "U+0075" },
  { normal: "o", flipped: "o", category: "lowercase", codePoint: "U+006F" },
  { normal: "p", flipped: "d", category: "lowercase", codePoint: "U+0064" },
  { normal: "q", flipped: "b", category: "lowercase", codePoint: "U+0062" },
  { normal: "r", flipped: "ɹ", category: "lowercase", codePoint: "U+0279" },
  { normal: "s", flipped: "s", category: "lowercase", codePoint: "U+0073" },
  { normal: "t", flipped: "ʇ", category: "lowercase", codePoint: "U+0287" },
  { normal: "u", flipped: "n", category: "lowercase", codePoint: "U+006E" },
  { normal: "v", flipped: "ʌ", category: "lowercase", codePoint: "U+028C" },
  { normal: "w", flipped: "ʍ", category: "lowercase", codePoint: "U+028D" },
  { normal: "x", flipped: "x", category: "lowercase", codePoint: "U+0078" },
  { normal: "y", flipped: "ʎ", category: "lowercase", codePoint: "U+028E" },
  { normal: "z", flipped: "z", category: "lowercase", codePoint: "U+007A" },
  { normal: "A", flipped: "∀", category: "uppercase", codePoint: "U+2200" },
  { normal: "B", flipped: "ᗺ", category: "uppercase", codePoint: "U+15FA" },
  { normal: "C", flipped: "Ɔ", category: "uppercase", codePoint: "U+0186" },
  { normal: "D", flipped: "ᗡ", category: "uppercase", codePoint: "U+15E1" },
  { normal: "E", flipped: "Ǝ", category: "uppercase", codePoint: "U+018E" },
  { normal: "F", flipped: "Ⅎ", category: "uppercase", codePoint: "U+2132" },
  { normal: "G", flipped: "⅁", category: "uppercase", codePoint: "U+2141" },
  { normal: "H", flipped: "H", category: "uppercase", codePoint: "U+0048" },
  { normal: "I", flipped: "I", category: "uppercase", codePoint: "U+0049" },
  { normal: "J", flipped: "ſ", category: "uppercase", codePoint: "U+017F" },
  { normal: "K", flipped: "Ʞ", category: "uppercase", codePoint: "U+A7B0" },
  { normal: "L", flipped: "⅂", category: "uppercase", codePoint: "U+2142" },
  { normal: "M", flipped: "W", category: "uppercase", codePoint: "U+0057" },
  { normal: "N", flipped: "N", category: "uppercase", codePoint: "U+004E" },
  { normal: "O", flipped: "O", category: "uppercase", codePoint: "U+004F" },
  { normal: "P", flipped: "Ԁ", category: "uppercase", codePoint: "U+0500" },
  { normal: "Q", flipped: "Ό", category: "uppercase", codePoint: "U+038C" },
  { normal: "R", flipped: "ᴚ", category: "uppercase", codePoint: "U+1D1A" },
  { normal: "S", flipped: "S", category: "uppercase", codePoint: "U+0053" },
  { normal: "T", flipped: "⊥", category: "uppercase", codePoint: "U+22A5" },
  { normal: "U", flipped: "∩", category: "uppercase", codePoint: "U+2229" },
  { normal: "V", flipped: "Λ", category: "uppercase", codePoint: "U+039B" },
  { normal: "W", flipped: "M", category: "uppercase", codePoint: "U+004D" },
  { normal: "X", flipped: "X", category: "uppercase", codePoint: "U+0058" },
  { normal: "Y", flipped: "⅄", category: "uppercase", codePoint: "U+2144" },
  { normal: "Z", flipped: "Z", category: "uppercase", codePoint: "U+005A" },
  { normal: "0", flipped: "0", category: "symbols", codePoint: "U+0030" },
  { normal: "1", flipped: "Ɩ", category: "symbols", codePoint: "U+0196" },
  { normal: "2", flipped: "ᄅ", category: "symbols", codePoint: "U+3139" },
  { normal: "3", flipped: "Ɛ", category: "symbols", codePoint: "U+0190" },
  { normal: "4", flipped: "ᔭ", category: "symbols", codePoint: "U+152D" },
  { normal: "5", flipped: "Ƽ", category: "symbols", codePoint: "U+01BC" },
  { normal: "6", flipped: "9", category: "symbols", codePoint: "U+0039" },
  { normal: "7", flipped: "ㄥ", category: "symbols", codePoint: "U+3125" },
  { normal: "8", flipped: "8", category: "symbols", codePoint: "U+0038" },
  { normal: "9", flipped: "6", category: "symbols", codePoint: "U+0036" },
  { normal: "?", flipped: "¿", category: "symbols", codePoint: "U+00BF" },
  { normal: "!", flipped: "¡", category: "symbols", codePoint: "U+00A1" },
  { normal: ".", flipped: "˙", category: "symbols", codePoint: "U+02D9" },
  { normal: ",", flipped: "'", category: "symbols", codePoint: "U+0027" },
  { normal: "'", flipped: ",", category: "symbols", codePoint: "U+002C" },
  { normal: '"', flipped: "„", category: "symbols", codePoint: "U+201E" },
  { normal: "&", flipped: "⅋", category: "symbols", codePoint: "U+214B" },
  { normal: "_", flipped: "‾", category: "symbols", codePoint: "U+203E" },
  { normal: "(", flipped: ")", category: "symbols", codePoint: "U+0029" },
  { normal: ")", flipped: "(", category: "symbols", codePoint: "U+0028" },
  { normal: "[", flipped: "]", category: "symbols", codePoint: "U+005D" },
  { normal: "]", flipped: "[", category: "symbols", codePoint: "U+005B" },
  { normal: "{", flipped: "}", category: "symbols", codePoint: "U+007D" },
  { normal: "}", flipped: "{", category: "symbols", codePoint: "U+007B" },
  { normal: "<", flipped: ">", category: "symbols", codePoint: "U+003E" },
  { normal: ">", flipped: "<", category: "symbols", codePoint: "U+003C" },
];

const FLIP_LOOKUP: Record<string, string> = Object.fromEntries(
  GLYPH_ENTRIES.map((entry) => [entry.normal, entry.flipped])
);

const EXTRA_REVERSE_PAIRS: Record<string, string> = {
  "¿": "?", "¡": "!", "„": '"', "`": ",", "‾": "_",
  "∴": "∵", "∵": "∴", "⁀": "‿", "‿": "⁀", "⁅": "⁆", "⁆": "⁅",
};

function mapFlippedChar(char: string): string {
  return FLIP_LOOKUP[char] ?? EXTRA_REVERSE_PAIRS[char] ?? char;
}

function transformUpsideDown(text: string, mode: FlipMode): string {
  if (!text) return "";
  if (mode === "reverse-only") return Array.from(text).reverse().join("");
  if (mode === "flip-only") return Array.from(text).map(mapFlippedChar).join("");
  if (mode === "each-word") {
    return text
      .split(/(\s+)/)
      .map((segment) => {
        if (/^\s+$/.test(segment)) return segment;
        return Array.from(segment).map(mapFlippedChar).reverse().join("");
      })
      .join("");
  }
  return text
    .split("\n")
    .reverse()
    .map((line) => Array.from(line).map(mapFlippedChar).reverse().join(""))
    .join("\n");
}

const SAMPLE_PROMPTS = ["Hello World!", "Plot Twist", "Turn Phone 180°", "Level 99"];

const MODE_OPTIONS: { id: FlipMode; label: string; fullTitle: string; hint: string }[] = [
  { id: "upside-down", label: "180° Flip", fullTitle: "180° Upside Down", hint: "Inverts glyphs and reverses reading order so turning the screen makes sense." },
  { id: "flip-only", label: "Letters Only", fullTitle: "Flip Letters Only", hint: "Rotates letters vertically while preserving normal left-to-right word order." },
  { id: "each-word", label: "Each Word", fullTitle: "Flip Each Word", hint: "Turns every individual word 180° without changing sentence word sequence." },
  { id: "reverse-only", label: "Backwards", fullTitle: "Backwards Only", hint: "Reverses character sequence from end to start without swapping glyphs." },
];

export function UpsideDownWorkspace({
  heroLeft,
  howItWorksSection,
  previewImageSection,
  useCasesSection,
}: {
  heroLeft: ReactNode;
  howItWorksSection: ReactNode;
  previewImageSection: ReactNode;
  useCasesSection: ReactNode;
}) {
  const { toast } = useToast();
  const [input, setInput] = useState("Turn your screen 180°!");
  const [mode, setMode] = useState<FlipMode>("upside-down");
  const converterRef = useRef<HTMLDivElement>(null);
  const [previewRotated, setPreviewRotated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [glyphFilter, setGlyphFilter] = useState<GlyphCategory>("all");

  const output = useMemo(() => transformUpsideDown(input, mode), [input, mode]);

  const stats = useMemo(() => {
    const chars = Array.from(input);
    const words = input.trim() === "" ? 0 : input.trim().split(/\s+/).length;
    const mappedCount = chars.filter((ch) => mapFlippedChar(ch) !== ch).length;
    return { charCount: chars.length, wordCount: words, mappedCount };
  }, [input]);

  const filteredGlyphs = useMemo(() => {
    if (glyphFilter === "all") return GLYPH_ENTRIES;
    return GLYPH_ENTRIES.filter((item) => item.category === glyphFilter);
  }, [glyphFilter]);

  const activeModeInfo = MODE_OPTIONS.find((item) => item.id === mode) ?? MODE_OPTIONS[0];

  const handleCopyOutput = async () => {
    if (!output) return;
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      toast({
        title: "Copied upside-down text",
        description: "Paste directly into Instagram, Discord, X, or WhatsApp.",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopySingleGlyph = async (entry: GlyphEntry) => {
    const ok = await copyToClipboard(entry.flipped);
    if (ok) {
      toast({
        title: `Copied "${entry.flipped}"`,
        description: `Flipped form of "${entry.normal}" (${entry.codePoint}) copied.`,
      });
    }
  };

  const handleReset = () => {
    setInput("");
    setPreviewRotated(false);
  };

  const handleApplyModeFromCard = (targetMode: FlipMode, title: string) => {
    setMode(targetMode);
    converterRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast({
      title: `Switched to ${title}`,
      description: "The generator at the top has been updated with this mode.",
    });
  };

  return (
    <>
      <section className="pt-3 sm:pt-6 md:pt-10 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {heroLeft}

          <div ref={converterRef} className="lg:col-span-7">
            <div className="max-w-[640px] w-full mx-auto lg:mr-0 lg:ml-auto rounded-2xl bg-white dark:bg-slate-900 border border-[#00a884]/25 dark:border-[#3b82f647] shadow-xl shadow-slate-200/60 dark:shadow-black/40 overflow-hidden">
              <div className="px-5 py-2.5 bg-slate-50/80 dark:bg-slate-800/70 border-b border-slate-100 dark:border-[#3b82f647] flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="udt-input" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Original Text
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {SAMPLE_PROMPTS.map((sample) => {
                    const isCurrent = input === sample;
                    return (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setInput(sample)}
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isCurrent
                            ? "bg-[#00a884]/15 text-[#047857] font-semibold"
                            : "bg-white border border-slate-200/80 text-slate-600 hover:border-[#00a884]/40 hover:text-[#047857]"
                        }`}
                      >
                        {sample}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-3.5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/40 focus-within:bg-white focus-within:border-[#00a884] focus-within:ring-2 focus-within:ring-[#00a884]/15 transition-all duration-200">
                  <Textarea
                    id="udt-input"
                    data-testid="textarea-udt-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type or paste any phrase, username, or multi-line quote..."
                    className="min-h-[76px] resize-y text-[15px] border-0 bg-transparent px-3.5 pt-2.5 pb-1 focus-visible:ring-0"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-1.5 border-t border-slate-100 text-xs text-slate-500 tabular-nums">
                    <div className="flex items-center gap-2.5">
                      <span>Characters: <strong className="text-slate-800">{stats.charCount}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Words: <strong className="text-slate-800">{stats.wordCount}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Flipped: <strong className="text-slate-800">{stats.mappedCount}</strong></span>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={!input}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-red-600 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Flip Mode</span>
                    <span className="text-xs text-slate-500 hidden sm:inline">{activeModeInfo.fullTitle}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-transparent dark:border-[#3b82f647]">
                    {MODE_OPTIONS.map((option) => {
                      const active = mode === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setMode(option.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? "bg-white dark:bg-[#00a884] text-slate-900 dark:text-white shadow-xs"
                              : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-500 leading-snug">{activeModeInfo.hint}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="udt-output" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Upside Down Output
                    </label>
                    <button
                      type="button"
                      onClick={() => setPreviewRotated((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        previewRotated
                          ? "bg-[#00a884]/10 border-[#00a884]/40 text-[#047857]"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                      }`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{previewRotated ? "180° Test Active" : "Preview 180°"}</span>
                    </button>
                  </div>

                  <div className="rounded-xl border border-[#00a884]/25 bg-emerald-50/25 px-3.5 py-2 transition-colors duration-200">
                    <div className={`transition-transform duration-300 ease-out ${previewRotated ? "rotate-180" : ""}`}>
                      <Textarea
                        id="udt-output"
                        data-testid="textarea-udt-output"
                        readOnly
                        value={output}
                        placeholder="Flipped text appears automatically..."
                        className="min-h-[72px] resize-none border-0 bg-transparent p-0.5 text-[15px] font-medium text-slate-900 focus-visible:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-0.5">
                  <Button
                    type="button"
                    data-testid="button-udt-copy"
                    onClick={handleCopyOutput}
                    disabled={!output}
                    className="flex-1 h-10 px-5 rounded-full text-sm text-white font-semibold shadow-md shadow-[#00a884]/20 hover:brightness-105 active:scale-[0.99] transition-all duration-200 cursor-pointer"
                    style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
                  >
                    {copied ? (
                      <><Check className="mr-2 h-4 w-4" /> Copied to Clipboard</>
                    ) : (
                      <><Copy className="mr-2 h-4 w-4" /> Copy Upside Down Text</>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setInput("Turn your screen 180°!");
                      setPreviewRotated(false);
                    }}
                    className="h-10 px-4 rounded-full text-sm border-slate-200 text-slate-700 hover:bg-slate-50 transition-all duration-200 cursor-pointer"
                  >
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Reset Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {howItWorksSection}
      {previewImageSection}

      <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
        <div className="space-y-2">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Four Ways to Flip Text — Side-by-Side Comparison
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Different creative use cases call for different reading patterns. Compare how the phrase{" "}
            <strong className="text-slate-900">&quot;Stay Curious!&quot;</strong> transforms across every mode:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MODE_OPTIONS.map((item) => {
            const isCurrentMode = mode === item.id;
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900">{item.fullTitle}</h3>
                  {isCurrentMode ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] whitespace-nowrap shrink-0">
                      <Check className="h-3.5 w-3.5" />
                      <span>Active in Tool</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyModeFromCard(item.id, item.fullTitle)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Try in Tool</span>
                      <ArrowUp className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-slate-600">{item.hint}</p>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 space-y-1 text-sm">
                  <p className="text-xs text-slate-500">
                    Input: <span className="text-slate-700 font-medium">Stay Curious!</span>
                  </p>
                  <p className="font-semibold text-slate-900">{transformUpsideDown("Stay Curious!", item.id)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {useCasesSection}

      <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">Upside Down Character Map</h2>
            <p className="text-sm text-slate-600">
              Click any character tile below to copy its rotated Unicode glyph on its own.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-transparent dark:border-[#3b82f647] self-start sm:self-auto">
            {([
              { id: "all", label: "All" },
              { id: "lowercase", label: "a–z" },
              { id: "uppercase", label: "A–Z" },
              { id: "symbols", label: "0–9 & Marks" },
            ] as { id: GlyphCategory; label: string }[]).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGlyphFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  glyphFilter === tab.id
                    ? "bg-white dark:bg-[#00a884] text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
          {filteredGlyphs.map((entry) => (
            <button
              key={`${entry.category}-${entry.normal}`}
              type="button"
              onClick={() => handleCopySingleGlyph(entry)}
              title={`Copy ${entry.flipped} (${entry.codePoint})`}
              className="group rounded-xl border border-slate-200 bg-white p-2.5 text-center hover:border-[#00a884] hover:bg-[#00a884]/5 transition-colors cursor-pointer"
            >
              <div className="text-xs text-slate-400 font-mono">{entry.normal}</div>
              <div className="text-lg font-semibold text-slate-900 group-hover:text-[#047857] my-0.5">{entry.flipped}</div>
              <div className="text-[10px] text-slate-400 font-mono tabular-nums">{entry.codePoint}</div>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
