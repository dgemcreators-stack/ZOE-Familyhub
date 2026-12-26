import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const [all, reviewing, accepted, enquiries] = await Promise.all([
    auth.supabase.from("applications").select("id", { count: "exact", head: true }),
    auth.supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "reviewing"),
    auth.supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "accepted"),
    auth.supabase.from("contact_enquiries").select("id", { count: "exact", head: true }).eq("status", "new")
  ]);
  if (all.error || reviewing.error || accepted.error || enquiries.error) {
    return NextResponse.json({ error: "Dashboard statistics could not be loaded." }, { status: 500 });
  }
  return NextResponse.json({ stats: {
    applications: all.count ?? 0,
    reviewing: reviewing.count ?? 0,
    accepted: accepted.count ?? 0,
    enquiries: enquiries.count ?? 0
  } });
}
