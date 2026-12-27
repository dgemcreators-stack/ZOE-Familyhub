import { getAdminSupabase } from "./admin";

export type PublicContentItem = { content_key: string; title: string; body: string };
export type PublicAnnouncement = { id: string; title: string; body: string; created_at: string };
export type PublicInstitution = { institution_key: string; name: string; description: string; status: "active" | "coming_soon"; sort_order: number };
export type PublicPost = { id:string; placement:"homepage"|"institution"; institution_key:string|null; title:string; body:string; image_url:string; status:"draft"|"published"; created_at:string };
export type PublicLecturer = { id:string; institution_key:string; full_name:string; role_title:string; bio:string; image_url:string; sort_order:number };

export async function getPublicSiteContent() {
  try {
    const supabase = getAdminSupabase();
    const [{ data: content }, { data: announcements }, { data: institutions }, { data: posts }, { data: lecturers }] = await Promise.all([
      supabase.from("website_content").select("content_key,title,body"),
      supabase.from("announcements").select("id,title,body,created_at").eq("status", "published").order("created_at", { ascending: false }).limit(5),
      supabase.from("institutions").select("institution_key,name,description,status,sort_order").order("sort_order", { ascending: true }),
      supabase.from("hub_posts").select("id,placement,institution_key,title,body,image_url,status,created_at").eq("status","published").order("created_at",{ascending:false}).limit(30),
      supabase.from("lecturers").select("id,institution_key,full_name,role_title,bio,image_url,sort_order").eq("status","published").order("sort_order")
    ]);
    return {
      content: (content || []) as PublicContentItem[],
      announcements: (announcements || []) as PublicAnnouncement[],
      institutions: (institutions || []) as PublicInstitution[],
      posts: (posts || []) as PublicPost[],
      lecturers: (lecturers || []) as PublicLecturer[]
    };
  } catch {
    return { content: [] as PublicContentItem[], announcements: [] as PublicAnnouncement[], institutions: [] as PublicInstitution[], posts: [] as PublicPost[], lecturers: [] as PublicLecturer[] };
  }
}

export function getContentText(items: PublicContentItem[], key: string, fallback: string) {
  const item = items.find((entry) => entry.content_key === key);
  return item?.body?.trim() || fallback;
}

export async function getPublicBranding() {
  try {
    const supabase = getAdminSupabase();
    const { data } = await supabase.from("brand_settings").select("logo_url").eq("id", 1).maybeSingle();
    return { logoUrl: typeof data?.logo_url === "string" ? data.logo_url : "" };
  } catch {
    return { logoUrl: "" };
  }
}
