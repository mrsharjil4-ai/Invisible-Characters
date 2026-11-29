import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — InvisibleCharacters.io",
  description: "Review the terms and conditions for using InvisibleCharacters.io online text utilities and services.",
  alternates: {
    canonical: "https://invisiblecharacters.io/terms-and-conditions",
  },
  openGraph: {
    title: "Terms and Conditions — InvisibleCharacters.io",
    description: "Review the terms and conditions for using InvisibleCharacters.io online text utilities and services.",
    url: "https://invisiblecharacters.io/terms-and-conditions",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "Terms and Conditions — InvisibleCharacters.io" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions — InvisibleCharacters.io",
    description: "Review the terms and conditions for using InvisibleCharacters.io online text utilities and services.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
