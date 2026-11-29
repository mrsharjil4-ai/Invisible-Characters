import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text Repeater — Repeat Text Up to 100,000 Times Online",
  description:
    "Duplicate any word, sentence, emoji, or blank line up to 100,000 times in seconds. Choose new lines, spaces, commas, numbering, or custom separators with one-click copy and TXT download.",
  alternates: {
    canonical: "https://invisiblecharacters.io/text-repeater",
  },
  openGraph: {
    title: "Text Repeater — Repeat Text Up to 100,000 Times Online",
    description:
      "Repeat words, emojis, and phrases up to 100k times with custom separators, line numbering, instant clipboard copy, and .txt export.",
    url: "https://invisiblecharacters.io/text-repeater",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "Text Repeater — Repeat Text Up to 100,000 Times Online" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Text Repeater — Repeat Text Up to 100,000 Times Online",
    description:
      "Fast browser-based text multiplier supporting up to 100,000 repetitions, custom delimiters, numbering, and instant TXT download.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function TextRepeaterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
