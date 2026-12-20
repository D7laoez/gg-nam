"use client";
import {useEffect,useRef,useState} from "react";
import Script from "next/script";

declare global {
 interface Window {
  turnstile?: {
   render:(container:HTMLElement,options:{sitekey:string;callback:(token:string)=>void;"expired-callback"?:()=>void;"error-callback"?:()=>void})=>string;
   remove?:(widgetId:string)=>void;\n   reset?:(widgetId:string)=>void;
  };
 }
}

export function TurnstileWidget({siteKey,onVerify,resetKey}:{siteKey:string;onVerify:(token:string)=>void;resetKey:number}){
 const container=useRef<HTMLDivElement>(null);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  if(!ready||!siteKey||!window.turnstile||!container.current)return;
  const id=window.turnstile.render(container.current,{
   sitekey:siteKey,
   callback:onVerify,
   "expired-callback":()=>onVerify(""),
   "error-callback":()=>onVerify("")
  });
  return ()=>window.turnstile?.remove?.(id);
 },[ready,siteKey,onVerify]);
 if(!siteKey)return <div className="form-note">حماية CAPTCHA غير مهيأة بعد؛ يلزم إعداد مفتاح Turnstile قبل تفعيل النشر.</div>;
 return <div className="turnstile-wrap"><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={()=>setReady(true)}/><div ref={container}/></div>;
}
