import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/admin";

export const runtime = "nodejs";

export async function GET() {
  const result = await requireAdmin();
  if (result.error) return result.error;
  return NextResponse.json({ ok: true, email: result.user.email, role: result.admin.role });
}
