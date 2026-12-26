import { getAdminSupabase } from "./admin";

export type PublicContentItem = { content_key: string; title: string; body: string };
export type PublicAnnouncement = { id: string; title: string; body: string; created_at: string };

export async function getPublicSiteContent() {
  try {
    const supabase = getAdminSupabase();
    const [{ data: content }, { data: announcements }] = await Promise.all([
      supabase.from("website_content").select("content_key,title,body"),
      supabase.from("announcements").select("id,title,body,created_at").eq("status", "published").order("created_at", { ascending: false }).limit(5)
    ]);
    return {
      content: (content || []) as PublicContentItem[],
      announcements: (announcements || []) as PublicAnnouncement[]
    };
  } catch {
    return { content: [] as PublicContentItem[], announcements: [] as PublicAnnouncement[] };
  }
}

export function getContentText(items: PublicContentItem[], key: string, fallback: string) {
  const item = items.find((entry) => entry.content_key === key);
  return item?.body?.trim() || fallback;
}
