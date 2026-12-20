import {NextRequest,NextResponse} from "next/server";
import {ADMIN_SESSION_COOKIE,isSameOriginRequest} from "@/lib/admin-auth";

export async function POST(request:NextRequest) {
  if(!isSameOriginRequest(request))return NextResponse.json({error:"طلب غير صالح."},{status:403});
  const response=NextResponse.json({ok:true});
  response.cookies.set(ADMIN_SESSION_COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:0});
  return response;
}
