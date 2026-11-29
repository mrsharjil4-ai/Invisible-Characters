import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — InvisibleCharacters.io",
  description: "Read the InvisibleCharacters.io privacy policy. Learn how all text processing runs client-side in your browser with zero data logging or tracking.",
  alternates: {
    canonical: "https://invisiblecharacters.io/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — InvisibleCharacters.io",
    description: "Read the InvisibleCharacters.io privacy policy. Learn how all text processing runs client-side in your browser with zero data logging or tracking.",
    url: "https://invisiblecharacters.io/privacy-policy",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "Privacy Policy — InvisibleCharacters.io" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — InvisibleCharacters.io",
    description: "Learn how InvisibleCharacters.io protects your privacy with 100% in-browser text processing.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
