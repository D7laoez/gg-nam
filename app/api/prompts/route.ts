import {NextResponse} from "next/server";
import {hasSupabase,supabase} from "@/lib/supabase";
import {demoPrompts} from "@/lib/demo-prompts";

export async function GET(){
 if(!hasSupabase||!supabase)return NextResponse.json({prompts:demoPrompts,mode:"demo"});
 const {data,error}=await supabase.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at").eq("status","published").order("created_at",{ascending:false}).limit(100);
 if(error)return NextResponse.json({prompts:[],mode:"error",error:"تعذر تحميل المكتبة حالياً."},{status:503});
 return NextResponse.json({prompts:(data??[]).map(row=>({...row,createdAt:row.created_at})),mode:"live"});
}

export async function POST(){
 return NextResponse.json(
  {error:"النشر متوقف مؤقتاً لحماية المكتبة. سيتم تفعيله بعد إضافة CAPTCHA وتحديد معدل الطلبات على الخادم."},
  {status:503}
 );
}
