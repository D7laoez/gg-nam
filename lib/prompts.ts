import {demoPrompts,type Prompt} from "@/lib/demo-prompts";
import {hasSupabase,supabase} from "@/lib/supabase";

const promptColumns="id,slug,title,description,body,type,language,models,tags,copies,likes,created_at,image_url,source_url,source_license,source_name,is_featured";

function mapPrompt(row:Record<string,unknown>):Prompt {
 return {
  ...(row as unknown as Prompt),
  createdAt:String(row.created_at??new Date().toISOString()),
  imageUrl:(row.image_url as string|null)??null,
  sourceUrl:(row.source_url as string|null)??null,
  sourceLicense:(row.source_license as string|null)??null,
  sourceName:(row.source_name as string|null)??null,
  isFeatured:row.is_featured===true
 };
}

export async function getPrompts():Promise<Prompt[]> {
 if(!hasSupabase||!supabase)return demoPrompts;
 const {data,error}=await supabase.from("prompts").select(promptColumns).eq("status","published")
  .order("is_featured",{ascending:false}).order("created_at",{ascending:false}).limit(200);
 if(error||!data)return [];
 return data.map(row=>mapPrompt(row as unknown as Record<string,unknown>));
}

export async function getPromptBySlug(slug:string):Promise<Prompt|null> {
 if(hasSupabase&&supabase){
  const {data,error}=await supabase.from("prompts").select(promptColumns).eq("slug",slug).eq("status","published").maybeSingle();
  if(error||!data)return null;
  return mapPrompt(data as unknown as Record<string,unknown>);
 }
 return demoPrompts.find(p=>p.slug===slug)??null;
}
