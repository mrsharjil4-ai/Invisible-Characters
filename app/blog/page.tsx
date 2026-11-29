import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";
import { INITIAL_BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog & Tutorials — Invisible Text, Gaming Nicknames & Unicode Guides",
  description: "Explore articles and tutorials on invisible blank characters, Free Fire space nicknames, WhatsApp empty messages, and typography tricks.",
  alternates: {
    canonical: "https://invisiblecharacters.io/blog",
  },
  openGraph: {
    title: "Blog & Tutorials — Invisible Text, Gaming Nicknames & Unicode Guides",
    description: "Explore articles and tutorials on invisible blank characters, Free Fire space nicknames, WhatsApp empty messages, and typography tricks.",
    url: "https://invisiblecharacters.io/blog",
    type: "website",
    images: [{ url: "/images/Invisible-Text.jpg", width: 1200, height: 630, alt: "InvisibleCharacters.io Blog & Tutorials" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Tutorials — Invisible Text, Gaming Nicknames & Unicode Guides",
    description: "Explore articles and tutorials on invisible blank characters, Free Fire space nicknames, WhatsApp empty messages, and typography tricks.",
    images: ["/images/Invisible-Text.jpg"],
  },
};

export default function BlogListPage() {
  return <BlogListClient initialPosts={INITIAL_BLOG_POSTS} />;
}
