import { NextRequest, NextResponse } from "next/server";
import { INITIAL_BLOG_POSTS, BlogPost } from "@/lib/blog-data";

// Shared in-memory list for live additions during dev
let blogPostsList: BlogPost[] = [...INITIAL_BLOG_POSTS];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "published";

  const posts = blogPostsList
    .filter((p) => status === "all" || p.status === status)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.title || !data.content) {
      return NextResponse.json({ message: "Title and content are required." }, { status: 400 });
    }

    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const newPost: BlogPost = {
      id: Date.now(),
      title: data.title,
      slug,
      content: data.content,
      metaTitle: data.metaTitle || data.title,
      metaDescription: data.metaDescription || data.title,
      focusKeyword: data.focusKeyword || "invisible text",
      featuredImage: data.featuredImage || "/images/Invisible-Text.jpg",
      status: data.status || "published",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    blogPostsList.unshift(newPost);
    return NextResponse.json(newPost, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || "Failed to create post" }, { status: 500 });
  }
}
