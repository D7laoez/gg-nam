import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "PROMPTVERSE — مكتبة البرومبتات",
  description: "اكتشف وانشر وشارك أفضل البرومبتات لأدوات ونماذج الذكاء الاصطناعي.",
  applicationName: "PROMPTVERSE",
  openGraph: { title: "PROMPTVERSE", description: "مكتبة عامة لاكتشاف ونشر البرومبتات.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}