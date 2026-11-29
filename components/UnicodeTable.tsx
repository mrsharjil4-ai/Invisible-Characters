'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Search, Copy, Check, ArrowUpRight, X } from "lucide-react";

interface UnicodeEntry {
  u: string;
  d: string;
  h: string;
  e: string;
  url?: string;
}

type FilterCategory = "all" | "popular" | "spaces" | "zero-width";

const POPULAR_CODES = new Set([
  "U+0020",
  "U+00A0",
  "U+200B",
  "U+200C",
  "U+200D",
  "U+2800",
  "U+3164",
  "U+FEFF",
  "U+FFA0",
]);

const SPACE_CODES = new Set([
  "U+0020",
  "U+00A0",
  "U+2000",
  "U+2001",
  "U+2002",
  "U+2003",
  "U+2004",
  "U+2005",
  "U+2006",
  "U+2007",
  "U+2008",
  "U+2009",
  "U+200A",
  "U+202F",
  "U+205F",
  "U+3000",
  "U+E0020",
]);

const unicodeData: UnicodeEntry[] = [
  { u: "U+0020", d: "Space", h: "&#32;", e: "[ ]", url: "/space" },
  { u: "U+00A0", d: "No-Break Space", h: "&nbsp;", e: "[ ]", url: "/no-break-space" },
  { u: "U+2000", d: "En Quad", h: "&#8192;", e: "[ ]", url: "/en-quad" },
  { u: "U+2001", d: "Em Quad", h: "&#8193;", e: "[ ]", url: "/em-quad" },
  { u: "U+2002", d: "En Space", h: "&#8194;", e: "[ ]", url: "/en-space" },
  { u: "U+2003", d: "Em Space", h: "&emsp;", e: "[ ]", url: "/em-space" },
  { u: "U+2004", d: "Three-Per-Em Space", h: "&#8196;", e: "[ ]" },
  { u: "U+2005", d: "Four-Per-Em Space", h: "&#8197;", e: "[ ]" },
  { u: "U+2006", d: "Six-Per-Em Space", h: "&#8198;", e: "[ ]" },
  { u: "U+2007", d: "Figure Space", h: "&#8199;", e: "[ ]" },
  { u: "U+2008", d: "Punctuation Space", h: "&#8200;", e: "[ ]" },
  { u: "U+2009", d: "Thin Space", h: "&#8201;", e: "[ ]" },
  { u: "U+200A", d: "Hair Space", h: "&#8202;", e: "[ ]" },
  { u: "U+2028", d: "Line Separator", h: "&#8232;", e: "[ ]" },
  { u: "U+205F", d: "Medium Mathematical Space", h: "&#8287;", e: "[ ]" },
  { u: "U+3000", d: "Ideographic Space", h: "&#12288;", e: "[　]" },
  { u: "U+25A0", d: "Black Square", h: "&#9632;", e: "[■]" },
  { u: "U+0009", d: "Horizontal Tab", h: "&#9;", e: "[ ]" },
  { u: "U+000A", d: "Line Feed", h: "&#10;", e: "[ ]" },
  { u: "U+000C", d: "Form Feed", h: "&#12;", e: "[ ]" },
  { u: "U+001C", d: "File Separator", h: "&#28;", e: "[ ]" },
  { u: "U+200B", d: "Zero-Width Space", h: "&#8203;", e: "[​]" },
  { u: "U+200C", d: "Zero-Width Non-Joiner", h: "&#8204;", e: "[‌]" },
  { u: "U+2060", d: "Word Joiner", h: "&#8288;", e: "[⁠]" },
  { u: "U+2061", d: "Word Separator", h: "&#8289;", e: "[⁡]" },
  { u: "U+2062", d: "Paragraph Separator", h: "&#8290;", e: "[⁢]" },
  { u: "U+00AD", d: "Soft Hyphen", h: "&#173;", e: "[­]" },
  { u: "U+034F", d: "Combining Grapheme Joiner", h: "&#847;", e: "[­]" },
  { u: "U+061C", d: "Arabic Letter Mark", h: "&#1564;", e: "[؜؜؜]" },
  { u: "U+115F", d: "Hangul Choseong Filler", h: "&#4447;", e: "[ᅟ ]" },
  { u: "U+1160", d: "Hangul Jungseong Filler", h: "&#4448;", e: "[ᅠ ]" },
  { u: "U+17B4", d: "Khmer Vowel Inherent Aq", h: "&#6068;", e: "[឴ ]" },
  { u: "U+17B5", d: "Khmer Vowel Inherent Aa", h: "&#6069;", e: "[឵ ]" },
  { u: "U+180B", d: "FVS1", h: "&#6155;", e: "[᠋ ]" },
  { u: "U+180C", d: "FVS2", h: "&#6156;", e: "[᠌ ]" },
  { u: "U+180D", d: "FVS3", h: "&#6157;", e: "[᠍ ]" },
  { u: "U+180E", d: "MVS", h: "&#6158;", e: "[᠎ ]" },
  { u: "U+200D", d: "Zero Width Joiner", h: "&#8205;", e: "[‍ ]" },
  { u: "U+200E", d: "Left-to-Right Mark", h: "&#8206;", e: "[‎ ]" },
  { u: "U+200F", d: "Right-to-Left Mark", h: "&#8207;", e: "[‏ ]" },
  { u: "U+202A", d: "Left-to-Right Embedding", h: "&#8234;", e: "[‪ ]" },
  { u: "U+202B", d: "RLE", h: "&#8235;", e: "[‫ ]" },
  { u: "U+202C", d: "Pop Directional Formatting", h: "&#8236;", e: "[‬ ]" },
  { u: "U+202D", d: "Left-to-Right Override", h: "&#8237;", e: "[‭ ]" },
  { u: "U+202E", d: "Right-to-Left Override", h: "&#8238;", e: "[‮ ]" },
  { u: "U+202F", d: "Narrow No-Break Space", h: "&#8239;", e: "[  ]" },
  { u: "U+2063", d: "Invisible Separator", h: "&#8291;", e: "[⁣ ]" },
  { u: "U+2064", d: "Invisible Plus", h: "&#8292;", e: "[⁤ ]" },
  { u: "U+2066", d: "LRI", h: "&#8294;", e: "[⁦ ]" },
  { u: "U+2067", d: "RLI", h: "&#8294;", e: "[⁧ ]" },
  { u: "U+2068", d: "FSI", h: "&#8296;", e: "[⁨ ]" },
  { u: "U+2069", d: "Pop Directional Isolate", h: "&#8297;", e: "[⁩ ]" },
  { u: "U+206A", d: "Inhibit Symmetric Swapping", h: "&#8298;", e: "[⁪ ]" },
  { u: "U+2800", d: "Braille Pattern Blank", h: "&#10240;", e: "[⠀ ]" },
  { u: "U+206B", d: "Activate Symmetric Swapping", h: "&#8299;", e: "[⁫ ]" },
  { u: "U+206C", d: "Inhibit Arabic Form Shaping", h: "&#8300;", e: "[⁬ ]" },
  { u: "U+206D", d: "Activate Arabic Form Shaping", h: "&#8301;", e: "[⁭ ]" },
  { u: "U+206E", d: "National Digit Shapes", h: "&#8302;", e: "[⁮ ]" },
  { u: "U+206F", d: "Nominal Digit Shapes", h: "&#8303;", e: "[⁯ ]" },
  { u: "U+3164", d: "Hangul Filler", h: "&#12644;", e: "[ㅤ ]" },
  { u: "U+FE00", d: "Variation Selector-1", h: "&#65024;", e: "[︀ ]" },
  { u: "U+FE01", d: "Variation Selector-2", h: "&#65025;", e: "[︁ ]" },
  { u: "U+FE02", d: "Variation Selector-3", h: "&#65026;", e: "[︂ ]" },
  { u: "U+FE03", d: "Variation Selector-4", h: "&#65027;", e: "[︃ ]" },
  { u: "U+FE04", d: "Variation Selector-5", h: "&#65028;", e: "[︄ ]" },
  { u: "U+FE05", d: "Variation Selector-6", h: "&#65029;", e: "[︅ ]" },
  { u: "U+FE06", d: "Variation Selector-7", h: "&#65030;", e: "[︆ ]" },
  { u: "U+FE07", d: "Variation Selector-8", h: "&#65031;", e: "[︇ ]" },
  { u: "U+FE08", d: "Variation Selector-9", h: "&#65032;", e: "[︈ ]" },
  { u: "U+FE09", d: "Variation Selector-10", h: "&#65033;", e: "[︉ ]" },
  { u: "U+FE0A", d: "Variation Selector-11", h: "&#65034;", e: "[︊ ]" },
  { u: "U+FE0B", d: "Variation Selector-12", h: "&#65035;", e: "[︋ ]" },
  { u: "U+FE0C", d: "Variation Selector-13", h: "&#65036;", e: "[︌ ]" },
  { u: "U+FE0D", d: "Variation Selector-14", h: "&#65037;", e: "[︍ ]" },
  { u: "U+FE0E", d: "Variation Selector-15", h: "&#65038;", e: "[︎ ]" },
  { u: "U+FE0F", d: "Variation Selector-16", h: "&#65039;", e: "[️ ]" },
  { u: "U+FEFF", d: "Zero Width No-Break Space", h: "&#65279;", e: "[ ]" },
  { u: "U+FFA0", d: "Halfwidth Hangul Filler", h: "&#65216;", e: "[ﻀ ]" },
  { u: "U+FFFC", d: "Object Replacement Character", h: "&#65532;", e: "[￼ ]" },
  { u: "U+133FC", d: "Egyptian Hieroglyph Z015B", h: "&#80828;", e: "[𓮼 ]" },
  { u: "U+1D159", d: "Musical Symbol Null Notehead", h: "&#119065;", e: "[𝄙 ]" },
  { u: "U+1D173", d: "Musical Symbol Begin Beam", h: "&#119187;", e: "[𝆓 ]" },
  { u: "U+1D174", d: "Musical Symbol End Beam", h: "&#119188;", e: "[𝆔 ]" },
  { u: "U+1D175", d: "Musical Symbol Begin Tie", h: "&#119189;", e: "[𝆕 ]" },
  { u: "U+1D176", d: "Musical Symbol End Tie", h: "&#119190;", e: "[𝆖 ]" },
  { u: "U+1D177", d: "Musical Symbol Begin Slur", h: "&#119191;", e: "[𝆗 ]" },
  { u: "U+1D178", d: "Musical Symbol End Slur", h: "&#119192;", e: "[𝆘 ]" },
  { u: "U+1D179", d: "Musical Symbol Begin Phrase", h: "&#119193;", e: "[𝆙 ]" },
  { u: "U+1D17A", d: "Musical Symbol End Phrase", h: "&#119194;", e: "[𝆚 ]" },
  { u: "U+E0001", d: "Language Tag", h: "&#917505;", e: "[ ]" },
  { u: "U+E0020", d: "Tag Space", h: "&#917538;", e: "[ ]" },
  { u: "U+E0021", d: "Tag Exclamation Mark", h: "&#917539;", e: "[ ]" },
  { u: "U+E0022", d: "Tag Quotation Mark", h: "&#917540;", e: "[ ]" },
  { u: "U+E0023", d: "Tag Number Sign", h: "&#917541;", e: "[ ]" },
  { u: "U+E0024", d: "Tag Dollar Sign", h: "&#917542;", e: "[ ]" },
  { u: "U+E0025", d: "Tag Percent Sign", h: "&#917543;", e: "[ ]" },
  { u: "U+E0026", d: "Tag Ampersand", h: "&#917544;", e: "[ ]" },
  { u: "U+E0027", d: "Tag Apostrophe", h: "&#917545;", e: "[ ]" },
  { u: "U+E0028", d: "Tag Left Parenthesis", h: "&#917546;", e: "[ ]" },
  { u: "U+E0029", d: "Tag Right Parenthesis", h: "&#917547;", e: "[ ]" },
  { u: "U+E002A", d: "Tag Asterisk", h: "&#917548;", e: "[ ]" },
  { u: "U+E002B", d: "Tag Plus Sign", h: "&#917549;", e: "[ ]" },
  { u: "U+E002C", d: "Tag Comma", h: "&#917550;", e: "[ ]" },
  { u: "U+E002D", d: "Tag Hyphen-Minus", h: "&#917551;", e: "[ ]" },
  { u: "U+E002E", d: "Tag Full Stop", h: "&#917552;", e: "[ ]" },
  { u: "U+E002F", d: "Tag Solidus", h: "&#917553;", e: "[ ]" },
  { u: "U+E0030", d: "Tag Digit Zero", h: "&#917554;", e: "[ ]" },
];

function htmlDecode(input: string): string {
  const doc = new DOMParser().parseFromString(input, "text/html");
  return doc.documentElement.textContent ?? "";
}

const ACCENT = "#00a884";

export function UnicodeTable() {
  const { toast } = useToast();
  const [copiedRow, setCopiedRow] = useState<string | null>(null);
  const [copiedEntity, setCopiedEntity] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("all");

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unicodeData.filter((entry) => {
      if (category === "popular" && !POPULAR_CODES.has(entry.u)) return false;
      if (category === "spaces" && !SPACE_CODES.has(entry.u)) return false;
      if (
        category === "zero-width" &&
        (SPACE_CODES.has(entry.u) || entry.u.startsWith("U+E00") || entry.u.startsWith("U+1D1"))
      ) {
        return false;
      }

      if (!q) return true;
      return (
        entry.u.toLowerCase().includes(q) ||
        entry.d.toLowerCase().includes(q) ||
        entry.h.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const handleCopy = async (entry: UnicodeEntry) => {
    const char = htmlDecode(entry.h);
    const success = await copyToClipboard(char);
    if (success) {
      setCopiedRow(entry.u);
      toast({
        title: "Copied!",
        description: `${entry.d} (${entry.u}) copied to clipboard.`,
      });
      setTimeout(() => setCopiedRow(null), 2000);
    }
  };

  const handleCopyEntity = async (entry: UnicodeEntry) => {
    const success = await copyToClipboard(entry.h);
    if (success) {
      setCopiedEntity(entry.u);
      toast({
        title: "HTML Entity Copied!",
        description: `${entry.h} copied to clipboard.`,
      });
      setTimeout(() => setCopiedEntity(null), 1800);
    }
  };

  const categories: { id: FilterCategory; label: string }[] = [
    { id: "all", label: `All (${unicodeData.length})` },
    { id: "popular", label: "Popular Fillers" },
    { id: "spaces", label: "Spaces & Quads" },
    { id: "zero-width", label: "Zero-Width & Marks" },
  ];

  return (
    <div id="unicode-table" className="w-full max-w-[70rem] mx-auto space-y-3">
      <style>{`
        .unicode-table-scroll::-webkit-scrollbar {
          width: 7px;
          height: 7px;
        }
        .unicode-table-scroll::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .unicode-table-scroll::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 9999px;
        }
        .unicode-table-scroll::-webkit-scrollbar-thumb:hover {
          background: #00a884;
        }
        html.dark .unicode-table-scroll::-webkit-scrollbar-track {
          background: #0f172a;
        }
        html.dark .unicode-table-scroll::-webkit-scrollbar-thumb {
          background: #334155;
        }
      `}</style>

      <div
        className="w-full rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden"
        style={{ borderTop: `4px solid ${ACCENT}` }}
      >
        {/* Filter Pills & Search Toolbar */}
        <div className="p-4 bg-slate-50/70 border-b border-slate-200/80 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#00a884] text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#00a884] hover:text-[#00a884]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code (U+3164), name (Hangul), or HTML..."
              aria-label="Search Unicode characters"
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-full text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#00a884] focus:ring-2 focus:ring-[#00a884]/15 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Table Scroll Container */}
        <div
          className="unicode-table-scroll overflow-x-auto"
          style={{ maxHeight: 480, overflowY: "auto" }}
        >
          {filteredData.length === 0 ? (
            <div className="py-14 px-4 text-center space-y-3">
              <p className="text-sm text-slate-500">
                No Unicode characters matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-[#00a884] border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <table className="w-full border-collapse text-left" style={{ minWidth: 580 }}>
              <thead className="sticky top-0 z-10 bg-slate-50/95 dark:bg-slate-800/95 backdrop-blur-xs border-b border-slate-200 dark:border-[#3b82f647]">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 whitespace-nowrap w-[16%]">
                    Unicode
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 whitespace-nowrap w-[36%]">
                    Character Name
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 whitespace-nowrap w-[22%]">
                    HTML Entity
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 whitespace-nowrap text-right w-[26%]">
                    Preview &amp; Copy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.map((entry) => {
                  const isPopular = POPULAR_CODES.has(entry.u);
                  const isCopied = copiedRow === entry.u;
                  const isEntityCopied = copiedEntity === entry.u;

                  return (
                    <tr
                      key={entry.u}
                      className="group hover:bg-emerald-50/35 dark:hover:bg-emerald-950/30 transition-colors"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-xs font-mono text-slate-700">
                          {entry.u}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center gap-2 flex-wrap">
                          {entry.url ? (
                            <Link
                              href={entry.url}
                              className="inline-flex items-center gap-1 font-medium text-[#008f70] dark:text-emerald-400 hover:text-[#00a884] dark:hover:text-emerald-300 hover:underline transition-colors"
                            >
                              <span>{entry.d}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                            </Link>
                          ) : (
                            <span className="text-slate-700 font-medium">{entry.d}</span>
                          )}
                          {isPopular && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#00a884] dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/35">
                              Popular
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleCopyEntity(entry)}
                          title={`Copy HTML entity ${entry.h}`}
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs border font-mono transition-colors cursor-pointer ${
                            isEntityCopied
                              ? "bg-emerald-50 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-500/50 text-[#00a884] dark:text-emerald-300"
                              : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-[#3b82f647] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-blue-400/50 hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          <span>{isEntityCopied ? "Copied" : entry.h}</span>
                        </button>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <button
                          type="button"
                          onClick={() => handleCopy(entry)}
                          title={`Click to copy ${entry.d}`}
                          data-testid={`unicode-example-${entry.u}`}
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer select-none ${
                            isCopied
                              ? "bg-[#00a884] text-white border-[#00a884] shadow-xs"
                              : "bg-emerald-50/70 dark:bg-emerald-950/60 text-[#008f70] dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/35 hover:bg-[#00a884] hover:text-white hover:border-[#00a884] dark:hover:bg-[#00a884] dark:hover:text-white dark:hover:border-[#00a884]"
                          }`}
                        >
                          <span className="font-mono opacity-85">{entry.e}</span>
                          {isCopied ? (
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Copy className="h-3 w-3" />
                              Copy
                            </span>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Bottom Summary Bar */}
        <div className="px-4 py-2.5 bg-slate-50/70 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Showing <strong className="font-semibold text-slate-700">{filteredData.length}</strong> of{" "}
            {unicodeData.length} Unicode characters
          </span>
          <span>Click any Copy pill or HTML entity to copy directly</span>
        </div>
      </div>
    </div>
  );
}
