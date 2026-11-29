'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText,
  Plus,
  Trash2,
  Edit,
  Mail,
  Shield,
  LogOut,
  Eye,
  CheckCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { INITIAL_BLOG_POSTS, BlogPost, CONTACT_SUBMISSIONS, ContactSubmission } from "@/lib/blog-data";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function AdminDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"posts" | "new" | "inquiries">("posts");
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [inquiries, setInquiries] = useState<ContactSubmission[]>(CONTACT_SUBMISSIONS);

  // New post form state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("invisible text");
  const [featuredImage, setFeaturedImage] = useState("/images/Invisible-Text.jpg");
  const [status, setStatus] = useState<"published" | "draft">("published");

  useEffect(() => {
    // Basic auth check
    const auth = sessionStorage.getItem("admin_auth");
    if (!auth) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    sessionStorage.removeItem("admin_user");
    router.push("/admin/login");
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    const autoSlug = newTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setSlug(autoSlug);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      toast({ title: "Validation Error", description: "Title and content are required.", variant: "destructive" });
      return;
    }

    const newPost: BlogPost = {
      id: Date.now(),
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      content,
      metaTitle: `${title} — Invisible Text`,
      metaDescription: metaDescription || title,
      focusKeyword,
      featuredImage: featuredImage || "/images/Invisible-Text.jpg",
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setPosts([newPost, ...posts]);
    INITIAL_BLOG_POSTS.unshift(newPost);
    toast({ title: "Post Published!", description: `Post "${title}" has been saved.` });

    // Reset form
    setTitle("");
    setSlug("");
    setContent("");
    setMetaDescription("");
    setActiveTab("posts");
  };

  const handleDeletePost = (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== id));
      const idx = INITIAL_BLOG_POSTS.findIndex((p) => p.id === id);
      if (idx !== -1) INITIAL_BLOG_POSTS.splice(idx, 1);
      toast({ title: "Post Deleted", description: "The article was removed." });
    }
  };

  return (
    <div className="space-y-8 py-6 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#00a884] text-white">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Control Center</h1>
            <p className="text-xs text-slate-500">Manage blog posts, guides, and viewer contact messages</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/blog" target="_blank">
            <Button variant="outline" size="sm" className="border-slate-300">
              <Eye className="h-4 w-4 mr-1.5" /> View Live Blog
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-600 hover:bg-red-50">
            <LogOut className="h-4 w-4 mr-1.5" /> Sign Out
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab("posts")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "posts" ? "bg-[#00a884] text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          <FileText className="h-4 w-4" /> Articles ({posts.length})
        </button>

        <button
          onClick={() => setActiveTab("new")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "new" ? "bg-[#00a884] text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Plus className="h-4 w-4" /> Write New Article
        </button>

        <button
          onClick={() => setActiveTab("inquiries")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "inquiries" ? "bg-[#00a884] text-white shadow-sm" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Mail className="h-4 w-4" /> Inquiries ({inquiries.length})
        </button>
      </div>

      {/* Tab 1: Posts List */}
      {activeTab === "posts" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">All Published &amp; Draft Posts</h2>
            <Button onClick={() => setActiveTab("new")} size="sm" className="bg-[#00a884] text-white">
              <Plus className="h-4 w-4 mr-1.5" /> Create Article
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {posts.map((post) => (
              <Card key={post.id} className="p-4 bg-white border border-slate-200 hover:border-slate-300 transition-colors">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {post.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">slug: {post.slug}</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 hover:text-[#00a884]">
                      <Link href={`/blog/${post.slug}`} target="_blank">{post.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{post.metaDescription}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      <Button variant="outline" size="sm" className="border-slate-300">
                        <Eye className="h-3.5 w-3.5 mr-1" /> View
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeletePost(post.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: New Article Form */}
      {activeTab === "new" && (
        <Card className="p-6 sm:p-8 bg-white border border-slate-200 shadow-sm">
          <form onSubmit={handleCreatePost} className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Publish New Article</h2>
              <p className="text-xs text-slate-500">Write helpful guides and tips for invisible text users.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Article Title</label>
                <Input
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. How to Make Your TikTok Name Invisible"
                  required
                  className="h-11 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">URL Slug</label>
                  <Input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="how-to-make-tiktok-name-invisible"
                    required
                    className="h-10 font-mono text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Focus Keyword</label>
                  <Input
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    placeholder="e.g. invisible text tiktok"
                    className="h-10 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Meta Description (SEO)</label>
                <Input
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Brief summary for search engines (120-160 characters)"
                  className="h-10 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Featured Image URL</label>
                <Input
                  value={featuredImage}
                  onChange={(e) => setFeaturedImage(e.target.value)}
                  placeholder="/images/Invisible-Text.jpg"
                  className="h-10 text-sm"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 uppercase">Article Content (HTML / Text)</label>
                  <span className="text-[11px] text-slate-400">Supports HTML formatting: &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;</span>
                </div>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  placeholder="<p>Write your article content here...</p>"
                  className="font-mono text-sm"
                  required
                />
              </div>

              <div className="flex gap-4 items-center">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                  <input
                    type="radio"
                    name="status"
                    checked={status === "published"}
                    onChange={() => setStatus("published")}
                    className="text-[#00a884]"
                  />
                  <span>Publish Immediately</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                  <input
                    type="radio"
                    name="status"
                    checked={status === "draft"}
                    onChange={() => setStatus("draft")}
                    className="text-[#00a884]"
                  />
                  <span>Save as Draft</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" className="bg-[#00a884] hover:bg-[#008f70] text-white font-bold h-11 px-6">
                  Save &amp; Publish Article
                </Button>
                <Button type="button" variant="outline" onClick={() => setActiveTab("posts")} className="h-11">
                  Cancel
                </Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Tab 3: Contact Inquiries */}
      {activeTab === "inquiries" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">User Contact Messages</h2>

          {inquiries.length === 0 ? (
            <Card className="p-8 text-center text-slate-500 bg-white">
              No messages received yet.
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {inquiries.map((inq) => (
                <Card key={inq.id} className="p-5 bg-white border border-slate-200 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{inq.name}</h4>
                      <span className="text-xs text-[#00a884] font-medium">{inq.email}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {inq.message}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
