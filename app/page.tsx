import Link from "next/link";
import {ArrowLeft,ArrowUpLeft,Code2,Image as ImageIcon,MessageSquareText,Music2,Search,Sparkles,Video,WandSparkles,Layers3} from "lucide-react";
import {ThreeHero} from "@/components/three-hero";
import {PromptCard} from "@/components/prompt-card";
import {getPrompts} from "@/lib/prompts";

const categories=[
 {title:"الصور والتصميم",detail:"نتائج مرئية مع نصوص التوليد",icon:ImageIcon,color:"pink",href:"/explore?type=image"},
 {title:"الكتابة والمحادثة",detail:"كتابة، ترجمة، تلخيص وتحليل",icon:MessageSquareText,color:"violet",href:"/explore?type=text"},
 {title:"الفيديو",detail:"مشاهد، إعلانات وتحريك",icon:Video,color:"blue",href:"/explore?type=video"},
 {title:"البرمجة",detail:"كود، تصحيح وبناء تطبيقات",icon:Code2,color:"green",href:"/explore?type=code"},
 {title:"الصوت والموسيقى",detail:"تعليق صوتي وأفكار موسيقية",icon:Music2,color:"orange",href:"/explore?type=audio"}
];

export default async function HomePage(){
 const prompts=await getPrompts();
 const visualCount=prompts.filter(prompt=>Boolean(prompt.imageUrl)).length;
 const featured=prompts.filter(prompt=>prompt.isFeatured).slice(0,6);
 const picks=featured.length?featured:prompts.slice(0,6);
 return <>
  <section className="hero hero-premium">
   <ThreeHero/>
   <div className="container hero-content">
    <div className="eyebrow"><span className="pulse-dot"/> مكتبة مفتوحة للبرومبتات الإبداعية</div>
    <h1>الفكرة تصير <span>نتيجة مذهلة.</span><br/>ابدأ من برومبت مجرّب.</h1>
    <p className="hero-copy">اكتشف أوصاف توليد الصور والنصوص والفيديو. شاهد النتيجة الأصلية، اعرف النموذج المستخدم، وانسخ البرومبت بكامل تفاصيله.</p>
    <form action="/explore" className="hero-search"><Search size={20}/><input name="q" placeholder="ابحث عن فكرة، صورة، نموذج أو أسلوب..." aria-label="ابحث عن برومبت"/><button type="submit">اكتشف المكتبة <ArrowLeft size={17}/></button></form>
    <div className="hero-actions"><Link className="button button-primary" href="/explore">استكشف البرومبتات <ArrowLeft size={17}/></Link><Link className="button button-ghost" href="/studio"><WandSparkles size={16}/> أنشئ برومبتك</Link></div>
    <div className="hero-proof"><span>محتوى CC0 موثّق</span><i/><span>نسخ مجاني</span><i/><span>بدون اشتراك</span></div>
   </div>
   <div className="hero-orbit-label label-one">PROMPT / VISUAL INDEX</div><div className="hero-orbit-label label-two">IDEAS INTO OUTPUTS</div>
   <div className="hero-floating-stamp"><Layers3 size={15}/><span>3D PROMPT SPACE</span></div>
  </section>

  <section className="container home-metrics">
   <div><strong>{prompts.length.toLocaleString("en-US")}</strong><span>برومبت متاح</span></div>
   <div><strong>{visualCount.toLocaleString("en-US")}</strong><span>صورة نتيجة</span></div>
   <div><strong>13</strong><span>مجال إبداعي</span></div>
   <div><strong>CC0</strong><span>محتوى حر الاستخدام</span></div>
  </section>

  <section className="section container">
   <div className="section-heading"><div><div className="eyebrow muted">EXPLORE YOUR NEXT IDEA</div><h2>ابدأ من المجال الذي تحتاجه</h2><p>كل نوع من المحتوى له تصنيف واضح وتجربة بحث خاصة.</p></div><Link className="text-link" href="/explore">جميع المجالات <ArrowLeft size={16}/></Link></div>
   <div className="category-grid">{categories.map(({title,detail,icon:Icon,color,href})=><Link href={href} className="category-card" key={title}><span className={`category-icon ${color}`}><Icon size={22}/></span><span className="category-title">{title}</span><span className="category-detail">{detail}</span><ArrowLeft className="category-arrow" size={17}/></Link>)}</div>
  </section>

  <section className="section section-soft">
   <div className="container">
    <div className="section-heading"><div><div className="eyebrow muted">EDITOR'S SELECTION</div><h2>نماذج تستحق التجربة</h2><p>صور مرجعية وبرومبتات كاملة قابلة للنسخ والتعديل.</p></div><Link className="text-link" href="/explore?sort=featured">استكشف الكل <ArrowLeft size={16}/></Link></div>
    {picks.length?<div className="prompt-grid">{picks.map(prompt=><PromptCard key={prompt.slug} prompt={prompt}/>)}</div>:<div className="empty-state"><h3>المكتبة بانتظار المحتوى الأول</h3><p>ابدأ بإضافة برومبت من الاستوديو أو شارك مساهمتك.</p><Link className="text-link" href="/studio">افتح الاستوديو <ArrowLeft size={16}/></Link></div>}
   </div>
  </section>

  <section className="container studio-showcase">
   <div className="studio-showcase-copy"><div className="eyebrow muted">PROMPTVERSE STUDIO</div><h2>من فكرة قصيرة إلى برومبت منظم.</h2><p>ركّب الدور والمهمة والسياق، استخدم قوالب متخصصة، واحتفظ بمسوداتك محلياً. أدوات التحرير الأساسية مجانية ولا تحتاج مفتاح API.</p><Link className="button button-primary" href="/studio">افتح ورشة البرومبت <ArrowLeft size={17}/></Link></div>
   <div className="studio-showcase-orb"><div className="showcase-ring ring-a"/><div className="showcase-ring ring-b"/><div className="showcase-core"><WandSparkles size={34}/><span>BUILD</span></div><div className="showcase-chip chip-a">ROLE</div><div className="showcase-chip chip-b">CONTEXT</div><div className="showcase-chip chip-c">OUTPUT</div></div>
  </section>

  <section className="container publish-cta"><div className="cta-orb"><Sparkles size={30}/></div><div><div className="eyebrow">YOUR KNOWLEDGE MATTERS</div><h2>عندك برومبت مفيد؟ شاركه ويانه.</h2><p>انشر برومبتك حتى يستفاد منه الآخرون، أو أضف مجموعتك من لوحة الإدارة.</p></div><Link className="button button-primary" href="/publish">انشر برومبت الآن <ArrowLeft size={17}/></Link></section>
 </>;
}
