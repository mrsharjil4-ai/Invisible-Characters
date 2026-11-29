'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar, BookOpen, Search, ArrowRight, Tag } from "lucide-react";
import { BlogPost } from "@/lib/blog-data";

function formatDate(d: string | Date) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function BlogListClient({ initialPosts }: { initialPosts: BlogPost[] }) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const tags = ["All", "invisible text", "free fire", "whatsapp", "unicode", "aesthetic"];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.metaDescription.toLowerCase().includes(search.toLowerCase());
    const matchesTag =
      selectedTag === "All" ||
      post.focusKeyword.toLowerCase().includes(selectedTag.toLowerCase()) ||
      post.slug.toLowerCase().includes(selectedTag.toLowerCase());
    return matchesSearch && matchesTag;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-emerald-50 text-[#00a884] border border-emerald-200">
          <BookOpen className="h-4 w-4" /> Articles, Guides &amp; Tutorials
        </div>

        <h1 className="text-[1.65rem] sm:text-5xl font-semibold tracking-tight text-slate-900">
          Guides &amp; Unicode Tips
        </h1>

        <p className="text-base text-slate-600 max-w-2xl mx-auto">
          Everything you need to know about hidden characters, gaming tags, blank chat tricks, and digital typography.
        </p>
      </div>

      {/* Search & Tag Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guides..."
            className="pl-9 h-11 border-slate-300"
          />
        </div>

        <div className="flex gap-1.5 flex-wrap w-full sm:w-auto">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                selectedTag === t
                  ? "bg-[#00a884] text-white border-[#00a884]"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t === "All" ? "All Topics" : `#${t}`}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Posts Grid or Empty State */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 px-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 bg-emerald-50 text-[#00a884] rounded-2xl flex items-center justify-center mx-auto border border-emerald-100">
            <BookOpen className="h-8 w-8" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
              New Articles Coming Soon
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              All previous guides have been archived. Stay tuned — fresh tutorials, gaming guides, and Unicode tips will be published here soon!
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00a884] text-white text-sm font-semibold hover:bg-[#009172] transition-colors shadow-xs"
            >
              Back to Tools
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden h-full flex flex-col justify-between border-slate-200 bg-white">
                <div>
                  <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100 relative">
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-xs text-[#00a884] px-2.5 py-1 rounded-full shadow-xs">
                        <Tag className="h-3 w-3" /> {post.focusKeyword}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5 space-y-2.5">
                    <h2 className="font-semibold text-base sm:text-lg leading-snug group-hover:text-[#00a884] transition-colors line-clamp-2 text-slate-900">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3">
                      {post.metaDescription}
                    </p>
                  </CardContent>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                  <span className="font-semibold text-[#00a884] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
