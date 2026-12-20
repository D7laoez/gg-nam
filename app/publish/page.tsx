"use client";
import {FormEvent,useState} from "react";
import Link from "next/link";
import {ArrowRight,CheckCircle2,Info,LoaderCircle} from "lucide-react";
const modelOptions=["ChatGPT","Claude","Gemini","Midjourney","Stable Diffusion","Flux","Runway","Sora","Kling","Suno","Udio","Other"];
const typeOptions=[{value:"text",label:"نصوص ومحادثة"},{value:"image",label:"توليد صور"},{value:"video",label:"توليد فيديو"},{value:"audio",label:"صوت وموسيقى"},{value:"code",label:"برمجة"},{value:"business",label:"أعمال وتحليل"},{value:"other",label:"أخرى"}];
export default function PublishPage(){
 const [models,setModels]=useState<string[]>(["ChatGPT"]),[tags,setTags]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[published,setPublished]=useState<{slug:string;claimToken?:string}|null>(null);
 function toggleModel(value:string){setModels(current=>current.includes(value)?current.filter(m=>m!==value):[...current,value]);}
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");const form=new FormData(event.currentTarget);const payload={title:String(form.get("title")??""),description:String(form.get("description")??""),body:String(form.get("body")??""),type:String(form.get("type")??"text"),language:String(form.get("language")??"ar"),models,tags:tags.split(",").map(t=>t.trim()).filter(Boolean)};
 try{const response=await fetch("/api/prompts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok)throw new Error(result.error||"تعذر نشر البرومبت.");setPublished({slug:result.prompt.slug,claimToken:result.claimToken});event.currentTarget.reset();}catch(e){setError(e instanceof Error?e.message:"حدث خطأ غير متوقع.");}finally{setBusy(false);}}
 if(published)return <section className="container page-section narrow"><div className="success-panel"><CheckCircle2 size={42}/><h1>تم نشر البرومبت</h1><p>صار منشورك جاهزاً للمشاركة.</p><Link className="button button-primary" href={`/prompts/${published.slug}`}>فتح البرومبت</Link>{published.claimToken&&<div className="claim-box"><strong>رمز إدارة المنشور المجهول</strong><code>{published.claimToken}</code><p>احتفظ بهذا الرمز بمكان آمن. لن نتمكن من استرجاعه إذا فقدته.</p></div>}</div></section>;
 return <section className="container page-section narrow"><div className="page-intro"><div className="eyebrow muted">CONTRIBUTE TO THE LIBRARY</div><h1>انشر برومبتك</h1><p>شارك تعليماتك مع المجتمع. النشر متاح بدون حساب.</p></div>
 <form className="publish-form" onSubmit={submit}><div className="form-note"><Info size={18}/><span>اكتب البرومبت كما تستخدمه فعلياً. لا تضف مفاتيح API أو كلمات مرور أو معلومات شخصية.</span></div>
 <label className="form-label">عنوان البرومبت <span>*</span><input name="title" required minLength={4} maxLength={90} placeholder="مثال: كاتب محتوى تسويقي محترف"/></label>
 <label className="form-label">وصف مختصر <span>*</span><textarea name="description" required minLength={12} maxLength={280} rows={3} placeholder="شنو يسوي هذا البرومبت؟ ومتى يفيد؟"/></label>
 <div className="form-row"><label className="form-label">نوع المحتوى<select name="type">{typeOptions.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></label><label className="form-label">لغة البرومبت<select name="language"><option value="ar">العربية</option><option value="en">English</option><option value="mixed">مختلط</option></select></label></div>
 <label className="form-label">النماذج المستهدفة <span>*</span><span className="field-hint">حدد الأدوات أو النماذج التي جرّبت البرومبت عليها.</span></label>
 <div className="model-picker">{modelOptions.map(m=><button type="button" key={m} className={models.includes(m)?"model-chip selected":"model-chip"} onClick={()=>toggleModel(m)}>{models.includes(m)?"✓ ":"+ "}{m}</button>)}</div>
 <label className="form-label">نص البرومبت <span>*</span><textarea name="body" required minLength={20} maxLength={20000} rows={12} dir="auto" placeholder="اكتب البرومبت كاملاً هنا..."/></label>
 <label className="form-label">الوسوم <span className="field-hint">افصل بينها بفاصلة، مثال: تسويق، كتابة، أعمال</span><input value={tags} onChange={e=>setTags(e.target.value)} placeholder="تسويق، كتابة، إبداع"/></label>
 {error&&<div className="error-message">{error}</div>}<button className="button button-primary submit-button" type="submit" disabled={busy||models.length===0}>{busy?<><LoaderCircle className="spin" size={18}/> جارٍ النشر...</>:<>نشر البرومبت <ArrowRight size={18}/></>}</button>
 <p className="form-legal">بالنشر، تؤكد أنك تملك حق مشاركة هذا المحتوى وأنه لا يتضمن مواد ضارة أو بيانات سرية.</p></form></section>;
}
