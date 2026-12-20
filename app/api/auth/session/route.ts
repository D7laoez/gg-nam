import {NextRequest,NextResponse} from "next/server";
import {verifyAdminSession} from "@/lib/admin-auth";

export const dynamic="force-dynamic";
export async function GET(request:NextRequest) {
  const session=verifyAdminSession(request);
  if(!session)return NextResponse.json({authenticated:false},{status:401,headers:{"Cache-Control":"no-store"}});
  return NextResponse.json({authenticated:true,login:session.login,expiresAt:session.exp},{headers:{"Cache-Control":"no-store"}});
}
