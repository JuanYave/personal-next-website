"use client";
import { useLanguage } from "@/components/language/language-provider";
import LanguageToggle from "@/components/language/language-toggle";
import Link from "next/link";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  const es = language === "es";
  return (
    <div>
      <nav aria-label="Blog" className="mx-auto flex max-w-6xl items-center flex-wrap gap-4 px-6 py-5 text-sm font-medium sm:px-10 lg:px-12">
        <Link href={`/${language}/blog`} className="text-accent font-bold">Blog</Link>
        <Link href={`/${language}/blog/case-studies`}>{es ? "Casos de estudio" : "Case studies"}</Link>
        <Link href={`/${language}/blog/notes`}>{es ? "Notas" : "Notes"}</Link>
        <Link href={`/${language}/blog/now`}>{es ? "Ahora" : "Now"}</Link>
        <Link href={`/${language}`} className="ml-auto">{es ? "Inicio" : "Home"}</Link>
        <Link href={`/${language}/resume`}>{es ? "Currículum" : "Resume"}</Link>
        <LanguageToggle />
      </nav>
      <main>{children}</main>
    </div>
  );
}
