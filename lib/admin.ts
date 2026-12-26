import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE = "zoe_admin_access_token";

export function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Server Supabase configuration is missing.");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return { error: NextResponse.json({ error: "Please sign in." }, { status: 401 }) };

  const supabase = getAdminSupabase();
  const { data: authData, error: authError } = await supabase.auth.getUser(token);
  if (authError || !authData.user) {
    return { error: NextResponse.json({ error: "Your session has expired. Please sign in again." }, { status: 401 }) };
  }

  const { data: admin, error } = await supabase
    .from("admin_users")
    .select("user_id, role")
    .eq("user_id", authData.user.id)
    .maybeSingle();

  if (error || !admin) {
    return { error: NextResponse.json({ error: "This account is not authorised for administration." }, { status: 403 }) };
  }
  return { supabase, user: authData.user, admin };
}
