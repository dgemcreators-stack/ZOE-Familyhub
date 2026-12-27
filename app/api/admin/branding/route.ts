import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const a = await requireAdmin();
  if (a.error) return a.error;
  const { data, error } = await a.supabase.from("brand_settings").select("logo_url,updated_at").eq("id", 1).maybeSingle();
  if (error) return NextResponse.json({ error: "Brand settings could not be loaded. Run the branding setup in Supabase." }, { status: 500 });
  return NextResponse.json({ logoUrl: data?.logo_url || "" });
}

export async function PATCH(req: Request) {
  const a = await requireAdmin();
  if (a.error) return a.error;
  try {
    const body = await req.json();
    const logoUrl = typeof body.logoUrl === "string" ? body.logoUrl.trim().slice(0, 2000) : "";
    if (logoUrl && (!logoUrl.startsWith("https://") || !logoUrl.includes("/storage/v1/object/public/hub-media/"))) {
      return NextResponse.json({ error: "Choose a logo uploaded to the website media library." }, { status: 400 });
    }
    const { error } = await a.supabase.from("brand_settings").upsert({ id: 1, logo_url: logoUrl, updated_at: new Date().toISOString() }, { onConflict: "id" });
    if (error) return NextResponse.json({ error: "Logo setting could not be saved. Check that the branding SQL setup has been run." }, { status: 500 });
    return NextResponse.json({ ok: true, logoUrl });
  } catch {
    return NextResponse.json({ error: "Invalid branding request." }, { status: 400 });
  }
}
