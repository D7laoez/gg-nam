import Link from "next/link";
import { BookOpen, Plus, Search } from "lucide-react";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="PROMPTVERSE الرئيسية">
          <span className="brand-mark"><BookOpen size={20}/></span>
          <span>PROMPT<span className="brand-accent">VERSE</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          <Link href="/explore">استكشف</Link>
          <Link href="/studio">استوديو البرومبت</Link>
          <Link href="/explore?sort=newest">الأحدث</Link>
          <Link href="/explore?sort=popular">الأكثر استخداماً</Link>
        </nav>
        <div className="nav-actions">
          <Link href="/explore" className="nav-search" aria-label="بحث"><Search size={18}/></Link>
          <Link href="/publish" className="button button-small button-primary"><Plus size={16}/> انشر برومبت</Link>
          <MobileNav/>
        </div>
      </div>
    </header>
  );
}
