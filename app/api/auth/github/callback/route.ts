import {timingSafeEqual} from "node:crypto";
import {NextRequest,NextResponse} from "next/server";
import {ADMIN_SESSION_COOKIE,ADMIN_SESSION_MAX_AGE,signAdminSession} from "@/lib/admin-auth";

export const runtime="nodejs";

function safeEqual(left:string,right:string) {
  const a=Buffer.from(left),b=Buffer.from(right);
  return a.length===b.length&&timingSafeEqual(a,b);
}

export async function GET(request:NextRequest) {
  const url=new URL(request.url);
  const code=url.searchParams.get("code");
  const state=url.searchParams.get("state")||"";
  const stored=request.cookies.get("pv_github_oauth_state")?.value||"";
  const clientId=process.env.GITHUB_CLIENT_ID;
  const clientSecret=process.env.GITHUB_CLIENT_SECRET;
  const allowed=(process.env.PROMPTVERSE_ADMIN_GITHUB_LOGIN||"D7laoez").trim().toLowerCase();
  const fail=(reason:string)=> {
    const response=NextResponse.redirect(new URL("/admin?auth="+encodeURIComponent(reason),request.url));
    response.cookies.set("pv_github_oauth_state","",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/api/auth/github/callback",maxAge:0});
    return response;
  };

  if(!code||!stored||!safeEqual(state,stored)||!clientId||!clientSecret)return fail("oauth-check");
  try {
    const callback=new URL("/api/auth/github/callback",request.url).toString();
    const tokenResponse=await fetch("https://github.com/login/oauth/access_token",{
      method:"POST",
      headers:{Accept:"application/json","Content-Type":"application/json"},
      body:JSON.stringify({client_id:clientId,client_secret:clientSecret,code,redirect_uri:callback,state}),
      cache:"no-store"
    });
    if(!tokenResponse.ok)return fail("oauth-token");
    const tokenData=await tokenResponse.json() as {access_token?:string,error?:string};
    if(!tokenData.access_token)return fail("oauth-token");
    const userResponse=await fetch("https://api.github.com/user",{
      headers:{Authorization:"Bearer "+tokenData.access_token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"PROMPTVERSE"},
      cache:"no-store"
    });
    if(!userResponse.ok)return fail("github-user");
    const user=await userResponse.json() as {login?:string};
    const login=(user.login||"").toLowerCase();
    if(!login||login!==allowed)return fail("not-allowed");
    const session=signAdminSession(user.login!);
    const response=NextResponse.redirect(new URL("/admin?auth=success",request.url));
    response.cookies.set("pv_github_oauth_state","",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/api/auth/github/callback",maxAge:0});
    response.cookies.set(ADMIN_SESSION_COOKIE,session,{
      httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",
      path:"/",maxAge:ADMIN_SESSION_MAX_AGE
    });
    return response;
  } catch {
    return fail("oauth-error");
  }
}
