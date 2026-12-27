import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const a = await requireAdmin();
  if (a.error) return a.error;
  const { data, error } = await a.supabase.from("brand_settings").select("logo_url,logo_offset_x,logo_offset_y,logo_scale,updated_at").eq("id", 1).maybeSingle();
  if (error) return NextResponse.json({ error: "Brand settings could not be loaded. Run the branding setup in Supabase." }, { status: 500 });
  return NextResponse.json({ logoUrl: data?.logo_url || "", offsetX: data?.logo_offset_x ?? 0, offsetY: data?.logo_offset_y ?? 0, scale: Number(data?.logo_scale ?? 1) });
}

export async function PATCH(req: Request) {
  const a = await requireAdmin();
  if (a.error) return a.error;
  try {
    const body = await req.json();
    const logoUrl = typeof body.logoUrl === "string" ? body.logoUrl.trim().slice(0, 2000) : undefined;
    const offsetX = Number.isFinite(body.offsetX) ? Math.max(-40, Math.min(40, Math.round(body.offsetX))) : undefined;
    const offsetY = Number.isFinite(body.offsetY) ? Math.max(-40, Math.min(40, Math.round(body.offsetY))) : undefined;
    const scale = Number.isFinite(body.scale) ? Math.max(0.5, Math.min(2.5, Math.round(body.scale * 100) / 100)) : undefined;
    if (logoUrl && (!logoUrl.startsWith("https://") || !logoUrl.includes("/storage/v1/object/public/hub-media/"))) {
      return NextResponse.json({ error: "Choose a logo uploaded to the website media library." }, { status: 400 });
    }
    const update: Record<string, unknown> = { id: 1, updated_at: new Date().toISOString() };
    if (logoUrl !== undefined) update.logo_url = logoUrl;
    if (offsetX !== undefined) update.logo_offset_x = offsetX;
    if (offsetY !== undefined) update.logo_offset_y = offsetY;
    if (scale !== undefined) update.logo_scale = scale;
    const { error } = await a.supabase.from("brand_settings").upsert(update, { onConflict: "id" });
    if (error) return NextResponse.json({ error: "Logo setting could not be saved. Check that the branding SQL setup has been run." }, { status: 500 });
    return NextResponse.json({ ok: true, logoUrl: logoUrl ?? undefined, offsetX: offsetX ?? undefined, offsetY: offsetY ?? undefined, scale: scale ?? undefined });
  } catch {
    return NextResponse.json({ error: "Invalid branding request." }, { status: 400 });
  }
}
