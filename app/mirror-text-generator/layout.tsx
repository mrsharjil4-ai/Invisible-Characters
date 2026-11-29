import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mirror Text Generator — Flip & Reverse Text Online",
  description: "Generate flipped, backwards, and mirror text online. Instantly convert words into reflected letters and copy-paste mirrored typography for WhatsApp, Discord, bios, and creative posts.",
  alternates: {
    canonical: "https://invisiblecharacters.io/mirror-text-generator",
  },
  openGraph: {
    title: "Mirror Text Generator — Flip & Reverse Text Online",
    description: "Generate flipped, backwards, and mirror text online. Instantly convert words into reflected letters and copy-paste mirrored typography for WhatsApp, Discord, bios, and creative posts.",
    url: "https://invisiblecharacters.io/mirror-text-generator",
    type: "website",
    images: [{ url: "/images/mirror-text.webp", width: 1024, height: 572, alt: "Mirror Text Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mirror Text Generator — Flip & Reverse Text Online",
    description: "Generate flipped, backwards, and mirror text online. Instantly convert words into reflected letters.",
    images: ["/images/mirror-text.webp"],
  },
};

export default function MirrorTextLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
