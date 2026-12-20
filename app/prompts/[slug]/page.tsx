/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowRight,ExternalLink,ShieldCheck,Sparkles} from "lucide-react";
import {CopyButton,ShareButton} from "@/components/prompt-actions";
import {getPromptBySlug} from "@/lib/prompts";

export default async function PromptDetailPage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;const prompt=await getPromptBySlug(slug);if(!prompt)notFound();
 return <section className="container page-section narrow prompt-detail-page">
  <Link href="/explore" className="back-link"><ArrowRight size={16}/> العودة للمكتبة</Link>
  <article className="detail-card visual-detail-card">
   {prompt.imageUrl&&<div className="detail-image-stage"><img src={prompt.imageUrl} alt={prompt.title} fetchPriority="high"/><div className="detail-image-caption"><span><Sparkles size={14}/> نتيجة البرومبت</span><span>{prompt.models.join(" · ")}</span></div></div>}
   <div className="detail-topline"><span className={`type-pill type-${prompt.type}`}>{prompt.type==="image"?"توليد الصور":prompt.type}</span><span className="detail-date">{new Date(prompt.createdAt).toLocaleDateString("ar-IQ")}</span></div>
   <h1>{prompt.title}</h1><p className="detail-description">{prompt.description}</p>
   <div className="tag-row">{prompt.tags.map(tag=><span className="tag" key={tag}>#{tag}</span>)}</div>
   <div className="detail-meta"><div><span>النماذج المستهدفة</span><strong>{prompt.models.join(" · ")||"عام"}</strong></div><div><span>لغة البرومبت</span><strong>{prompt.language==="en"?"English":prompt.language==="mixed"?"مختلط":"العربية"}</strong></div></div>
   <div className="prompt-body-heading"><div><span className="eyebrow muted">COPY-READY PROMPT</span><h2>نص البرومبت الكامل</h2></div><CopyButton text={prompt.body} slug={prompt.slug}/></div>
   <pre className="prompt-body" dir="auto">{prompt.body}</pre>
   {prompt.sourceUrl&&<div className="source-attribution"><div className="source-license"><ShieldCheck size={17}/><div><strong>ترخيص المحتوى: {prompt.sourceLicense||"مرجع المصدر"}</strong><small>المصدر: {prompt.sourceName||"المجتمع"}</small></div></div><a href={prompt.sourceUrl} target="_blank" rel="noreferrer">صفحة المصدر <ExternalLink size={14}/></a></div>}
   <div className="detail-footer"><span>{(prompt.copies??0).toLocaleString("en-US")} نسخة</span><span>{(prompt.likes??0).toLocaleString("en-US")} إعجاب</span><ShareButton/></div>
  </article>
 </section>;
}
