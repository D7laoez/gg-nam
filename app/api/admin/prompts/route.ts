import {NextRequest,NextResponse} from "next/server";
import {randomUUID} from "node:crypto";
import {z} from "zod";
import {hasSupabaseAdmin,supabaseAdmin} from "@/lib/supabase-admin";
import {isSameOriginRequest,verifyAdminSession} from "@/lib/admin-auth";

export const dynamic="force-dynamic";
export const runtime="nodejs";

const promptSchema=z.object({
 title:z.string().trim().min(4).max(90),
 description:z.string().trim().min(12).max(280),
 body:z.string().trim().min(20).max(20000),
 type:z.enum(["text","image","video","audio","code","business","other"]),
 language:z.enum(["ar","en","mixed"]).default("en"),
 models:z.array(z.string().trim().min(1).max(40)).min(1).max(12),
 tags:z.array(z.string().trim().min(1).max(32)).max(12),
 image_url:z.string().url().max(2000).optional().or(z.literal("")),
 source_url:z.string().url().max(2000).optional().or(z.literal("")),
 source_license:z.string().max(80).optional(),
 source_name:z.string().max(120).optional(),
 status:z.enum(["pending","published"]).default("published"),
 is_featured:z.boolean().default(false)
});
const patchSchema=z.object({
 slug:z.string().min(1).max(120),
 updates:z.object({
  title:z.string().trim().min(4).max(90).optional(),
  description:z.string().trim().min(12).max(280).optional(),
  body:z.string().trim().min(20).max(20000).optional(),
  status:z.enum(["pending","published","hidden","rejected"]).optional(),
  is_featured:z.boolean().optional(),
  type:z.enum(["text","image","video","audio","code","business","other"]).optional(),
  language:z.enum(["ar","en","mixed"]).optional(),
  models:z.array(z.string().trim().min(1).max(40)).min(1).max(12).optional(),
  tags:z.array(z.string().trim().min(1).max(32)).max(12).optional(),
  image_url:z.string().url().max(2000).nullable().optional(),
  source_url:z.string().url().max(2000).nullable().optional(),
  source_license:z.string().max(80).nullable().optional(),
  source_name:z.string().max(120).nullable().optional()
 }).refine(value=>Object.keys(value).length>0)
});

function requireAdmin(request:NextRequest) {
 if(!verifyAdminSession(request))return NextResponse.json({error:"سجّل الدخول بحساب GitHub المصرّح أولاً."},{status:401,headers:{"Cache-Control":"no-store"}});
 if(!hasSupabaseAdmin||!supabaseAdmin)return NextResponse.json({error:"قاعدة البيانات الإدارية غير مهيأة."},{status:503});
 return null;
}

export async function GET(request:NextRequest) {
 const denied=requireAdmin(request);if(denied)return denied;
 const query=supabaseAdmin!.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at,image_url,source_url,source_license,source_name,is_featured,status").order("is_featured",{ascending:false}).order("created_at",{ascending:false}).limit(250);
 const {data,error}=await query;
 if(error)return NextResponse.json({error:"تعذر تحميل البرومبتات."},{status:503});
 const prompts=data??[];
 return NextResponse.json({prompts,stats:{
  all:prompts.length,
  pending:prompts.filter(p=>p.status==="pending").length,
  published:prompts.filter(p=>p.status==="published").length,
  featured:prompts.filter(p=>p.is_featured).length
 }},{headers:{"Cache-Control":"no-store"}});
}

export async function POST(request:NextRequest) {
 const denied=requireAdmin(request);if(denied)return denied;
 if(!isSameOriginRequest(request))return NextResponse.json({error:"طلب غير صالح."},{status:403});
 let raw:unknown;try{raw=await request.json();}catch{return NextResponse.json({error:"صيغة البيانات غير صحيحة."},{status:400});}
 const parsed=promptSchema.safeParse(raw);
 if(!parsed.success)return NextResponse.json({error:"راجع العنوان والوصف والنص والنماذج."},{status:400});
 const input=parsed.data;
 const base=input.title.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,72)||"prompt";
 const slug=base+"-"+randomUUID().slice(0,8);
 const {data,error}=await supabaseAdmin!.from("prompts").insert({
  slug,title:input.title,description:input.description,body:input.body,type:input.type,
  language:input.language,models:input.models,tags:input.tags,
  image_url:input.image_url||null,source_url:input.source_url||null,
  source_license:input.source_license||null,source_name:input.source_name||null,
  is_featured:input.is_featured,status:input.status
 }).select("id,slug,title,status").single();
 if(error)return NextResponse.json({error:"لم نتمكن من حفظ البرومبت."},{status:503});
 return NextResponse.json({prompt:data},{status:201});
}

export async function PATCH(request:NextRequest) {
 const denied=requireAdmin(request);if(denied)return denied;
 if(!isSameOriginRequest(request))return NextResponse.json({error:"طلب غير صالح."},{status:403});
 let raw:unknown;try{raw=await request.json();}catch{return NextResponse.json({error:"صيغة البيانات غير صحيحة."},{status:400});}
 const parsed=patchSchema.safeParse(raw);
 if(!parsed.success)return NextResponse.json({error:"البيانات المطلوبة غير صحيحة."},{status:400});
 const {slug,updates}=parsed.data;
 const {data,error}=await supabaseAdmin!.from("prompts").update({...updates,updated_at:new Date().toISOString()}).eq("slug",slug).select("id,slug,title,status,is_featured").maybeSingle();
 if(error)return NextResponse.json({error:"تعذر تحديث البرومبت."},{status:503});
 if(!data)return NextResponse.json({error:"البرومبت غير موجود."},{status:404});
 return NextResponse.json({prompt:data},{headers:{"Cache-Control":"no-store"}});
}

export async function DELETE(request:NextRequest) {
 const denied=requireAdmin(request);if(denied)return denied;
 if(!isSameOriginRequest(request))return NextResponse.json({error:"طلب غير صالح."},{status:403});
 let raw:unknown;try{raw=await request.json();}catch{return NextResponse.json({error:"صيغة البيانات غير صحيحة."},{status:400});}
 const slug=z.string().min(1).max(120).safeParse((raw as {slug?:unknown})?.slug);
 if(!slug.success)return NextResponse.json({error:"معرّف البرومبت غير صحيح."},{status:400});
 const {data,error}=await supabaseAdmin!.from("prompts").delete().eq("slug",slug.data).select("slug").maybeSingle();
 if(error)return NextResponse.json({error:"تعذر حذف البرومبت."},{status:503});
 if(!data)return NextResponse.json({error:"البرومبت غير موجود."},{status:404});
 return NextResponse.json({deleted:true,slug:data.slug});
}
