import {NextResponse} from "next/server";
import {timingSafeEqual} from "node:crypto";
import {z} from "zod";
import {hasSupabaseAdmin,supabaseAdmin} from "@/lib/supabase-admin";

export const dynamic="force-dynamic";
const decisionSchema=z.object({slug:z.string().min(1).max(100),status:z.enum(["published","rejected"])});

function isAuthorized(request:Request){
 const expected=process.env.PROMPTVERSE_MODERATION_TOKEN;
 const supplied=request.headers.get("authorization")?.replace(/^Bearer\s+/i,"");
 if(!expected||!supplied)return false;
 const a=Buffer.from(expected);
 const b=Buffer.from(supplied);
 return a.length===b.length&&timingSafeEqual(a,b);
}

export async function GET(request:Request){
 if(!isAuthorized(request))return NextResponse.json({error:"غير مصرح."},{status:401,headers:{"Cache-Control":"no-store"}});
 if(!hasSupabaseAdmin||!supabaseAdmin)return NextResponse.json({error:"خدمة قاعدة البيانات غير مهيأة."},{status:503});
 const {data,error}=await supabaseAdmin.from("prompts").select("id,slug,title,description,body,type,language,models,tags,created_at").eq("status","pending").order("created_at",{ascending:true}).limit(100);
 if(error)return NextResponse.json({error:"تعذر تحميل المساهمات."},{status:503});
 return NextResponse.json({prompts:data??[]},{headers:{"Cache-Control":"no-store"}});
}

export async function PATCH(request:Request){
 if(!isAuthorized(request))return NextResponse.json({error:"غير مصرح."},{status:401});
 if(!hasSupabaseAdmin||!supabaseAdmin)return NextResponse.json({error:"خدمة قاعدة البيانات غير مهيأة."},{status:503});
 let input:unknown;
 try{input=await request.json();}catch{return NextResponse.json({error:"صيغة البيانات غير صحيحة."},{status:400});}
 const parsed=decisionSchema.safeParse(input);
 if(!parsed.success)return NextResponse.json({error:"قرار المراجعة غير صحيح."},{status:400});
 const {data,error}=await supabaseAdmin.from("prompts").update({status:parsed.data.status,updated_at:new Date().toISOString()}).eq("slug",parsed.data.slug).eq("status","pending").select("slug,status").maybeSingle();
 if(error)return NextResponse.json({error:"تعذر تحديث حالة المساهمة."},{status:503});
 if(!data)return NextResponse.json({error:"المساهمة غير موجودة أو تمت مراجعتها مسبقاً."},{status:409});
 return NextResponse.json({prompt:data},{headers:{"Cache-Control":"no-store"}});
}
