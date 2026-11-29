import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Fire Invisible Name Text Generator — Blank Space for FF Nickname",
  description: "Generate invisible blank space nicknames for Free Fire & FF MAX using Unicode U+3164 (Hangul Filler). Create invisible names, clan tags, and empty IDs easily.",
  alternates: {
    canonical: "https://invisiblecharacters.io/free-fire-text",
  },
  openGraph: {
    title: "Free Fire Invisible Name Text Generator — Blank Space for FF Nickname",
    description: "Generate invisible blank space nicknames for Free Fire & FF MAX using Unicode U+3164 (Hangul Filler). Create invisible names, clan tags, and empty IDs easily.",
    url: "https://invisiblecharacters.io/free-fire-text",
    type: "website",
    images: [{ url: "/images/ff-invisible-text.webp", width: 1024, height: 572, alt: "Free Fire Invisible Name Text Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Fire Invisible Name Text Generator — Blank Space for FF Nickname",
    description: "Generate invisible blank space nicknames for Free Fire & FF MAX using Unicode U+3164 (Hangul Filler).",
    images: ["/images/ff-invisible-text.webp"],
  },
};

export default function FreeFireLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
