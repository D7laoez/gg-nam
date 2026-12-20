import {randomBytes} from "node:crypto";
import {NextRequest,NextResponse} from "next/server";

export const runtime="nodejs";

export async function GET(request:NextRequest) {
  const clientId=process.env.GITHUB_CLIENT_ID;
  const clientSecret=process.env.GITHUB_CLIENT_SECRET;
  if(!clientId||!clientSecret) {
    return NextResponse.redirect(new URL("/admin?auth=not-configured",request.url));
  }
  const state=randomBytes(24).toString("hex");
  const callback=new URL("/api/auth/github/callback",request.url).toString();
  const authorize=new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id",clientId);
  authorize.searchParams.set("redirect_uri",callback);
  authorize.searchParams.set("scope","read:user");
  authorize.searchParams.set("state",state);
  const response=NextResponse.redirect(authorize);
  response.cookies.set("pv_github_oauth_state",state,{
    httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",
    path:"/api/auth/github/callback",maxAge:600
  });
  return response;
}
