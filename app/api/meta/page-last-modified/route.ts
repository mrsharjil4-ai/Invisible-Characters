import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_PAGE_FILES: Record<string, string> = {
  "privacy-policy": "app/privacy-policy/page.tsx",
  terms: "app/terms-and-conditions/page.tsx",
  "terms-and-conditions": "app/terms-and-conditions/page.tsx",
  disclaimer: "app/disclaimer/page.tsx",
};

export async function GET(request: NextRequest) {
  const page = request.nextUrl.searchParams.get("page") || "";
  const relativeFile = ALLOWED_PAGE_FILES[page];

  if (!relativeFile) {
    return NextResponse.json({ error: "Invalid page parameter" }, { status: 400 });
  }

  try {
    const absolutePath = path.join(/*turbopackIgnore: true*/ process.cwd(), relativeFile);
    const stats = fs.statSync(absolutePath);
    return NextResponse.json({
      page,
      lastModified: stats.mtime.toISOString(),
    });
  } catch {
    return NextResponse.json({
      page,
      lastModified: new Date().toISOString(),
    });
  }
}
