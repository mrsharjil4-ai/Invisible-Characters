import type { Metadata } from "next";
import { UNICODE_PAGES_DATA } from "@/lib/unicode-pages-data";

export function buildUnicodeMetadata(slug: string): Metadata {
  const data = UNICODE_PAGES_DATA[slug];
  const url = `https://invisiblecharacters.io/${slug}`;

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url,
      type: "website",
      images: [
        {
          url: "/images/Invisible-Text.jpg",
          width: 1200,
          height: 630,
          alt: data.shortTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: ["/images/Invisible-Text.jpg"],
    },
  };
}

export function buildUnicodeSchemas(slug: string) {
  const data = UNICODE_PAGES_DATA[slug];
  const url = `https://invisiblecharacters.io/${slug}`;

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.shortTitle,
    description: data.metaDescription,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: "InvisibleCharacters.io",
      url: "https://invisiblecharacters.io",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return { webPageSchema, faqSchema };
}
