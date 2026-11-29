import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reverse Text Generator — Backwards & Upside Down Text Tool",
  description: "Reverse text, flip word orders, and generate backwards lettering with one click. Free online reverse text generator for social media, puzzles, secret codes, and games.",
  alternates: {
    canonical: "https://invisiblecharacters.io/reverse-text",
  },
  openGraph: {
    title: "Reverse Text Generator — Backwards & Upside Down Text Tool",
    description: "Reverse text, flip word orders, and generate backwards lettering with one click. Free online reverse text generator for social media, puzzles, secret codes, and games.",
    url: "https://invisiblecharacters.io/reverse-text",
    type: "website",
    images: [{ url: "/images/reverse-text.webp", width: 1024, height: 572, alt: "Reverse Text Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reverse Text Generator — Backwards & Upside Down Text Tool",
    description: "Reverse text, flip word orders, and generate backwards lettering with one click.",
    images: ["/images/reverse-text.webp"],
  },
};

export default function ReverseTextLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
