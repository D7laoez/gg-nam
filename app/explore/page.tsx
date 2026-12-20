"use client";
import {useEffect,useMemo,useState} from "react";
import {Search,SlidersHorizontal,X} from "lucide-react";
import {PromptCard} from "@/components/prompt-card";
import {demoPrompts,type Prompt} from "@/lib/demo-prompts";
const types=[{value:"all",label:"الكل"},{value:"text",label:"نصوص"},{value:"image",label:"صور"},{value:"video",label:"فيديو"},{value:"audio",label:"صوت"},{value:"code",label:"برمجة"},{value:"business",label:"أعمال"}];
export default function ExplorePage(){
 const [prompts,setPrompts]=useState<Prompt[]>(demoPrompts),[query,setQuery]=useState(""),[type,setType]=useState("all"),[model,setModel]=useState("all"),[sort,setSort]=useState("popular"),[loading,setLoading]=useState(true);
 useEffect(()=>{const params=new URLSearchParams(window.location.search);setQuery(params.get("q")??"");setType(params.get("type")??"all");setSort(params.get("sort")==="newest"?"newest":"popular");fetch("/api/prompts").then(r=>r.json()).then(data=>{if(Array.isArray(data.prompts)&&data.prompts.length)setPrompts(data.prompts);}).catch(()=>undefined).finally(()=>setLoading(false));},[]);
 const models=useMemo(()=>Array.from(new Set(prompts.flatMap(p=>p.models??[]))).sort(),[prompts]);
 const filtered=useMemo(()=>{const q=query.trim().toLocaleLowerCase();return prompts.filter(p=>{const matchQ=!q||[p.title,p.description,p.body,...(p.tags??[]),...(p.models??[])].join(" ").toLocaleLowerCase().includes(q);return matchQ&&(type==="all"||p.type===type)&&(model==="all"||p.models?.includes(model));}).sort((a,b)=>sort==="newest"?b.createdAt.localeCompare(a.createdAt):(b.copies??0)-(a.copies??0));},[prompts,query,type,model,sort]);
 return <section className="container page-section"><div className="page-intro"><div className="eyebrow muted">PROMPT DIRECTORY</div><h1>استكشف المكتبة</h1><p>ابحث عن البرومبت المناسب لمهمتك والنموذج الذي تستخدمه.</p></div>
 <div className="explore-toolbar"><label className="search-field"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث بالعنوان أو الوصف أو النموذج..."/><kbd>⌕</kbd></label><label className="select-field"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="ترتيب النتائج"><option value="popular">الأكثر نسخاً</option><option value="newest">الأحدث</option></select></label></div>
 <div className="filter-row">{types.map(t=><button key={t.value} className={type===t.value?"filter-chip active":"filter-chip"} onClick={()=>setType(t.value)}>{t.label}</button>)}<select className="filter-select" value={model} onChange={e=>setModel(e.target.value)} aria-label="فلترة حسب النموذج"><option value="all">كل النماذج</option>{models.map(m=><option key={m}>{m}</option>)}</select>{(query||type!=="all"||model!=="all")&&<button className="clear-filters" onClick={()=>{setQuery("");setType("all");setModel("all");}}><X size={14}/> مسح الفلاتر</button>}</div>
 <div className="results-meta"><span>{loading?"جارٍ تحميل المكتبة...":`عرض ${filtered.length} برومبت`}</span><span>المحتوى المعروض عام</span></div>
 {filtered.length?<div className="prompt-grid">{filtered.map(p=><PromptCard key={p.slug} prompt={p}/>)}</div>:<div className="empty-state"><Search size={28}/><h3>ما لقينا نتائج</h3><p>جرّب كلمات بحث مختلفة أو غيّر الفلاتر.</p></div>}
 </section>;
}
