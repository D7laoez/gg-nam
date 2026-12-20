"use client";
import {useState} from "react";
import {Check,LockKeyhole,RefreshCw,X} from "lucide-react";

type PendingPrompt={id:string;slug:string;title:string;description:string;body:string;type:string;language:string;models:string[];tags:string[];created_at:string};

export default function ModerationPage(){
 const [token,setToken]=useState("");
 const [prompts,setPrompts]=useState<PendingPrompt[]>([]);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [loaded,setLoaded]=useState(false);

 async function load(){
  if(!token.trim()){setError("أدخل رمز الإدارة أولاً.");return;}
  setBusy(true);setError("");
  try{
   const response=await fetch("/api/admin/prompts",{headers:{Authorization:`Bearer ${token}`},cache:"no-store"});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||"تعذر تحميل قائمة المراجعة.");
   setPrompts(data.prompts??[]);setLoaded(true);
  }catch(e){setError(e instanceof Error?e.message:"حدث خطأ غير متوقع.");}
  finally{setBusy(false);}
 }

 async function decide(slug:string,status:"published"|"rejected"){
  setBusy(true);setError("");
  try{
   const response=await fetch("/api/admin/prompts",{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},body:JSON.stringify({slug,status})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||"تعذر حفظ قرار المراجعة.");
   setPrompts(current=>current.filter(item=>item.slug!==slug));
  }catch(e){setError(e instanceof Error?e.message:"حدث خطأ غير متوقع.");}
  finally{setBusy(false);}
 }

 return <section className="container page-section">
  <div className="page-intro"><div className="eyebrow muted">PRIVATE REVIEW</div><h1>مراجعة المساهمات</h1><p>هذه الصفحة محمية برمز إدارة محفوظ على الخادم. لا تحفظ الرمز في المتصفح.</p></div>
  <div className="publish-form">
   <label className="form-label">رمز الإدارة<input type="password" value={token} onChange={event=>setToken(event.target.value)} autoComplete="off" placeholder="PROMPTVERSE_MODERATION_TOKEN"/></label>
   <button className="button button-primary" type="button" onClick={load} disabled={busy||!token.trim()}><LockKeyhole size={16}/> تحميل المساهمات</button>
  </div>
  {error&&<div className="error-message">{error}</div>}
  {loaded&&<div className="results-meta"><span>{prompts.length} مساهمة بانتظار المراجعة</span><button className="clear-filters" type="button" onClick={load} disabled={busy}><RefreshCw size={14}/> تحديث</button></div>}
  {loaded&&!prompts.length&&<div className="empty-state"><Check size={28}/><h3>ماكو مساهمات معلّقة</h3><p>كل المساهمات تمت مراجعتها حالياً.</p></div>}
  <div className="prompt-grid">
   {prompts.map(prompt=><article className="detail-card" key={prompt.id}>
    <div className="detail-topline"><span className="type-pill">{prompt.type}</span><span className="detail-date">{new Date(prompt.created_at).toLocaleString("ar-IQ")}</span></div>
    <h2>{prompt.title}</h2><p className="detail-description">{prompt.description}</p>
    <div className="tag-row">{prompt.tags.map(tag=><span className="tag" key={tag}>#{tag}</span>)}</div>
    <div className="detail-meta"><div><span>النماذج</span><strong>{prompt.models.join(" · ")}</strong></div><div><span>اللغة</span><strong>{prompt.language}</strong></div></div>
    <pre className="prompt-body" dir="auto">{prompt.body}</pre>
    <div className="form-row"><button className="button button-primary" type="button" disabled={busy} onClick={()=>decide(prompt.slug,"published")}><Check size={16}/> قبول ونشر</button><button className="button" type="button" disabled={busy} onClick={()=>decide(prompt.slug,"rejected")}><X size={16}/> رفض</button></div>
   </article>)}
  </div>
 </section>;
}
