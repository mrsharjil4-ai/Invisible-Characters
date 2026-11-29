import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostContent } from "@/components/PostContent";
import { Calendar, ArrowLeft, Tag } from "lucide-react";
import { INITIAL_BLOG_POSTS } from "@/lib/blog-data";

function formatDate(d: string | Date) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export async function generateStaticParams() {
  return INITIAL_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found — InvisibleCharacters.io",
    };
  }

  const title = post.metaTitle.includes("—") ? post.metaTitle : `${post.metaTitle} — InvisibleCharacters.io`;

  return {
    title,
    description: post.metaDescription,
    alternates: {
      canonical: `https://invisiblecharacters.io/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `https://invisiblecharacters.io/blog/${post.slug}`,
      type: "article",
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt || post.createdAt,
      images: post.featuredImage ? [{ url: post.featuredImage, alt: post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: post.featuredImage ? [post.featuredImage] : undefined,
    },
    keywords: post.focusKeyword,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = INITIAL_BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: post.featuredImage ? [post.featuredImage] : undefined,
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: {
      "@type": "Organization",
      name: "InvisibleCharacters.io",
    },
    keywords: post.focusKeyword,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto py-8 space-y-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#00a884] transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to all articles
        </Link>

        <header className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#00a884] border border-emerald-200">
            <Tag className="h-3 w-3" /> {post.focusKeyword}
          </div>

          <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-500 pt-1 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            </div>
            <span>·</span>
            <span>4 min read</span>
            <span>·</span>
            <span className="text-[#00a884] font-medium">Verified Guide</span>
          </div>
        </header>

        {post.featuredImage && (
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100 relative aspect-[3/2] w-full">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        )}

        {/* Quick CTA box */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="font-semibold text-sm text-emerald-950 block">Need invisible text right now?</span>
            <span className="text-xs text-emerald-700">Copy the Hangul Filler U+3164 directly to your clipboard.</span>
          </div>
          <Link
            href="/"
            className="px-4 py-2 bg-[#00a884] hover:bg-[#008f70] text-white font-semibold text-xs rounded-lg shadow-sm whitespace-nowrap"
          >
            Open Generator Tool
          </Link>
        </div>

        {/* Article Body */}
        <div className="blog-article-content max-w-none">
          <PostContent html={post.content} />
        </div>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <div className="pt-10 border-t border-slate-200 space-y-4">
            <h3 className="font-semibold text-[1.5rem] sm:text-xl text-slate-900">Recommended Next Reads</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map((rel) => (
                <Link key={rel.id} href={`/blog/${rel.slug}`} className="group">
                  <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#00a884] transition-all h-full flex flex-col justify-between">
                    <h4 className="font-semibold text-sm text-slate-900 group-hover:text-[#00a884] transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                    <span className="text-xs text-[#00a884] font-semibold mt-3 block">Read article &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
