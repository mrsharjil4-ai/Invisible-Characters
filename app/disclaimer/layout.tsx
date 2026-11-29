import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer — InvisibleCharacters.io",
  description: "Read our disclaimer regarding the use of InvisibleCharacters.io Unicode utilities and online text generation tools.",
  alternates: {
    canonical: "https://invisiblecharacters.io/disclaimer",
  },
  openGraph: {
    title: "Disclaimer — InvisibleCharacters.io",
    description: "Read our disclaimer regarding the use of InvisibleCharacters.io Unicode utilities and online text generation tools.",
    url: "https://invisiblecharacters.io/disclaimer",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "Disclaimer — InvisibleCharacters.io" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Disclaimer — InvisibleCharacters.io",
    description: "Read our disclaimer regarding the use of InvisibleCharacters.io Unicode utilities.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
