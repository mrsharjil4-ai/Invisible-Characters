'use client';

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({
  items,
  defaultOpen = null,
  testIdPrefix = "faq-toggle",
}: {
  items: FaqItem[];
  defaultOpen?: number | null;
  testIdPrefix?: string;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(defaultOpen);

  return (
    <div className="space-y-2">
      {items.map((faq, i) => {
        const isOpen = openFaq === i;
        return (
          <div key={faq.q} className="border faq-item rounded-xl overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/30 transition-colors cursor-pointer"
              onClick={() => setOpenFaq(isOpen ? null : i)}
              data-testid={`${testIdPrefix}-${i}`}
            >
              <span className="font-medium text-foreground pr-4">{faq.q}</span>
              {isOpen ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              )}
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-blue-200 pt-3">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
