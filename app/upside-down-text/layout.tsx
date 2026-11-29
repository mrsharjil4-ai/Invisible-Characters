import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upside Down Text Generator — Flip Text 180° Online",
  description:
    "Turn letters, numbers, and punctuation upside down in real time. Copy-paste 180° flipped Unicode text for Instagram bios, Discord names, spoilers, and puzzles — free and private.",
  alternates: {
    canonical: "https://invisiblecharacters.io/upside-down-text",
  },
  openGraph: {
    title: "Upside Down Text Generator — Flip Text 180° Online",
    description:
      "Turn letters, numbers, and punctuation upside down in real time. Copy-paste 180° flipped Unicode text for Instagram bios, Discord names, spoilers, and puzzles.",
    url: "https://invisiblecharacters.io/upside-down-text",
    type: "website",
    images: [
      {
        url: "/images/upside-down-text.webp",
        width: 1024,
        height: 572,
        alt: "Upside Down Text Generator — Flip Text 180° Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upside Down Text Generator — Flip Text 180° Online",
    description:
      "Instantly convert standard words into 180° upside-down Unicode text with live legibility preview and one-click copy.",
    images: ["/images/upside-down-text.webp"],
  },
};

export default function UpsideDownTextLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
