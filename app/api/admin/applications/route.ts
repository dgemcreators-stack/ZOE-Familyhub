import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { data, error } = await auth.supabase.from("applications").select("id, reference, institution, full_name, email, phone, country, city, education, motivation, status, created_at").order("created_at", { ascending: false }).limit(200);
  if (error) return NextResponse.json({ error: "Applications could not be loaded." }, { status: 500 });
  return NextResponse.json({ applications: data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    const status = typeof body.status === "string" ? body.status : "";
    const allowed = ["received", "reviewing", "contacted", "accepted", "declined"];
    if (!id || !allowed.includes(status)) return NextResponse.json({ error: "Invalid application update." }, { status: 400 });
    const { error } = await auth.supabase.from("applications").update({ status }).eq("id", id);
    if (error) return NextResponse.json({ error: "Application status could not be updated." }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
