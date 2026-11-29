import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text Spacer — Add Clean Line Breaks & Spaces For Instagram",
  description: "Add invisible line breaks and clean paragraph spaces to your Instagram bios, captions, and comments. Prevent messy caption collapsing with invisible spacing characters.",
  alternates: {
    canonical: "https://invisiblecharacters.io/text-spacer",
  },
  openGraph: {
    title: "Text Spacer — Add Clean Line Breaks & Spaces For Instagram",
    description: "Add invisible line breaks and clean paragraph spaces to your Instagram bios, captions, and comments. Prevent messy caption collapsing with invisible spacing characters.",
    url: "https://invisiblecharacters.io/text-spacer",
    type: "website",
    images: [{ url: "/images/text-spacer.webp", width: 1024, height: 572, alt: "Text Spacer for Instagram" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Text Spacer — Add Clean Line Breaks & Spaces For Instagram",
    description: "Add invisible line breaks and clean paragraph spaces to your Instagram bios, captions, and comments.",
    images: ["/images/text-spacer.webp"],
  },
};

export default function TextSpacerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
