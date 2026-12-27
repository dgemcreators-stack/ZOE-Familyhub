import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";
export const runtime = "nodejs";
export async function GET(req: Request) {
 const a=await requireAdmin(); if(a.error)return a.error;
 const {searchParams}=new URL(req.url); const scope=searchParams.get("scope"); const key=searchParams.get("institution");
 let q=a.supabase.from("hub_posts").select("*").order("created_at",{ascending:false}).limit(200);
 if(scope==="homepage") q=q.eq("placement","homepage");
 if(scope==="institution" && key) q=q.eq("placement","institution").eq("institution_key",key);
 const {data,error}=await q; if(error)return NextResponse.json({error:"Posts could not be loaded. Run the CMS database setup."},{status:500});
 return NextResponse.json({posts:data});
}
export async function POST(req:Request) {
 const a=await requireAdmin(); if(a.error)return a.error;
 try { const b=await req.json(); const placement=b.placement==="homepage"?"homepage":"institution"; const key=placement==="institution"&&["zesolam","fellowship","ministry"].includes(b.institution_key)?b.institution_key:null;
 const title=typeof b.title==="string"?b.title.trim().slice(0,180):""; const body=typeof b.body==="string"?b.body.trim().slice(0,10000):""; const image_url=typeof b.image_url==="string"?b.image_url.slice(0,2000):"";
 if(placement==="institution"&&!key)return NextResponse.json({error:"Choose an institution."},{status:400});
 if(!title&&!body&&!image_url)return NextResponse.json({error:"Add text or an image before saving."},{status:400});
 const {data,error}=await a.supabase.from("hub_posts").insert({placement,institution_key:key,title,body,image_url,status:b.status==="published"?"published":"draft"}).select("*").single();
 if(error)return NextResponse.json({error:"Post could not be saved. Check CMS setup."},{status:500}); return NextResponse.json({post:data},{status:201});
 } catch{return NextResponse.json({error:"Invalid request."},{status:400});}
}
export async function PATCH(req:Request) {
 const a=await requireAdmin(); if(a.error)return a.error;
 try {const b=await req.json(); if(typeof b.id!=="string")return NextResponse.json({error:"Post not found."},{status:400});
 const update:Record<string,unknown>={updated_at:new Date().toISOString()};
 if(b.status==="draft"||b.status==="published")update.status=b.status;
 if(typeof b.title==="string")update.title=b.title.trim().slice(0,180);
 if(typeof b.body==="string")update.body=b.body.trim().slice(0,10000);
 const {error}=await a.supabase.from("hub_posts").update(update).eq("id",b.id); if(error)return NextResponse.json({error:"Post could not be updated."},{status:500}); return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Invalid request."},{status:400});}
}
export async function DELETE(req:Request) {
 const a=await requireAdmin(); if(a.error)return a.error;
 try{const b=await req.json();if(typeof b.id!=="string")return NextResponse.json({error:"Invalid post."},{status:400});const {error}=await a.supabase.from("hub_posts").delete().eq("id",b.id);if(error)return NextResponse.json({error:"Post could not be deleted."},{status:500});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Invalid request."},{status:400});}
}
