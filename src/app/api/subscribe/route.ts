import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { email, name } = await req.json();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }

  const supabase = createServerClient();
  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert([{ email: email.toLowerCase().trim(), name: name?.trim() || null }]);

  if (error) {
    console.error("[subscribe] Supabase error:", error.code, error.message);
    if (error.code === "23505") {
      return NextResponse.json({ error: "You're already subscribed!" }, { status: 409 });
    }
    // Temporary: return actual error so we can diagnose
    return NextResponse.json(
      { error: `DB error: ${error.message} (code: ${error.code ?? "none"})` },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
