import Link from "next/link";
import {ArrowLeft,ArrowUpLeft,Code2,FileText,Image as ImageIcon,MessageSquareText,Music2,Search,SlidersHorizontal,Sparkles,Video,WandSparkles} from "lucide-react";
import {ThreeHero} from "@/components/three-hero";
import {PromptCard} from "@/components/prompt-card";
import {getPrompts} from "@/lib/prompts";
const categories=[
{title:"الكتابة والمحادثة",detail:"كتابة، ترجمة، تلخيص وتحليل",icon:MessageSquareText,color:"violet",href:"/explore?type=text"},
{title:"توليد الصور",detail:"تصميم، واقعية وفن رقمي",icon:ImageIcon,color:"pink",href:"/explore?type=image"},
{title:"الفيديو",detail:"مشاهد، إعلانات وتحريك",icon:Video,color:"blue",href:"/explore?type=video"},
{title:"البرمجة",detail:"كود، تصحيح وبناء تطبيقات",icon:Code2,color:"green",href:"/explore?type=code"},
{title:"الصوت والموسيقى",detail:"تعليق صوتي ومؤثرات",icon:Music2,color:"orange",href:"/explore?type=audio"}
];
export default async function HomePage(){
 const prompts=await getPrompts();
 return <>
 <section className="hero"><ThreeHero/><div className="container hero-content">
 <div className="eyebrow"><span className="pulse-dot"/> مكتبة البرومبتات المفتوحة</div>
 <h1>كل فكرة تبدأ<br/><span>ببرومبت أفضل.</span></h1>
 <p className="hero-copy">اكتشف برومبتات مجرّبة، شارك أفكارك، وساعد مجتمع الذكاء الاصطناعي على الإبداع.</p>
 <form action="/explore" className="hero-search"><Search size={20}/><input name="q" placeholder="ابحث عن برومبت، نموذج، أو فكرة..." aria-label="ابحث عن برومبت"/><button type="submit">استكشف <ArrowLeft size={17}/></button></form>
 <div className="hero-actions"><Link className="button button-primary" href="/explore">استكشف المكتبة <ArrowLeft size={17}/></Link><Link className="button button-ghost" href="/publish">انشر برومبتك <ArrowUpLeft size={17}/></Link></div>
 <div className="hero-proof"><span>مفتوحة للجميع</span><i/><span>نسخ مجاني</span><i/><span>بدون اشتراك</span></div>
 </div><div className="hero-orbit-label label-one">PROMPT / 001</div><div className="hero-orbit-label label-two">IDEAS INTO OUTPUTS</div></section>
 <section className="section container"><div className="section-heading"><div><div className="eyebrow muted">EXPLORE BY CATEGORY</div><h2>اكتشف حسب المجال</h2><p>كل استخدام إله مساحة خاصة.</p></div><Link className="text-link" href="/explore">كل التصنيفات <ArrowLeft size={16}/></Link></div>
 <div className="category-grid">{categories.map(({title,detail,icon:Icon,color,href})=><Link href={href} className="category-card" key={title}><span className={`category-icon ${color}`}><Icon size={22}/></span><span className="category-title">{title}</span><span className="category-detail">{detail}</span><ArrowLeft className="category-arrow" size={17}/></Link>)}</div></section>
 
 <section className="container studio-teaser">
  <div className="studio-teaser-copy">
   <div className="eyebrow muted">PROMPTVERSE STUDIO</div>
   <h2>مو بس مكتبة؛ أدوات تساعدك تصنع برومبتك.</h2>
   <p>ابنِ تعليمات منظمة، رتّب البرومبتات الموجودة، أضف متغيرات، وانسخ أو نزّل النتيجة. الأدوات الأساسية تشتغل محلياً بدون اشتراك أو مفتاح API.</p>
   <Link className="button button-primary" href="/studio">افتح استوديو البرومبت <ArrowLeft size={17}/></Link>
  </div>
  <div className="studio-teaser-features">
   <div><span><WandSparkles size={20}/></span><strong>منشئ البرومبت</strong><small>الدور، المهمة، السياق والقيود</small></div>
   <div><span><FileText size={20}/></span><strong>تنظيم النصوص</strong><small>تعليمات أوضح وقائمة مراجعة</small></div>
   <div><span><SlidersHorizontal size={20}/></span><strong>أدوات تحرير</strong><small>متغيرات، نسخ، تنزيل وحفظ محلي</small></div>
  </div>
 </section>
\n <section className="section section-soft"><div className="container"><div className="section-heading"><div><div className="eyebrow muted">COMMUNITY PICKS</div><h2>برومبتات تستحق التجربة</h2><p>نماذج جاهزة كنقطة بداية لمشاريعك.</p></div><Link className="text-link" href="/explore">عرض المكتبة <ArrowLeft size={16}/></Link></div>
 {prompts.length?<div className="prompt-grid">{prompts.slice(0,6).map(prompt=><PromptCard key={prompt.slug} prompt={prompt}/>)}</div>:<div className="empty-state"><h3>المكتبة بانتظار أول مساهمة</h3><p>ماكو برومبتات منشورة حالياً. ساهم بأول برومبت حتى تبدأ المكتبة.</p><Link className="text-link" href="/publish">أرسل أول مساهمة <ArrowLeft size={16}/></Link></div>}</div></section>
 <section className="container publish-cta"><div className="cta-orb"><Sparkles size={30}/></div><div><div className="eyebrow">YOUR KNOWLEDGE MATTERS</div><h2>عندك برومبت مفيد؟ شاركه ويانه.</h2><p>انشر برومبتك حتى يستفاد منه الآخرون. ما تحتاج حساب حتى تبدأ.</p></div><Link className="button button-primary" href="/publish">انشر برومبت الآن <ArrowLeft size={17}/></Link></section>
 </>;
}
