import { createClient } from "@supabase/supabase-js";

export async function getPublicBranding() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return { logoUrl: "" };
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data } = await supabase.from("brand_settings").select("logo_url").eq("id", 1).maybeSingle();
    return { logoUrl: typeof data?.logo_url === "string" ? data.logo_url : "" };
  } catch {
    return { logoUrl: "" };
  }
}
