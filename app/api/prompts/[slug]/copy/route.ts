import {NextResponse} from "next/server";
import {hasSupabase,supabase} from "@/lib/supabase";
export async function POST(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(hasSupabase&&supabase){const {error}=await supabase.rpc("increment_prompt_copies",{prompt_slug:slug});if(error)return NextResponse.json({ok:false});}
 return NextResponse.json({ok:true});
}
