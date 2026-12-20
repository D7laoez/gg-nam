import {NextResponse} from "next/server";
import {createHmac} from "node:crypto";
import {hasSupabaseAdmin,supabaseAdmin} from "@/lib/supabase-admin";

export async function POST(request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(!/^[a-z0-9-]{1,100}$/.test(slug))return NextResponse.json({error:"معرّف البرومبت غير صحيح."},{status:400});
 const secret=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!hasSupabaseAdmin||!supabaseAdmin||!secret)return NextResponse.json({error:"عداد النسخ غير مهيأ."},{status:503});
 const forwarded=request.headers.get("x-vercel-forwarded-for")??request.headers.get("x-forwarded-for")??request.headers.get("x-real-ip");
 const ip=forwarded?.split(",")[0]?.trim();
 if(!ip)return NextResponse.json({error:"تعذر التحقق من مصدر الطلب."},{status:400});
 const visitorHash=createHmac("sha256",secret).update(ip).digest("hex");
 const {data,error}=await supabaseAdmin.rpc("record_prompt_copy",{p_slug:slug,p_visitor_hash:visitorHash});
 if(error)return NextResponse.json({error:"تعذر تسجيل النسخة."},{status:503});
 return NextResponse.json({counted:data===true});
}
