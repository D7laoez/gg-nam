import "server-only";
import {createClient} from "@supabase/supabase-js";

const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey=process.env.SUPABASE_SERVICE_ROLE_KEY;

export const hasSupabaseAdmin=Boolean(url&&serviceRoleKey);
export const supabaseAdmin=hasSupabaseAdmin
 ? createClient(url!,serviceRoleKey!,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
 : null;
