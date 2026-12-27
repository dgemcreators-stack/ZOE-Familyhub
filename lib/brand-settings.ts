import { unstable_noStore as noStore } from "next/cache";
import { createClient } from "@supabase/supabase-js";

export async function getPublicBranding() {
  // The shared logo is changed from the admin dashboard. Do not bake this
  // value into statically generated HTML at build time; read it per request.
  noStore();
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return { logoUrl: "", offsetX: 0, offsetY: 0, scale: 1 };
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data } = await supabase.from("brand_settings").select("logo_url,logo_offset_x,logo_offset_y,logo_scale").eq("id", 1).maybeSingle();
    return { logoUrl: typeof data?.logo_url === "string" ? data.logo_url : "", offsetX: data?.logo_offset_x ?? 0, offsetY: data?.logo_offset_y ?? 0, scale: Number(data?.logo_scale ?? 1) };
  } catch {
    return { logoUrl: "", offsetX: 0, offsetY: 0, scale: 1 };
  }
}
