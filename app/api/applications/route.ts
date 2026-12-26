import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = clean(body.fullName, 120);
    const email = clean(body.email, 254).toLowerCase();
    const phone = clean(body.phone, 30);
    const country = clean(body.country, 80);
    const city = clean(body.city, 120);
    const education = clean(body.education, 1000);
    const motivation = clean(body.motivation, 2000);

    if (!full_name || !email || !phone || !country || motivation.length < 10) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    // Prefer the current Supabase secret key; retain compatibility with older projects.
    const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      return NextResponse.json({ error: "Online applications are not configured yet. Please contact the school directly." }, { status: 503 });
    }

    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await supabase.from("applications").insert({
      full_name, email, phone, country, city, education, motivation, institution: "ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE"
    }).select("reference").single();

    if (error) {
      console.error("Application insert failed:", error.message);
      return NextResponse.json({ error: "We could not save your application. Please try again later." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, reference: data.reference }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please check the form and try again." }, { status: 400 });
  }
}
