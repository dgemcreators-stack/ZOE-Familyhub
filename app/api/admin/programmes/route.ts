import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";
export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { data, error } = await auth.supabase
    .from("institutions")
    .select("id,institution_key,name,description,status,sort_order,updated_at")
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: "Institution directory could not be loaded. Check that the programmes SQL setup has been run." }, { status: 500 });
  return NextResponse.json({ institutions: data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 160) : "";
    const description = typeof body.description === "string" ? body.description.trim().slice(0, 1200) : "";
    if (!id || !name) {
      return NextResponse.json({ error: "Enter a valid institution name." }, { status: 400 });
    }
    const { data: existing, error: lookupError } = await auth.supabase.from("institutions")
      .select("institution_key").eq("id", id).maybeSingle();
    if (lookupError || !existing) return NextResponse.json({ error: "Institution record not found." }, { status: 404 });
    const status = existing.institution_key === "zesolam" ? "active" : "coming_soon";
    const { error } = await auth.supabase.from("institutions")
      .update({ name, description, status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) return NextResponse.json({ error: "Institution details could not be saved." }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
