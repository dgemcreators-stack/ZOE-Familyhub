import { getAdminSupabase } from "./admin";

export type PublicContentItem = { content_key: string; title: string; body: string };
export type PublicAnnouncement = { id: string; title: string; body: string; created_at: string };
export type PublicInstitution = { institution_key: string; name: string; description: string; status: "active" | "coming_soon"; sort_order: number };

export async function getPublicSiteContent() {
  try {
    const supabase = getAdminSupabase();
    const [{ data: content }, { data: announcements }, { data: institutions }] = await Promise.all([
      supabase.from("website_content").select("content_key,title,body"),
      supabase.from("announcements").select("id,title,body,created_at").eq("status", "published").order("created_at", { ascending: false }).limit(5),
      supabase.from("institutions").select("institution_key,name,description,status,sort_order").order("sort_order", { ascending: true })
    ]);
    return {
      content: (content || []) as PublicContentItem[],
      announcements: (announcements || []) as PublicAnnouncement[],
      institutions: (institutions || []) as PublicInstitution[]
    };
  } catch {
    return { content: [] as PublicContentItem[], announcements: [] as PublicAnnouncement[], institutions: [] as PublicInstitution[] };
  }
}

export function getContentText(items: PublicContentItem[], key: string, fallback: string) {
  const item = items.find((entry) => entry.content_key === key);
  return item?.body?.trim() || fallback;
}
