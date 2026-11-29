import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CONTACT_SUBMISSIONS, ContactSubmission } from "@/lib/blog-data";

const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message must be 5000 characters or fewer."),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactPayloadSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid contact form input.";
      return NextResponse.json({ message: firstIssue }, { status: 400 });
    }

    const { name, email, message } = parsed.data;

    const newSub: ContactSubmission = {
      id: Date.now(),
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    };

    CONTACT_SUBMISSIONS.unshift(newSub);

    return NextResponse.json(
      {
        message: "Your message has been sent successfully! We will get back to you soon.",
        submission: { id: newSub.id, createdAt: newSub.createdAt },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ message: "Failed to submit contact form" }, { status: 500 });
  }
}
