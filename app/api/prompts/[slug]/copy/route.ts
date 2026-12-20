import {NextResponse} from "next/server";

// Copy counts stay disabled until a trusted server-side counter is configured.
// Never expose a SECURITY DEFINER counter RPC to anonymous browser requests.
export async function POST(){
 return NextResponse.json(
  {error:"عداد النسخ غير مفعّل حالياً. تقدر تنسخ نص البرومبت بدون تسجيل العداد."},
  {status:503}
 );
}
