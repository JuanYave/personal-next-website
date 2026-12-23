"use client";
import { useLanguage } from "../language/language-provider";
import { topic } from "@/lib/topics";
import Link from "next/link";
import type { ContentEntry } from "@/types/content";

export default function ArticleCard({ entry, heading: Heading = "h3" }: {entry: ContentEntry; heading?: "h2" | "h3"}) {
  const {language} = useLanguage();
  const es = language === "es";
  const {title, summary, language:lang} = entry;
  const href =
    entry.collection === "case-studies"
      ? `/${lang}/blog/case-studies/${entry.slug}`
      : `/${lang}/blog/notes/${entry.slug}`;

  return (
    <article className="rounded-3xl border border-border bg-sidebar-bg p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
        <span>
          {entry.collection === "case-studies" ? (es ? "Caso" : "Case study") : (es ? "Nota" : "Note")} · {lang.toUpperCase()}
        </span>
        <span className="h-1 w-1 rounded-full bg-border" />
        {entry.researchPeriod && (
          <span className="normal-case tracking-normal text-sm">
            {es ? "Investigación" : "Research"}: {entry.researchPeriod}
          </span>
        )}
        {entry.publishedAt && <><time dateTime={entry.publishedAt}>
          {new Date(entry.publishedAt).toLocaleDateString(language, {
            year: "numeric",
            timeZone: "UTC", month: "short",
            day: "numeric",
          })}
        </time>
        <span className="h-1 w-1 rounded-full bg-border" /></>}
        <span>{entry.readingTime} {es ? "min de lectura" : "min read"}</span>
      </div>

      <Heading lang={lang} className="mt-4 text-xl font-bold text-accent underline underline-offset-4"><Link href={href}>{title}</Link></Heading>
      <p lang={lang} className="mt-3 text-base leading-6 text-secondary">{summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-3 py-1 text-xs font-medium text-secondary"
          >
            {topic(tag, language)}
          </span>
        ))}
      </div>


    </article>
  );
}
