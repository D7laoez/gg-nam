"use client";

import {FormEvent,useCallback,useEffect,useMemo,useState} from "react";
import {Check,ExternalLink,FilePlus2,LogOut,Plus,RefreshCw,ShieldCheck,Star,Trash2,XCircle,Image as ImageIcon,Database,Clock3,Pencil} from "lucide-react";

type AdminPrompt={
 id:string;slug:string;title:string;description:string;body:string;type:string;language:string;
 models:string[];tags:string[];copies:number;likes:number;created_at:string;image_url:string|null;
 source_url:string|null;source_license:string|null;source_name:string|null;is_featured:boolean;status:string;
};
type Stats={all:number;pending:number;published:number;featured:number};
const emptyForm={title:"",description:"",body:"",type:"image",language:"en",models:"GPT Image, Midjourney",tags:"visual, prompt",image_url:"",source_url:"",source_license:"CC0 1.0 Universal",source_name:"",is_featured:false};

export function AdminDashboard() {
 const [authenticated,setAuthenticated]=useState(false);
 const [login,setLogin]=useState("");
 const [checking,setChecking]=useState(true);
 const [prompts,setPrompts]=useState<AdminPrompt[]>([]);
 const [stats,setStats]=useState<Stats>({all:0,pending:0,published:0,featured:0});
 const [tab,setTab]=useState("all");
 const [busy,setBusy]=useState(false);
 const [showForm,setShowForm]=useState(false);
 const [form,setForm]=useState(emptyForm);
 const [message,setMessage]=useState("");
 const [error,setError]=useState("");

 const load=useCallback(async ()=>{
  setBusy(true);setError("");
  try{
   const response=await fetch("/api/admin/prompts?status=all",{cache:"no-store"});
   const data=await response.json();
   if(response.status===401){setAuthenticated(false);setPrompts([]);return;}
   if(!response.ok)throw new Error(data.error||"تعذر تحميل البيانات.");
   setPrompts(data.prompts??[]);setStats(data.stats??{all:0,pending:0,published:0,featured:0});
  }catch(e){setError(e instanceof Error?e.message:"حدث خطأ غير متوقع.");}
  finally{setBusy(false);}
 },[]);

 useEffect(()=>{
  let alive=true;
  fetch("/api/auth/session",{cache:"no-store"}).then(async response=>{
   const data=await response.json();
   if(!alive)return;
   if(response.ok&&data.authenticated){setAuthenticated(true);setLogin(data.login);load();}
   else setAuthenticated(false);
  }).catch(()=>{if(alive)setError("تعذر التحقق من الجلسة.");}).finally(()=>{if(alive)setChecking(false);});
  return ()=>{alive=false;};
  const reason=new URLSearchParams(window.location.search).get("auth")||"";setAuthReason(reason);\n },[load]);

 const visible=useMemo(()=>tab==="all"?prompts:prompts.filter(p=>p.status===tab),[prompts,tab]);

 async function updatePrompt(slug:string,updates:Record<string,unknown>){
  setBusy(true);setError("");setMessage("");
  try{
   const response=await fetch("/api/admin/prompts",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,updates})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"تعذر تحديث البرومبت.");
   setMessage("تم حفظ التعديل.");await load();
  }catch(e){setError(e instanceof Error?e.message:"تعذر حفظ التعديل.");}
  finally{setBusy(false);}
 }

 async function removePrompt(slug:string){
  if(!window.confirm("تأكيد حذف هذا البرومبت نهائياً؟"))return;
  setBusy(true);setError("");setMessage("");
  try{
   const response=await fetch("/api/admin/prompts",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"تعذر حذف البرومبت.");
   setMessage("تم حذف البرومبت.");await load();
  }catch(e){setError(e instanceof Error?e.message:"تعذر حذف البرومبت.");}
  finally{setBusy(false);}
 }

 async function createPrompt(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError("");setMessage("");
  try{
   const payload={
    title:form.title,description:form.description,body:form.body,type:form.type,language:form.language,
    models:form.models.split(",").map(v=>v.trim()).filter(Boolean),tags:form.tags.split(",").map(v=>v.trim()).filter(Boolean),
    image_url:form.image_url,source_url:form.source_url,source_license:form.source_license,source_name:form.source_name,
    status:"published",is_featured:form.is_featured
   };
   const response=await fetch("/api/admin/prompts",{method:editingSlug?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(editingSlug?{slug:editingSlug,updates:{title:payload.title,description:payload.description,body:payload.body,type:payload.type,language:payload.language,models:payload.models,tags:payload.tags,image_url:payload.image_url||null,source_url:payload.source_url||null,source_license:payload.source_license,source_name:payload.source_name,is_featured:payload.is_featured}}:payload)});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"تعذر إضافة البرومبت.");
   setForm(emptyForm);setEditingSlug(null);setShowForm(false);setTab("all");setMessage(editingSlug?"تم حفظ التعديلات.":"تمت إضافة البرومبت ونشره.");await load();
  }catch(e){setError(e instanceof Error?e.message:"تعذر إضافة البرومبت.");}
  finally{setBusy(false);}
 }

 async function logout(){
  setBusy(true);
  try{await fetch("/api/auth/logout",{method:"POST"});}finally{setAuthenticated(false);setLogin("");setPrompts([]);setBusy(false);}
 }

 if(checking)return <section className="container page-section admin-page"><div className="admin-loading"><RefreshCw className="spin" size={22}/> جارٍ التحقق من هوية الإدارة...</div></section>;

 if(!authenticated)return <section className="container page-section admin-page">
  <div className="admin-login-card">
   <div className="admin-login-orb"><ShieldCheck size={32}/></div>
   <div className="eyebrow muted">PRIVATE CONTROL ROOM</div>
   <h1>لوحة إدارة PROMPTVERSE</h1>
   <p>إدارة المحتوى محصورة بحساب GitHub المصرّح به. الدخول يتم عبر GitHub، ولا نطلب منك إدخال كلمة مرور أو رمز داخل الموقع.</p>
   <a className="button button-primary admin-login-button" href="/api/auth/github"><ShieldCheck size={18}/> دخول آمن بحساب GitHub</a>
   {authReason==="not-configured"&&<div className="admin-alert">يلزم إعداد GITHUB_CLIENT_ID و GITHUB_CLIENT_SECRET في Vercel حتى يكتمل الربط.</div>}{authReason==="not-allowed"&&<div className="admin-alert">الحساب المسجل ليس ضمن حسابات الإدارة المصرّح بها.</div>}{authReason&&authReason!=="success"&&authReason!=="not-configured"&&authReason!=="not-allowed"&&<div className="admin-alert">تعذر إكمال تسجيل الدخول ({authReason}). تأكد من إعداد GitHub OAuth.</div>}
   <div className="admin-login-foot"><span>المسموح: حساب GitHub واحد</span><span>جلسة خادمية مشفّرة ومحددة الصلاحية</span></div>
   {error&&<div className="error-message">{error}</div>}
  </div>
 </section>;

 return <section className="container page-section admin-page">
  <div className="admin-topbar">
   <div><div className="eyebrow"><span className="pulse-dot"/> AUTHENTICATED ADMIN</div><h1>مركز التحكم</h1><p>أهلاً {login}. كل التغييرات تُحفظ مباشرة في قاعدة البيانات.</p></div>
   <div className="admin-top-actions"><button className="button button-ghost" onClick={()=>load(tab)} disabled={busy}><RefreshCw size={16}/> تحديث</button><button className="button button-ghost" onClick={logout} disabled={busy}><LogOut size={16}/> خروج</button></div>
  </div>

  <div className="admin-stat-grid">
   <div className="admin-stat-card"><span><Database size={18}/></span><small>المعروض في القائمة</small><strong>{stats.all}</strong></div>
   <div className="admin-stat-card"><span><Clock3 size={18}/></span><small>بانتظار المراجعة</small><strong>{stats.pending}</strong></div>
   <div className="admin-stat-card"><span><Check size={18}/></span><small>منشور</small><strong>{stats.published}</strong></div>
   <div className="admin-stat-card"><span><Star size={18}/></span><small>مميز</small><strong>{stats.featured}</strong></div>
  </div>

  <div className="admin-toolbar">
   <div className="admin-tabs">
    {[["all","الكل"],["pending","بانتظار المراجعة"],["published","المنشور"]].map(([value,label])=><button key={value} className={tab===value?"active":""} onClick={()=>setTab(value)}>{label}</button>)}
   </div>
   <button className="button button-primary" onClick={()=>{setEditingSlug(null);setForm(emptyForm);setShowForm(value=>!value);}}><Plus size={17}/> إضافة برومبت</button>
  </div>

  {showForm&&<form className="admin-create-panel" onSubmit={createPrompt}>
   <div className="admin-form-heading"><div><span className="studio-kicker">{editingSlug?"EDIT PROMPT":"NEW PROMPT"}</span><h2>{editingSlug?"تعديل البرومبت":"إضافة محتوى جديد"}</h2></div><button type="button" className="studio-clear" onClick={()=>setShowForm(false)}><XCircle size={17}/></button></div>
   <div className="admin-form-grid">
    <label>العنوان<input required minLength={4} maxLength={90} value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
    <label>النوع<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="image">صورة</option><option value="text">نص</option><option value="video">فيديو</option><option value="audio">صوت</option><option value="code">برمجة</option><option value="business">أعمال</option><option value="other">أخرى</option></select></label>
    <label className="wide">الوصف<textarea required minLength={12} maxLength={280} rows={2} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
    <label className="wide">نص البرومبت<textarea required minLength={20} rows={7} value={form.body} onChange={e=>setForm({...form,body:e.target.value})}/></label>
    <label>النموذج (افصل بفاصلة)<input value={form.models} onChange={e=>setForm({...form,models:e.target.value})}/></label>
    <label>الوسوم (افصل بفاصلة)<input value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})}/></label>
    <label className="wide">رابط صورة النتيجة<input type="url" value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})} placeholder="https://..."/></label>
    <label>رابط المصدر<input type="url" value={form.source_url} onChange={e=>setForm({...form,source_url:e.target.value})}/></label>
    <label>اسم المصدر<input value={form.source_name} onChange={e=>setForm({...form,source_name:e.target.value})}/></label>
    <label>الترخيص<input value={form.source_license} onChange={e=>setForm({...form,source_license:e.target.value})}/></label>
    <label>اللغة<select value={form.language} onChange={e=>setForm({...form,language:e.target.value})}><option value="en">English</option><option value="ar">العربية</option><option value="mixed">مختلط</option></select></label>
   </div>
   <label className="admin-check"><input type="checkbox" checked={form.is_featured} onChange={e=>setForm({...form,is_featured:e.target.checked})}/> أضفه إلى المحتوى المميز</label>
   <div className="admin-form-footer"><span>{editingSlug?"سيتم حفظ التعديلات الحالية.":"سيُنشر مباشرةً بعد الحفظ."}</span><button className="button button-primary" type="submit" disabled={busy}><FilePlus2 size={16}/>{editingSlug?"حفظ التعديلات":"حفظ ونشر"}</button></div>
  </form>}

  {message&&<div className="admin-success"><Check size={16}/>{message}</div>}
  {error&&<div className="error-message">{error}</div>}
  <div className="admin-list-heading"><h2>إدارة المحتوى</h2><span>{visible.length} سجل</span></div>
  {busy&&!visible.length?<div className="admin-loading"><RefreshCw className="spin" size={20}/> جارٍ تحميل المحتوى...</div>:visible.length===0?<div className="empty-state"><ImageIcon size={28}/><h3>ماكو محتوى ضمن هذا التبويب</h3><p>المساهمات الجديدة ستظهر هنا حتى تديرها.</p></div>:<div className="admin-prompt-list">
   {visible.map(prompt=><article className="admin-prompt-row" key={prompt.id}>
    <div className="admin-prompt-thumb">{prompt.image_url?<img src={prompt.image_url} alt={prompt.title} loading="lazy"/>:<ImageIcon size={23}/>}</div>
    <div className="admin-prompt-info"><div className="admin-prompt-meta"><span className={"status-pill status-"+prompt.status}>{prompt.status==="published"?"منشور":prompt.status==="pending"?"معلّق":prompt.status==="rejected"?"مرفوض":"مخفي"}</span>{prompt.is_featured&&<span className="featured-mini"><Star size={12}/> مميز</span>}<small>{prompt.type} · {(prompt.models??[]).join(" / ")}</small></div>
     <h3>{prompt.title}</h3><p>{prompt.description}</p><div className="admin-prompt-links">{prompt.source_url&&<a href={prompt.source_url} target="_blank" rel="noreferrer">المصدر <ExternalLink size={12}/></a>}<span>{prompt.source_license||"بدون ترخيص مسجل"}</span></div>
    </div>
    <div className="admin-prompt-actions">
     {prompt.status!=="published"&&<button title="نشر" onClick={()=>updatePrompt(prompt.slug,{status:"published"})} disabled={busy}><Check size={16}/></button>}
     {prompt.status==="published"&&<button title="إخفاء" onClick={()=>updatePrompt(prompt.slug,{status:"hidden"})} disabled={busy}><XCircle size={16}/></button>}
     <button title={prompt.is_featured?"إزالة من المميز":"تثبيت كمميز"} className={prompt.is_featured?"active-star":""} onClick={()=>updatePrompt(prompt.slug,{is_featured:!prompt.is_featured})} disabled={busy}><Star size={16}/></button>
     <button title="حذف" className="danger" onClick={()=>removePrompt(prompt.slug)} disabled={busy}><Trash2 size={16}/></button>
    </div>
   </article>)}
  </div>}
 </section>;
}
