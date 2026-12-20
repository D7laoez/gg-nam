"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav-wrap">
      <button className="mobile-menu" type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
        {open ? <X size={21}/> : <Menu size={21}/>}
      </button>
      {open && <nav className="mobile-nav-panel" id="mobile-navigation" aria-label="القائمة الرئيسية">
        <Link href="/explore" onClick={() => setOpen(false)}>استكشف المكتبة</Link>
        <Link href="/studio" onClick={() => setOpen(false)}>استوديو البرومبت</Link>
        <Link href="/explore?sort=newest" onClick={() => setOpen(false)}>أحدث البرومبتات</Link>
        <Link href="/explore?sort=popular" onClick={() => setOpen(false)}>الأكثر استخداماً</Link>
        <Link href="/publish" onClick={() => setOpen(false)}>انشر برومبت</Link>
      </nav>}
    </div>
  );
}
