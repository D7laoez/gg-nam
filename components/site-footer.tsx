import Link from "next/link";
export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-inner">
    <Link href="/" className="brand footer-brand"><span className="brand-mark">P</span><span>PROMPT<span className="brand-accent">VERSE</span></span></Link>
    <p>مكتبة مفتوحة للأفكار والتعليمات الجيدة.</p>
    <div className="footer-links"><Link href="/explore">استكشف</Link><Link href="/publish">انشر برومبت</Link><Link href="/terms">سياسة الاستخدام</Link></div>
    <span className="copyright">© {new Date().getFullYear()} PROMPTVERSE</span>
  </div></footer>;
}