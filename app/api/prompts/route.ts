import {NextResponse} from "next/server";
import {createHash,createHmac,randomBytes,randomUUID} from "node:crypto";
import {z} from "zod";
import {hasSupabase,supabase} from "@/lib/supabase";
import {hasSupabaseAdmin,supabaseAdmin} from "@/lib/supabase-admin";
import {demoPrompts} from "@/lib/demo-prompts";

const publishSchema=z.object({
 title:z.string().trim().min(4).max(90),
 description:z.string().trim().min(12).max(280),
 body:z.string().trim().min(20).max(20000),
 type:z.enum(["text","image","video","audio","code","business","other"]),
 language:z.enum(["ar","en","mixed"]),
 models:z.array(z.string().trim().min(1).max(40)).min(1).max(12),
 tags:z.array(z.string().trim().min(1).max(32)).max(12),
 turnstileToken:z.string().min(1).max(2048)
});

async function verifyTurnstile(token:string,ip:string,secret:string){
 const body=new URLSearchParams({secret,response:token,remoteip:ip});
 const response=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body,cache:"no-store"});
 if(!response.ok)return false;
 const result=await response.json() as {success?:boolean};
 return result.success===true;
}

export async function GET(){
 if(!hasSupabase||!supabase)return NextResponse.json({prompts:demoPrompts,mode:"demo"});
 const {data,error}=await supabase.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at,image_url,source_url,source_license,source_name,is_featured").eq("status","published").order("is_featured",{ascending:false}).order("created_at",{ascending:false}).limit(200);
 if(error)return NextResponse.json({prompts:[],mode:"error",error:"تعذر تحميل المكتبة حالياً."},{status:503});
 return NextResponse.json({prompts:(data??[]).map(row=>({
  ...row,createdAt:row.created_at,imageUrl:row.image_url,sourceUrl:row.source_url,
  sourceLicense:row.source_license,sourceName:row.source_name,isFeatured:row.is_featured
 })),mode:"live"},{headers:{"Cache-Control":"no-store"}});
}

export async function POST(request:Request){
 const turnstileSecret=process.env.TURNSTILE_SECRET_KEY;
 const hashSecret=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!hasSupabaseAdmin||!supabaseAdmin||!turnstileSecret||!hashSecret){
  return NextResponse.json({error:"خدمة النشر غير مهيأة بعد. حاول لاحقاً."},{status:503});
 }

 const forwarded=request.headers.get("x-vercel-forwarded-for")??request.headers.get("x-forwarded-for")??request.headers.get("x-real-ip");
 const ip=forwarded?.split(",")[0]?.trim();
 if(!ip)return NextResponse.json({error:"تعذر التحقق من مصدر الطلب."},{status:400});

 const raw=await request.text();
 if(raw.length>26000)return NextResponse.json({error:"حجم الطلب أكبر من المسموح."},{status:413});
 let input:unknown;
 try{input=JSON.parse(raw);}catch{return NextResponse.json({error:"صيغة البيانات غير صحيحة."},{status:400});}
 const parsed=publishSchema.safeParse(input);
 if(!parsed.success)return NextResponse.json({error:"تأكد من إكمال الحقول بالشكل الصحيح."},{status:400});

 try{
  const captchaOk=await verifyTurnstile(parsed.data.turnstileToken,ip,turnstileSecret);
  if(!captchaOk)return NextResponse.json({error:"فشل التحقق الأمني. أعد المحاولة."},{status:403});

  const ipHash=createHmac("sha256",hashSecret).update(ip).digest("hex");
  const {data:allowed,error:limitError}=await supabaseAdmin.rpc("consume_prompt_publish_limit",{p_ip_hash:ipHash});
  if(limitError)return NextResponse.json({error:"تعذر التحقق من حد النشر حالياً."},{status:503});
  if(allowed!==true)return NextResponse.json({error:"وصلت إلى حد النشر المسموح: 5 مساهمات خلال 24 ساعة."},{status:429});

  const claimToken=randomBytes(32).toString("base64url");
  const claimHash=createHash("sha256").update(claimToken).digest("hex");
  const slug=`prompt-${randomUUID().slice(0,8)}`;
  const {data,error}=await supabaseAdmin.from("prompts").insert({
   slug,
   title:parsed.data.title,
   description:parsed.data.description,
   body:parsed.data.body,
   type:parsed.data.type,
   language:parsed.data.language,
   models:parsed.data.models,
   tags:parsed.data.tags,
   status:"pending",
   anonymous_claim_hash:claimHash
  }).select("slug").single();
  if(error||!data)return NextResponse.json({error:"تعذر حفظ المساهمة. حاول لاحقاً."},{status:503});
  return NextResponse.json({prompt:{slug:data.slug,status:"pending"},claimToken},{status:201});
 }catch{
  return NextResponse.json({error:"حدث خطأ أثناء إرسال المساهمة."},{status:500});
 }
}
