import "server-only";

import {createHmac,timingSafeEqual} from "node:crypto";
import type {NextRequest} from "next/server";

export const ADMIN_SESSION_COOKIE = "pv_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;

type AdminSession = { login:string; exp:number; iat:number };

function signingSecret() {
  return process.env.PROMPTVERSE_ADMIN_SESSION_SECRET || process.env.GITHUB_CLIENT_SECRET || "";
}

export function signAdminSession(login:string) {
  const secret=signingSecret();
  if(!secret) throw new Error("GitHub OAuth is not configured.");
  const now=Math.floor(Date.now()/1000);
  const payload:AdminSession={login,iat:now,exp:now+SESSION_SECONDS};
  const encoded=Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature=createHmac("sha256",secret).update(encoded).digest("base64url");
  return encoded+"."+signature;
}

export function verifyAdminSession(request:NextRequest) {
  const raw=request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const secret=signingSecret();
  if(!raw||!secret) return null;
  const parts=raw.split(".");
  if(parts.length!==2) return null;
  const [encoded,signature]=parts;
  const expected=createHmac("sha256",secret).update(encoded).digest();
  let supplied:Buffer;
  try{supplied=Buffer.from(signature,"base64url");}catch{return null;}
  if(expected.length!==supplied.length||!timingSafeEqual(expected,supplied))return null;
  try {
    const session=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as AdminSession;
    const allowed=(process.env.PROMPTVERSE_ADMIN_GITHUB_LOGIN||"D7laoez").trim().toLowerCase();
    if(session.login?.toLowerCase()!==allowed||!Number.isFinite(session.exp)||session.exp<=Math.floor(Date.now()/1000))return null;
    return session;
  } catch { return null; }
}

export function isSameOriginRequest(request:NextRequest) {
  const origin=request.headers.get("origin");
  const host=request.headers.get("x-forwarded-host")||request.headers.get("host");
  if(!origin||!host)return false;
  try {
    const parsed=new URL(origin);
    return parsed.host.toLowerCase()===host.toLowerCase() && (parsed.protocol==="https:" || parsed.hostname==="localhost");
  } catch { return false; }
}

export const ADMIN_SESSION_MAX_AGE=SESSION_SECONDS;
