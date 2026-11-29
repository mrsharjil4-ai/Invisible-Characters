import type { Metadata } from "next";
import { StructuredData } from "@/components/StructuredData";
import {
  TextToolsDirectory,
  type DirectoryFaqItem,
} from "@/components/TextToolsDirectory";

export const metadata: Metadata = {
  title: "All Text Tools & Unicode Utilities — Free Online Text Suite",
  description:
    "Explore all 8 free online text utilities in one workspace: Invisible Text Generator, Free Fire Blank Name, Text Repeater (100K), Upside Down Text, Reverse Text, Mirror Text, Unicode Font Converter, and Text Spacer.",
  alternates: {
    canonical: "https://invisiblecharacters.io/text-tools",
  },
  openGraph: {
    title: "All Text Tools & Unicode Utilities — Free Online Text Suite",
    description:
      "Browse all 8 free online Unicode & text utilities including invisible characters, Free Fire blank nicknames, 100K text repeater, upside-down flip, mirror, reverse, fonts, and line spacing.",
    url: "https://invisiblecharacters.io/text-tools",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "All Text Tools & Unicode Utilities" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Text Tools & Unicode Utilities — Free Online Text Suite",
    description:
      "Fast, private browser-based suite of 8 text utilities: invisible text, Free Fire spacers, 100K repeater, Unicode fonts, upside-down, mirror, and reverse tools.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

const DIRECTORY_FAQS: DirectoryFaqItem[] = [
  {
    question: "Are all 8 text tools on this page completely free to use?",
    answer:
      "Yes. Every utility in this directory—including the Invisible Text Generator, Free Fire Blank Name maker, 100K Text Repeater, Upside Down Text, Reverse Text, Mirror Text, Unicode Font Converter, and TextSpacer—is 100% free with no account signup or usage paywalls.",
  },
  {
    question: "Is my text uploaded or saved on any server?",
    answer:
      "No. All character conversions, reversals, invisible Unicode insertions, and 100,000x text repetitions execute strictly inside your own browser memory. Nothing you type is logged or sent externally.",
  },
  {
    question: "Do copied characters and fonts work on WhatsApp, Discord, Instagram, and Free Fire?",
    answer:
      "Yes. Because every tool outputs standard Unicode characters rather than images or custom CSS, you can copy and paste results directly into WhatsApp chats, Discord usernames, Instagram captions, TikTok bios, and supported games like Free Fire.",
  },
  {
    question: "Which tool should I pick for blank spaces versus large text duplication?",
    answer:
      "Use the Invisible Text Generator or Free Fire Invisible Name tool when you need empty characters like U+3164 or U+2800. Use Text Repeater (100K) when you want to multiply words, emojis, or lines up to 100,000 times and optionally export a .txt file.",
  },
];

const COLLECTION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "All Text Tools & Unicode Utilities",
  url: "https://invisiblecharacters.io/text-tools",
  description:
    "Directory of 8 free browser-based Unicode and text formatting utilities including Invisible Text, Free Fire Invisible Name, Text Repeater (100K), Upside Down Text, Reverse Text, Mirror Text, Unicode Converter, and TextSpacer.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: 8,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Invisible Text Generator",
        url: "https://invisiblecharacters.io/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Fire Invisible Name",
        url: "https://invisiblecharacters.io/free-fire-text",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Text Repeater (100K)",
        url: "https://invisiblecharacters.io/text-repeater",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Upside Down Text Generator",
        url: "https://invisiblecharacters.io/upside-down-text",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Reverse Text Generator",
        url: "https://invisiblecharacters.io/reverse-text",
      },
      {
        "@type": "ListItem",
        position: 6,
        name: "Mirror Text Generator",
        url: "https://invisiblecharacters.io/mirror-text-generator",
      },
      {
        "@type": "ListItem",
        position: 7,
        name: "Unicode Font Converter",
        url: "https://invisiblecharacters.io/unicode-text-converter",
      },
      {
        "@type": "ListItem",
        position: 8,
        name: "Aesthetic Text Spacer",
        url: "https://invisiblecharacters.io/text-spacer",
      },
    ],
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DIRECTORY_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function TextToolsPage() {
  return (
    <>
      <StructuredData schema={COLLECTION_SCHEMA} />
      <StructuredData schema={FAQ_SCHEMA} />
      <TextToolsDirectory faqs={DIRECTORY_FAQS} />
    </>
  );
}
