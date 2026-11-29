import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — InvisibleCharacters.io Support & Feedback",
  description: "Get in touch with the InvisibleCharacters.io team for support, feature suggestions, or questions regarding our Unicode text formatting tools.",
  alternates: {
    canonical: "https://invisiblecharacters.io/contact",
  },
  openGraph: {
    title: "Contact Us — InvisibleCharacters.io Support & Feedback",
    description: "Get in touch with the InvisibleCharacters.io team for support, feature suggestions, or questions regarding our Unicode text formatting tools.",
    url: "https://invisiblecharacters.io/contact",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "Contact InvisibleCharacters.io" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — InvisibleCharacters.io Support & Feedback",
    description: "Get in touch with the InvisibleCharacters.io team for support and feature suggestions.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
