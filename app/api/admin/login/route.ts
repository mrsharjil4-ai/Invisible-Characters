import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { identifier, password } = await req.json();

    // Default demo admin credentials or admin
    if (
      (identifier === "admin" || identifier === "admin@example.com") &&
      password === "admin123"
    ) {
      return NextResponse.json({
        success: true,
        user: { id: 1, username: "admin", email: "admin@example.com" },
        message: "Logged in successfully"
      });
    }

    // Also accept any username with password "admin123" or "password"
    if (password === "admin123" || password === "admin" || password === "password") {
      return NextResponse.json({
        success: true,
        user: { id: 1, username: identifier || "admin", email: `${identifier || "admin"}@example.com` },
        message: "Logged in successfully"
      });
    }

    return NextResponse.json({ message: "Invalid username or password. Hint: admin / admin123" }, { status: 401 });
  } catch {
    return NextResponse.json({ message: "Login failed" }, { status: 500 });
  }
}
