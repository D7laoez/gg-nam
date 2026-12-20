import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {createHash,randomBytes} from "node:crypto";
import {hasSupabase,supabase} from "@/lib/supabase";
import {demoPrompts} from "@/lib/demo-prompts";
const schema=z.object({
 title:z.string().trim().min(4).max(90),description:z.string().trim().min(12).max(280),
 body:z.string().trim().min(20).max(20000),type:z.enum(["text","image","video","audio","code","business","other"]),
 language:z.enum(["ar","en","mixed"]),models:z.array(z.string().trim().min(1).max(60)).min(1).max(12),
 tags:z.array(z.string().trim().min(1).max(30)).max(12)
});
function slugify(value:string){const base=value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\u0600-\u06ff]+/g,"-").replace(/^-|-$/g,"").slice(0,65);return base||"prompt";}
export async function GET(){
 if(!hasSupabase||!supabase)return NextResponse.json({prompts:demoPrompts,mode:"demo"});
 const {data,error}=await supabase.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at").eq("status","published").order("created_at",{ascending:false}).limit(100);
 if(error)return NextResponse.json({prompts:demoPrompts,mode:"demo"});
 return NextResponse.json({prompts:(data??[]).map(row=>({...row,createdAt:row.created_at})),mode:"live"});
}
export async function POST(request:NextRequest){
 if(!hasSupabase||!supabase)return NextResponse.json({error:"النشر العام غير مفعّل بعد. أضف إعدادات Supabase وشغّل ملف migration."},{status:503});
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"تحقق من الحقول المطلوبة ونص البرومبت."},{status:400});
 const claimToken=randomBytes(24).toString("base64url");
 const claimHash=createHash("sha256").update(claimToken).digest("hex");
 const slug=`${slugify(parsed.data.title)}-${randomBytes(3).toString("hex")}`;
 const {data,error}=await supabase.from("prompts").insert({...parsed.data,slug,status:"published",owner_id:null,anonymous_claim_hash:claimHash}).select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at").single();
 if(error)return NextResponse.json({error:"تعذر حفظ البرومبت. تأكد من تطبيق إعدادات قاعدة البيانات."},{status:500});
 return NextResponse.json({prompt:{...data,createdAt:data.created_at},claimToken},{status:201});
}
