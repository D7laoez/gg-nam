/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {ArrowUpLeft,Copy,Heart,Image as ImageIcon,Sparkles} from "lucide-react";
import type {Prompt} from "@/lib/demo-prompts";

const categoryLabels:Record<string,string>={illustration:"رسوم توضيحية",portraits:"بورتريه",posters:"ملصقات",photo_editing:"تحرير الصور",food:"طعام",product:"منتجات",spaces:"مساحات",travel:"سفر",infographics:"إنفوغرافيك",characters:"شخصيات",social:"محتوى اجتماعي",fashion:"أزياء",everyday:"أفكار يومية"};
function categoryName(value?:string){if(!value)return "برومبت";const normalized=value.toLowerCase().replaceAll("-","_");return categoryLabels[normalized]??value.replaceAll("-"," ");}

export function PromptCard({prompt}:{prompt:Prompt}) {
 return <article className="prompt-card prompt-card-visual">
  <Link href={`/prompts/${prompt.slug}`} className="prompt-image-link" aria-label={`فتح ${prompt.title}`}>
   {prompt.imageUrl?<img className="prompt-card-image" src={prompt.imageUrl} alt={prompt.title} loading="lazy" decoding="async"/>:
    <div className="prompt-card-image image-placeholder"><ImageIcon size={34}/><span>PROMPTVERSE</span></div>}
   {prompt.isFeatured&&<span className="featured-ribbon"><Sparkles size={12}/> مختار</span>}
   <span className="image-category">{categoryName(prompt.tags?.[0])}</span>
  </Link>
  <div className="prompt-card-content">
   <div className="card-top"><span className={`type-pill type-${prompt.type}`}>{prompt.type==="image"?"صورة":prompt.type==="video"?"فيديو":prompt.type==="code"?"برمجة":prompt.type==="audio"?"صوت":prompt.type==="business"?"أعمال":"نص"}</span><span className="card-language">{prompt.language==="en"?"EN":prompt.language==="mixed"?"AR · EN":"AR"}</span></div>
   <Link href={`/prompts/${prompt.slug}`} className="card-title">{prompt.title}</Link>
   <p className="card-description">{prompt.description}</p>
   <div className="card-models">{(prompt.models??[]).slice(0,2).map(model=><span key={model}>{model}</span>)}{(prompt.models?.length??0)>2&&<span>+{prompt.models.length-2}</span>}</div>
   <div className="card-tags">{(prompt.tags??[]).slice(0,2).map(tag=><span key={tag}>#{tag}</span>)}{prompt.sourceLicense&&<span className="license-mini">CC0</span>}</div>
   <div className="card-footer"><span><Copy size={14}/> {(prompt.copies??0).toLocaleString("en-US")}</span><span><Heart size={14}/> {(prompt.likes??0).toLocaleString("en-US")}</span><Link href={`/prompts/${prompt.slug}`} aria-label="عرض البرومبت"><ArrowUpLeft size={18}/></Link></div>
  </div>
 </article>;
}
