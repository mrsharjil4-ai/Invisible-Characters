'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard } from "@/lib/clipboard";
import { Check, Copy, Trash2 } from "lucide-react";

const ACCENT = "#00a884";

export function ReverseTextCard() {
  const { toast } = useToast();
  const [input, setInput] = useState("Hello World - Reverse Text");
  const [output, setOutput] = useState("txeT esreveR - dlroW olleH");
  const [copied, setCopied] = useState(false);

  const charCount = input.length;
  const wordCount = input.trim() === "" ? 0 : input.trim().split(/\s+/).length;

  const reverseText = () => {
    const res = input.split("").reverse().join("");
    setOutput(res);
    toast({ title: "Reversed!", description: "Text reversed character by character." });
  };
  const reverseWords = () => {
    const res = input.split(" ").reverse().join(" ");
    setOutput(res);
    toast({ title: "Words Reversed!", description: "Word order reversed." });
  };
  const reverseEach = () => {
    const res = input
      .split(" ")
      .map((w) => w.split("").reverse().join(""))
      .join(" ");
    setOutput(res);
    toast({ title: "Letters In Each Word Reversed!", description: "Each word's letters reversed." });
  };
  const clear = () => {
    setInput("");
    setOutput("");
  };

  const handleCopy = async () => {
    const textToCopy = output || input.split("").reverse().join("");
    if (!textToCopy) return;
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      toast({ title: "Copied!", description: "Reversed text copied to clipboard." });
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
              id="rtg-input"
              data-testid="textarea-rtg-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or paste text here..."
              className="min-h-[110px] resize-none text-sm focus-visible:ring-0 border-0 bg-transparent p-[6px]"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Characters: <strong>{charCount}</strong> &nbsp;|&nbsp; Words: <strong>{wordCount}</strong>
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 2: Choose Reverse Mode
          </p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              data-testid="button-reverse-text"
              onClick={reverseText}
              className="text-white text-xs"
              style={{ backgroundColor: ACCENT }}
            >
              Reverse Text
            </Button>
            <Button
              data-testid="button-reverse-words"
              onClick={reverseWords}
              className="text-white text-xs"
              style={{ backgroundColor: ACCENT }}
            >
              Reverse Words
            </Button>
            <Button
              data-testid="button-reverse-each"
              onClick={reverseEach}
              className="text-white text-xs"
              style={{ backgroundColor: ACCENT }}
            >
              Each Word
            </Button>
          </div>
          <Button
            data-testid="button-rtg-clear"
            onClick={clear}
            variant="outline"
            size="sm"
            className="w-full text-xs border-slate-200 dark:border-[#3b82f647] hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Clear
          </Button>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Step 3: Copy Result
          </p>
          <Textarea
            id="rtg-output"
            data-testid="textarea-rtg-output"
            readOnly
            value={output}
            placeholder="Output will appear here after clicking a reverse option..."
            className="min-h-[90px] resize-none text-sm bg-muted/20"
          />
          <Button
            data-testid="button-rtg-copy"
            onClick={handleCopy}
            disabled={!output}
            className="w-full text-white"
            size="lg"
            style={{ backgroundColor: copied ? "#16a34a" : ACCENT }}
          >
            {copied ? (
              <><Check className="mr-2 h-4 w-4" /> Copied!</>
            ) : (
              <><Copy className="mr-2 h-4 w-4" /> Copy to Clipboard</>
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Paste anywhere — social media, games, messages &amp; more
          </p>
        </div>
      </div>
    </div>
  );
}
