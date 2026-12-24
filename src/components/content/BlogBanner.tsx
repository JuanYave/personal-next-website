"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language/language-provider";

export default function BlogBanner() {
  const { language } = useLanguage();
  const es = language === "es";
  return (
    <nav
      aria-label={es ? "Navegación principal" : "Main navigation"}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-[var(--accent-soft)] px-6 py-2 text-sm"
    >
      <Link
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline"
        href={`/${language}`}
      >
        <ArrowLeft aria-hidden="true" size={18} />
        {es ? "Volver al inicio" : "Back to home"}
      </Link>
      <Link href={`/${language}/blog`} className="py-2 font-medium hover:underline">
        <strong>Blog</strong> · {es ? "Casos de estudio y notas de ingeniería" : "Case studies and engineering notes"} &rarr;
      </Link>
    </nav>
  );
}
