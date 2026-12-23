"use client";
import Link from "next/link";


/**
 * About section component with personal description
 */
import type { ReactElement } from "react";
import { useLanguage } from "@/components/language/language-provider";
import { translations } from "@/data/translations";

export default function AboutSection(): ReactElement {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="sobre-mi">
      <h2 className="section-heading">{t.about.title}</h2>
      <div className="space-y-4 text-secondary">
        {t.about.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link className="action primary" href={`/${language}/blog/case-studies`}>{language === "es" ? "Ver casos de estudio" : "View case studies"}</Link>
        <a className="action" href={`mailto:${t.contactInfo.email}`}>{language === "es" ? "Contacto" : "Contact"}</a>
      </div>
    </section>
  );
}
