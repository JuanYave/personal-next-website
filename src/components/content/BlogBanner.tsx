"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language/language-provider";

export default function BlogBanner() {
  const { language } = useLanguage();
  const es = language === "es";
  return (
    <Link href={`/${language}/blog`} lang={es ? "es" : "en"}
      className="block bg-[var(--accent-soft)] px-4 py-2 text-center text-sm font-medium hover:underline">
      <strong>Blog</strong> · {es ? "Casos de estudio y notas de ingeniería" : "Case studies and engineering notes"} &rarr;
    </Link>
  );
}
