import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowRight} from "lucide-react";
import {CopyButton} from "@/components/prompt-actions";
import {getPromptBySlug} from "@/lib/prompts";
export default async function PromptDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const prompt=await getPromptBySlug(slug);if(!prompt)notFound();
 return <section className="container page-section narrow"><Link href="/explore" className="back-link"><ArrowRight size={16}/> العودة للمكتبة</Link><article className="detail-card">
 <div className="detail-topline"><span className={`type-pill type-${prompt.type}`}>{prompt.type}</span><span className="detail-date">{new Date(prompt.createdAt).toLocaleDateString("ar-IQ")}</span></div>
 <h1>{prompt.title}</h1><p className="detail-description">{prompt.description}</p><div className="tag-row">{prompt.tags.map(tag=><span className="tag" key={tag}>#{tag}</span>)}</div>
 <div className="detail-meta"><div><span>النماذج المستهدفة</span><strong>{prompt.models.join(" · ")}</strong></div><div><span>لغة البرومبت</span><strong>{prompt.language==="en"?"English":prompt.language==="mixed"?"مختلط":"العربية"}</strong></div></div>
 <div className="prompt-body-heading"><h2>نص البرومبت</h2><CopyButton text={prompt.body} slug={prompt.slug}/></div><pre className="prompt-body" dir="auto">{prompt.body}</pre>
 <div className="detail-footer"><span>{prompt.copies.toLocaleString("en-US")} نسخة</span><span>{prompt.likes.toLocaleString("en-US")} إعجاب</span><button className="share-button" onClick={()=>navigator.clipboard.writeText(window.location.href)}>نسخ رابط المشاركة</button></div>
 </article></section>;
}
