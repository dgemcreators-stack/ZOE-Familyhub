import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin";
export const runtime="nodejs";
export async function POST(req:Request){
 const a=await requireAdmin();if(a.error)return a.error;
 try{
  const form=await req.formData();const file=form.get("file");
  if(!(file instanceof File))return NextResponse.json({error:"Choose an image file."},{status:400});
  if(!["image/jpeg","image/png","image/webp"].includes(file.type))return NextResponse.json({error:"Use JPG, PNG or WebP images."},{status:400});
  if(file.size>8*1024*1024)return NextResponse.json({error:"Image must be 8 MB or smaller."},{status:400});
  const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
  const path=`${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const {error}=await a.supabase.storage.from("hub-media").upload(path,file,{contentType:file.type,upsert:false});
  if(error)return NextResponse.json({error:"Image upload failed. Run the CMS storage setup in Supabase."},{status:500});
  const {data}=a.supabase.storage.from("hub-media").getPublicUrl(path);
  return NextResponse.json({url:data.publicUrl});
 }catch{return NextResponse.json({error:"Image could not be uploaded."},{status:500});}
}
