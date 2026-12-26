import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { data, error } = await auth.supabase.from("contact_enquiries").select("id, full_name, email, message, status, created_at").order("created_at", { ascending: false }).limit(200);
  if (error) return NextResponse.json({ error: "Contact enquiries could not be loaded." }, { status: 500 });
  return NextResponse.json({ enquiries: data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    const status = typeof body.status === "string" ? body.status : "";
    if (!id || !["new", "read", "replied", "closed"].includes(status)) return NextResponse.json({ error: "Invalid enquiry update." }, { status: 400 });
    const { error } = await auth.supabase.from("contact_enquiries").update({ status }).eq("id", id);
    if (error) return NextResponse.json({ error: "Enquiry status could not be updated." }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
