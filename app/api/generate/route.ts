import { NextRequest, NextResponse } from "next/server";
import { generateInvisibleText, InvisibleCharType } from "@/lib/generator";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const length = parseInt(String(body?.length)) || 1;
    const type = (body?.type as InvisibleCharType) || 'hangul';

    const text = generateInvisibleText(length, type);
    const charCount = text.length;

    return NextResponse.json({
      text,
      length: charCount,
      type,
      message: `${charCount} invisible character${charCount === 1 ? "" : "s"} generated successfully.`
    });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || "Failed to generate text" }, { status: 400 });
  }
}
