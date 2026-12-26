import { NextResponse } from "next/server";
import { getAdminSupabase, ADMIN_COOKIE } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password || password.length > 256) {
      return NextResponse.json({ error: "Enter your administrator email and password." }, { status: 400 });
    }

    const supabase = getAdminSupabase();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session || !data.user) {
      return NextResponse.json({ error: "Sign-in failed. Check your details and try again." }, { status: 401 });
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut({ scope: "local" });
      return NextResponse.json({ error: "This account has not been authorised by the website administrator." }, { status: 403 });
    }

    const response = NextResponse.json({ ok: true, email: data.user.email });
    response.cookies.set(ADMIN_COOKIE, data.session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: Math.max(60, data.session.expires_in)
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Sign-in is not configured yet. Please try again later." }, { status: 503 });
  }
}
