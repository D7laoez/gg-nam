import Link from "next/link";
import { BookOpen, Menu, Plus, Search } from "lucide-react";
export function SiteHeader() {
  return <header className="site-header"><div className="container nav-inner">
    <Link href="/" className="brand"><span className="brand-mark"><BookOpen size={20}/></span><span>PROMPT<span className="brand-accent">VERSE</span></span></Link>
    <nav className="desktop-nav"><Link href="/explore">استكشف</Link><Link href="/explore?sort=newest">الأحدث</Link><Link href="/explore?sort=popular">الأكثر استخداماً</Link></nav>
    <div className="nav-actions"><Link href="/explore" className="nav-search" aria-label="بحث"><Search size={18}/></Link><Link href="/publish" className="button button-small button-primary"><Plus size={16}/> انشر برومبت</Link><button className="mobile-menu" aria-label="القائمة"><Menu size={21}/></button></div>
  </div></header>;
}