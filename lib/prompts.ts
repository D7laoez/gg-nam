import {demoPrompts,type Prompt} from "@/lib/demo-prompts";
import {hasSupabase,supabase} from "@/lib/supabase";

export async function getPrompts():Promise<Prompt[]> {
 if(!hasSupabase||!supabase)return demoPrompts;
 const {data,error}=await supabase.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at").eq("status","published").order("created_at",{ascending:false}).limit(24);
 if(error||!data)return [];
 return data.map(row=>({...row,createdAt:row.created_at})) as Prompt[];
}

export async function getPromptBySlug(slug:string):Promise<Prompt|null> {
 if(hasSupabase&&supabase){
  const {data,error}=await supabase.from("prompts").select("id,slug,title,description,body,type,language,models,tags,copies,likes,created_at").eq("slug",slug).eq("status","published").maybeSingle();
  if(error||!data)return null;
  return {...data,createdAt:data.created_at} as Prompt;
 }
 return demoPrompts.find(p=>p.slug===slug)??null;
}
