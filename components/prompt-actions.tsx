"use client";
import {useState} from "react";
import {Check,Copy} from "lucide-react";
export function CopyButton({text,slug}:{text:string;slug:string}){
 const [copied,setCopied]=useState(false);
 async function copy(){try{await navigator.clipboard.writeText(text);setCopied(true);fetch(`/api/prompts/${slug}/copy`,{method:"POST"}).catch(()=>undefined);window.setTimeout(()=>setCopied(false),1800);}catch{setCopied(false);}}
 return <button className="button button-primary copy-button" onClick={copy}>{copied?<Check size={16}/>:<Copy size={16}/ >}{copied?"تم النسخ":"نسخ البرومبت"}</button>;
}
