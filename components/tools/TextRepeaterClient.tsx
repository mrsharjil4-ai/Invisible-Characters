'use client';

import { type ReactNode, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { ArrowUp, Check, Copy, Download, Hash, RotateCcw, Trash2 } from "lucide-react";

const ACCENT = "#00a884";
const MAX_REPEATS = 100000;
const PREVIEW_CHAR_LIMIT = 30000;

type SeparatorMode = "newline" | "space" | "comma" | "none" | "custom";

interface SeparatorOption {
  id: SeparatorMode;
  label: string;
  title: string;
  hint: string;
  value: string;
}

const SEPARATOR_OPTIONS: SeparatorOption[] = [
  { id: "newline", label: "New Line", title: "Line-by-Line Stack", hint: "Places each repeated copy on its own clean line.", value: "\n" },
  { id: "space", label: "Space", title: "Continuous Word Flow", hint: "Joins repetitions with a single space for long 100k-word blocks.", value: " " },
  { id: "comma", label: "Comma", title: "Comma-Separated List", hint: "Formats repeated entries as clean CSV or tag-ready items.", value: ", " },
  { id: "none", label: "No Space", title: "Joined Seamless String", hint: "Connects every repetition back-to-back with zero gaps.", value: "" },
  { id: "custom", label: "Custom", title: "Custom Delimiter", hint: "Insert any symbol, pipe, emoji, or divider between copies.", value: " | " },
];

const QUICK_COUNTS = [10, 100, 1000, 10000, 100000];
const SAMPLE_PHRASES = ["Hello World!", "Sorry! 🙏", "Happy Birthday 🎂", "QA Test Line"];

function buildRepeatedText(source: string, count: number, separator: string, addNumbering: boolean): string {
  if (!source || count <= 0) return "";
  const safeCount = Math.min(Math.max(1, Math.floor(count)), MAX_REPEATS);

  if (!addNumbering) {
    if (safeCount === 1) return source;
    const chunk = source + separator;
    const joined = chunk.repeat(safeCount);
    return separator.length > 0 ? joined.slice(0, joined.length - separator.length) : joined;
  }

  const lines = new Array<string>(safeCount);
  for (let i = 0; i < safeCount; i++) {
    lines[i] = `${i + 1}. ${source}`;
  }
  return lines.join(separator);
}

export function TextRepeaterWorkspace({
  heroLeft,
  howItWorksSection,
}: {
  heroLeft: ReactNode;
  howItWorksSection: ReactNode;
}) {
  const { toast } = useToast();
  const workbenchRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("Hello World!");
  const [repeatCountInput, setRepeatCountInput] = useState("25");
  const [separatorMode, setSeparatorMode] = useState<SeparatorMode>("newline");
  const [customSeparator, setCustomSeparator] = useState(" | ");
  const [addNumbering, setAddNumbering] = useState(false);
  const [copied, setCopied] = useState(false);

  const parsedCount = useMemo(() => {
    const num = Number.parseInt(repeatCountInput, 10);
    if (!Number.isFinite(num) || num < 1) return 1;
    return Math.min(num, MAX_REPEATS);
  }, [repeatCountInput]);

  const activeSeparatorObj =
    SEPARATOR_OPTIONS.find((item) => item.id === separatorMode) ?? SEPARATOR_OPTIONS[0];

  const resolvedSeparator = separatorMode === "custom" ? customSeparator : activeSeparatorObj.value;

  const fullOutput = useMemo(
    () => buildRepeatedText(input, parsedCount, resolvedSeparator, addNumbering),
    [input, parsedCount, resolvedSeparator, addNumbering]
  );

  const isPreviewTruncated = fullOutput.length > PREVIEW_CHAR_LIMIT;
  const previewOutput = isPreviewTruncated ? fullOutput.slice(0, PREVIEW_CHAR_LIMIT) : fullOutput;

  const stats = useMemo(() => {
    if (!fullOutput) {
      return { chars: 0, words: 0, lines: 0 };
    }
    const baseWords = input.trim() === "" ? 0 : input.trim().split(/\s+/).length;
    const wordsPerRepeat = baseWords + (addNumbering ? 1 : 0);

    let estimatedWords = 0;
    if (resolvedSeparator.includes("\n") || resolvedSeparator.includes(" ") || resolvedSeparator.includes("\t")) {
      estimatedWords = wordsPerRepeat * parsedCount;
    } else {
      estimatedWords = baseWords > 0 ? (addNumbering ? parsedCount : 1) : 0;
    }

    const lines = separatorMode === "newline" ? parsedCount : (fullOutput.match(/\n/g)?.length ?? 0) + 1;

    return { chars: fullOutput.length, words: estimatedWords, lines };
  }, [fullOutput, input, parsedCount, resolvedSeparator, addNumbering, separatorMode]);

  const handleCountChange = (raw: string) => {
    if (raw === "") {
      setRepeatCountInput("");
      return;
    }
    const cleaned = raw.replace(/[^0-9]/g, "");
    if (!cleaned) {
      setRepeatCountInput("");
      return;
    }
    const num = Number.parseInt(cleaned, 10);
    setRepeatCountInput(String(Math.min(num, MAX_REPEATS)));
  };

  const handleCopyAll = async () => {
    if (!fullOutput) return;
    const ok = await copyToClipboard(fullOutput);
    if (ok) {
      setCopied(true);
      toast({
        title: `Copied ${parsedCount.toLocaleString()} repetitions`,
        description: `${fullOutput.length.toLocaleString()} characters copied to your clipboard.`,
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadTxt = () => {
    if (!fullOutput) return;
    const blob = new Blob([fullOutput], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `repeated-text-${parsedCount}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded .TXT file",
      description: `Saved repeated-text-${parsedCount}.txt (${stats.words.toLocaleString()} words).`,
    });
  };

  const handleClear = () => setInput("");

  const handleResetDemo = () => {
    setInput("Hello World!");
    setRepeatCountInput("25");
    setSeparatorMode("newline");
    setAddNumbering(false);
  };

  const applyModePreset = (targetSep: SeparatorMode, numbering: boolean, presetCount: number, label: string) => {
    setSeparatorMode(targetSep);
    setAddNumbering(numbering);
    setRepeatCountInput(String(presetCount));
    if (!input.trim()) setInput("Hello World!");
    workbenchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast({
      title: `Applied ${label}`,
      description: `Generator updated to ${presetCount.toLocaleString()}x with ${label}.`,
    });
  };

  return (
    <>
      <section className="pt-3 sm:pt-6 md:pt-10 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {heroLeft}

          <div ref={workbenchRef} className="lg:col-span-7">
            <div className="max-w-[640px] w-full mx-auto lg:mr-0 lg:ml-auto rounded-2xl bg-white dark:bg-slate-900 border border-[#00a884]/25 dark:border-[#3b82f647] shadow-xl shadow-slate-200/60 dark:shadow-black/40 overflow-hidden">
              <div className="px-5 py-2.5 bg-slate-50/80 dark:bg-slate-800/70 border-b border-slate-100 dark:border-[#3b82f647] flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="tr-input" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Text to Repeat
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {SAMPLE_PHRASES.map((sample) => {
                    const active = input === sample;
                    return (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setInput(sample)}
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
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
                    id="tr-input"
                    data-testid="textarea-tr-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type or paste the word, sentence, or emoji you want to duplicate..."
                    className="min-h-[68px] resize-y text-[15px] border-0 bg-transparent px-3.5 pt-2.5 pb-1 focus-visible:ring-0"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-1.5 border-t border-slate-100 text-xs text-slate-500 tabular-nums">
                    <span>
                      Base length: <strong className="text-slate-800">{Array.from(input).length} chars</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={!input}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-red-600 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-5 space-y-1">
                    <label htmlFor="tr-count" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Repetitions (1 – 100,000)
                    </label>
                    <Input
                      id="tr-count"
                      data-testid="input-tr-count"
                      type="number"
                      min={1}
                      max={MAX_REPEATS}
                      value={repeatCountInput}
                      onChange={(e) => handleCountChange(e.target.value)}
                      className="h-10 rounded-xl border-slate-200 font-semibold tabular-nums focus-visible:border-[#00a884] focus-visible:ring-[#00a884]/20"
                    />
                  </div>

                  <div className="sm:col-span-7 space-y-1">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Quick Counts
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_COUNTS.map((preset) => {
                        const isCurrent = parsedCount === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setRepeatCountInput(String(preset))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isCurrent
                                ? "bg-[#00a884] text-white border-[#00a884]"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#00a884]/50 hover:text-[#047857]"
                            }`}
                          >
                            {preset === 100000 ? "100k" : preset >= 1000 ? `${preset / 1000}k` : preset}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Separator Style
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddNumbering((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        addNumbering
                          ? "bg-[#00a884]/10 border-[#00a884]/40 text-[#047857]"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Hash className="h-3.5 w-3.5" />
                      <span>{addNumbering ? "Numbering: ON" : "Numbering: OFF"}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-transparent dark:border-[#3b82f647]">
                    {SEPARATOR_OPTIONS.map((opt) => {
                      const active = separatorMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSeparatorMode(opt.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? "bg-white dark:bg-[#00a884] text-slate-900 dark:text-white shadow-xs"
                              : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {separatorMode === "custom" && (
                    <div className="pt-0.5">
                      <Input
                        type="text"
                        value={customSeparator}
                        onChange={(e) => setCustomSeparator(e.target.value)}
                        placeholder="Enter custom separator (e.g. | , -> , emoji)"
                        className="h-9 rounded-lg border-slate-200 text-sm focus-visible:border-[#00a884]"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <label htmlFor="tr-output" className="font-semibold uppercase tracking-wider text-slate-500">
                      Repeated Output
                    </label>
                    <div className="flex items-center gap-2.5">
                      <span>Words: <strong className="text-slate-800">{stats.words.toLocaleString()}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Chars: <strong className="text-slate-800">{stats.chars.toLocaleString()}</strong></span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#00a884]/25 bg-emerald-50/25 px-3.5 py-2">
                    <Textarea
                      id="tr-output"
                      data-testid="textarea-tr-output"
                      readOnly
                      value={previewOutput}
                      placeholder="Repeated output updates live as you type..."
                      className="min-h-[86px] resize-none border-0 bg-transparent p-0.5 text-sm font-medium text-slate-900 focus-visible:ring-0"
                    />
                  </div>

                  {isPreviewTruncated && (
                    <p className="text-xs text-slate-600 bg-slate-100 rounded-lg px-3 py-1.5 tabular-nums">
                      Showing first {PREVIEW_CHAR_LIMIT.toLocaleString()} characters for smooth scrolling — Copy and Download deliver all{" "}
                      <strong>{parsedCount.toLocaleString()}</strong> repetitions ({stats.chars.toLocaleString()} chars).
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-0.5">
                  <Button
                    type="button"
                    data-testid="button-tr-copy"
                    onClick={handleCopyAll}
                    disabled={!fullOutput}
                    className="flex-1 h-10 px-5 rounded-full text-sm text-white font-semibold shadow-md shadow-[#00a884]/20 hover:brightness-105 active:scale-[0.99] transition-all duration-200 cursor-pointer"
                    style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
                  >
                    {copied ? (
                      <><Check className="mr-2 h-4 w-4" /> Copied ({parsedCount.toLocaleString()}×)</>
                    ) : (
                      <><Copy className="mr-2 h-4 w-4" /> Copy All Text</>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleDownloadTxt}
                    disabled={!fullOutput}
                    className="h-10 px-4 rounded-full text-sm border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="mr-1.5 h-4 w-4" /> Download .TXT
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleResetDemo}
                    className="h-10 px-4 rounded-full text-sm border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Reset
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {howItWorksSection}

      <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
        <div className="space-y-2">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Four Ways to Format Repeated Text
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Choose the separator and numbering layout that fits your task. Click any preset below to load it directly into the generator:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Vertical Stack (New Line)", sep: "newline" as SeparatorMode, num: false, count: 50, desc: "Places every copy on a fresh row—ideal for playful chat emphasis, countdowns, and stacked lists.", preview: "Hello World!\nHello World!\nHello World!" },
            { title: "100K Word Block (Space)", sep: "space" as SeparatorMode, num: false, count: 100000, desc: "Joins words horizontally with single spaces so you can build massive 10k–100k word blocks cleanly.", preview: "Hello Hello Hello Hello Hello..." },
            { title: "Numbered Sequence (1. 2. 3.)", sep: "newline" as SeparatorMode, num: true, count: 100, desc: "Automatically numbers each duplicated row from 1 up to 100,000 for checklists or QA datasets.", preview: "1. QA Test Line\n2. QA Test Line\n3. QA Test Line" },
            { title: "CSV / Comma-Separated Tags", sep: "comma" as SeparatorMode, num: false, count: 25, desc: "Outputs clean comma-delimited entries ready for spreadsheets, scripts, or mock form inputs.", preview: "Item, Item, Item, Item" },
          ].map((card) => (
            <div key={card.title} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900">{card.title}</h3>
                <button
                  type="button"
                  onClick={() => applyModePreset(card.sep, card.num, card.count, card.title)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Load preset</span>
                  <ArrowUp className="h-3 w-3" />
                </button>
              </div>
              <p className="text-sm text-slate-600">{card.desc}</p>
              <pre className="rounded-lg bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs font-mono text-slate-800 whitespace-pre-wrap">
                {card.preview}
              </pre>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
