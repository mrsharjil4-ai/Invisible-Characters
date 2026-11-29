import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unicode Text Converter Copy & Paste — Stylish Font Generator",
  description: "Convert plain text into fancy Unicode fonts including bold, cursive, gothic fraktur, monospace, and bubble letters. One-click copy and paste for Instagram, TikTok, and Twitter.",
  alternates: {
    canonical: "https://invisiblecharacters.io/unicode-text-converter",
  },
  openGraph: {
    title: "Unicode Text Converter Copy & Paste — Stylish Font Generator",
    description: "Convert plain text into fancy Unicode fonts including bold, cursive, gothic fraktur, monospace, and bubble letters. One-click copy and paste for Instagram, TikTok, and Twitter.",
    url: "https://invisiblecharacters.io/unicode-text-converter",
    type: "website",
    images: [{ url: "/images/unicode-text-converter.webp", width: 1024, height: 572, alt: "Unicode Text Converter" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unicode Text Converter Copy & Paste — Stylish Font Generator",
    description: "Convert plain text into fancy Unicode fonts including bold, cursive, gothic, monospace, and bubble letters.",
    images: ["/images/unicode-text-converter.webp"],
  },
};

export default function UnicodeConverterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
