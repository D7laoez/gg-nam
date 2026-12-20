"use client";
import {useState} from "react";
import {Check,Copy,Share2} from "lucide-react";
export function CopyButton({text,slug}:{text:string;slug:string}){
 const [copied,setCopied]=useState(false);
 async function copy(){try{await navigator.clipboard.writeText(text);setCopied(true);fetch(`/api/prompts/${slug}/copy`,{method:"POST"}).catch(()=>undefined);window.setTimeout(()=>setCopied(false),1800);}catch{setCopied(false);}}
 return <button className="button button-primary copy-button" onClick={copy}>{copied?<Check size={16}/>:<Copy size={16}/ >}{copied?"تم النسخ":"نسخ البرومبت"}</button>;
}
export function ShareButton(){const [done,setDone]=useState(false);async function share(){try{await navigator.clipboard.writeText(window.location.href);setDone(true);window.setTimeout(()=>setDone(false),1600);}catch{setDone(false);}}return <button className="share-button" onClick={share}><Share2 size={13}/> {done?"تم نسخ الرابط":"نسخ رابط المشاركة"}</button>;}
