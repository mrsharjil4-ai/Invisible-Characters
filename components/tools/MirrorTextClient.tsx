'use client';

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Check, Copy, RefreshCw, Trash2 } from "lucide-react";

const ACCENT = "#00a884";

function buildMirrorMap(): Record<string, string> {
  return {
    a: "ɒ", b: "q", c: "ɔ", d: "b", e: "ɘ", f: "ɟ", g: "ɓ", h: "ɥ",
    i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d",
    q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "v", w: "w", x: "x",
    y: "ʎ", z: "z",
    A: "A", B: "ᗺ", C: "Ɔ", D: "D", E: "Ǝ", F: "Ⅎ", G: "⅁", H: "H",
    I: "I", J: "ſ", K: "K", L: "˥", M: "M", N: "N", O: "O", P: "Ԁ",
    Q: "Q", R: "R", S: "S", T: "T", U: "∩", V: "V", W: "W", X: "X",
    Y: "Y", Z: "Z",
    0: "0", 1: "Ɩ", 2: "ᄅ", 3: "Ɛ", 4: "߈", 5: "Ƽ", 6: "9", 7: "ㄥ",
    8: "8", 9: "6",
    ",": ",", ".": ".", "?": "¿", "!": "¡", '"': '"', "'": "'",
    "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{",
    "<": ">", ">": "<", " ": " ",
  };
}

const MIRRORS = buildMirrorMap();

function mirrorChar(ch: string) {
  return MIRRORS[ch] ?? ch;
}

export function MirrorTextCard() {
  const { toast } = useToast();
  const [input, setInput] = useState("Mirror Text Example");
  const [mirrorMode, setMirrorMode] = useState<"full" | "words">("full");
  const [copied, setCopied] = useState(false);
  const [reverseOrder, setReverseOrder] = useState(true);

  const charCount = input.length;

  const output = useMemo(() => {
    if (!input) return "";
    if (mirrorMode === "words") {
      const parts = input.split(/(\s+)/);
      return parts
        .map((part) => {
          if (/^\s+$/.test(part)) return part;
          const mapped = part.split("").map(mirrorChar).join("");
          return mapped.split("").reverse().join("");
        })
        .join("");
    }
    const mapped = input.split("").map(mirrorChar).join("");
    return reverseOrder ? mapped.split("").reverse().join("") : mapped;
  }, [input, reverseOrder, mirrorMode]);

  const generate = () => {
    setMirrorMode("full");
    toast({
      title: "Mirror text generated",
      description: "Text mirrored successfully.",
    });
  };

  const generateMirrorWords = () => {
    if (!input.trim()) {
      toast({
        title: "Nothing to mirror",
        description: "Type or paste some text first.",
        variant: "destructive",
      });
      return;
    }
    setMirrorMode("words");
    toast({
      title: "Mirror words generated",
      description: "Each word was mirrored while preserving spacing.",
    });
  };

  const clear = () => {
    setInput("");
  };

  const handleCopy = async () => {
    if (!output) return;
    const success = await copyToClipboard(output);
    if (success) {
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Mirror text copied to clipboard.",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="rounded-2xl bg-white shadow-lg overflow-hidden"
      style={{ border: `1.5px solid ${ACCENT}30` }}
    >
      <div className="p-6 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 1: Enter Your Text
          </p>
          <div
            className="rounded-xl border-2 border-solid p-3"
            style={{ borderColor: `${ACCENT}40` }}
          >
            <Textarea
              id="mtg-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or paste text here..."
              className="min-h-[110px] resize-none text-sm focus-visible:ring-0 border-0 bg-transparent p-[7px]"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Characters: <strong>{charCount}</strong>
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 2: Generate
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={generate}
              className="text-white text-xs"
              style={{ backgroundColor: ACCENT }}
            >
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Mirror Text
            </Button>
            <Button
              onClick={generateMirrorWords}
              className="text-white text-xs"
              style={{ backgroundColor: ACCENT }}
            >
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Mirror Words
            </Button>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setReverseOrder((s) => !s)}
              className="flex-1 text-xs hover:bg-primary/10 hover:text-primary"
              style={{ borderColor: `${ACCENT}50`, color: ACCENT }}
            >
              Reverse: {reverseOrder ? "ON" : "OFF"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              className="text-xs border-slate-200 dark:border-[#3b82f647] hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1" /> Clear
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 3: Copy Result
          </p>
          <Textarea
            id="mtg-output"
            readOnly
            value={output}
            placeholder="Mirrored text will appear here..."
            className="min-h-[90px] resize-none text-sm bg-muted/20"
          />
          <Button
            onClick={handleCopy}
            disabled={!output}
            size="lg"
            className="w-full text-white"
            style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
          >
            {copied ? (
              <><Check className="mr-2 h-4 w-4" /> Copied!</>
            ) : (
              <><Copy className="mr-2 h-4 w-4" /> Copy to Clipboard</>
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Paste anywhere — Instagram, Twitter/X, Discord &amp; more
          </p>
        </div>
      </div>
    </div>
  );
}
