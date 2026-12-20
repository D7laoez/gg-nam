import { ThreeHero } from "@/components/three-hero";
import { PromptStudio } from "@/components/prompt-studio";
import { Laptop, ShieldCheck, WandSparkles } from "lucide-react";

export const metadata = {
  title: "استوديو البرومبت — PROMPTVERSE",
  description: "ابنِ البرومبتات ورتّبها واحفظها محلياً باستخدام أدوات مجانية داخل المتصفح."
};

export default function StudioPage() {
  return (
    <section className="container page-section studio-page">
      <div className="studio-hero">
        <ThreeHero/>
        <div className="studio-hero-content">
          <div className="eyebrow"><span className="pulse-dot"/> PROMPTVERSE STUDIO</div>
          <h1>ورشة صناعة <span>البرومبتات</span></h1>
          <p>حوّل فكرتك إلى تعليمات مرتبة، جهّز نسخاً لمهام مختلفة، واحتفظ بمسوداتك على جهازك.</p>
          <div className="studio-trust-row"><span><WandSparkles size={15}/> أدوات مجانية</span><span><ShieldCheck size={15}/> بدون API خارجي</span><span><Laptop size={15}/> معالجة محلية بالمتصفح</span></div>
        </div>
      </div>
      <PromptStudio/>
    </section>
  );
}
