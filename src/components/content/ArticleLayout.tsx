"use client";
import { useLanguage } from "../language/language-provider";
import { topic } from "@/lib/topics";
import PrototypeFlow from "./PrototypeFlow";
import Link from "next/link";
import type { ContentDetail, ContentEntry } from "@/types/content";

type ArticleLayoutProps = {
  entry: ContentDetail;
  previous: ContentEntry | null;
  next: ContentEntry | null;
};

function getHref(entry: ContentEntry): string {
  return entry.collection === "case-studies"
    ? `/${entry.language}/blog/case-studies/${entry.slug}`
    : `/${entry.language}/blog/notes/${entry.slug}`;
}

export default function ArticleLayout({
  entry,
  previous,
  next,
}: ArticleLayoutProps) {
  const {language} = useLanguage();
  const es = language === "es";
  const lang = entry.language;
  const finance = entry.slug === "reviewing-ai-transaction-tags";
  const toc = entry.toc;
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
      <Link
        href={`/${lang}/blog/${entry.collection}`}
        className="inline-flex text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
      >
        {entry.collection === "case-studies" ? (es ? "Volver a los casos" : "Back to case studies") : (es ? "Volver a las notas" : "Back to notes")}
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <div className="rounded-[2rem] border border-border bg-sidebar-bg p-5 shadow-sm sm:p-10">
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-muted">
              <span>{lang.toUpperCase()}</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              {entry.researchPeriod && (
                <span className="normal-case tracking-normal text-sm">
                  {es ? "Investigación" : "Research"}: {entry.researchPeriod}
                </span>
              )}
              {entry.publishedAt && <><time dateTime={entry.publishedAt}>
                {new Date(entry.publishedAt).toLocaleDateString(language, {
                  year: "numeric",
                  timeZone: "UTC", month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="h-1 w-1 rounded-full bg-border" /></>}
              <span>{entry.readingTime} {es ? "min de lectura" : "min read"}</span>
            </div>

            <h1 lang={lang} className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-primary">
              {entry.title}
            </h1>
            <p lang={lang} className="mt-4 max-w-3xl text-lg leading-8 text-secondary">
              {entry.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-xs font-medium text-secondary"
                >
                  {topic(tag, language)}
                </span>
              ))}
            </div>

            {finance && <PrototypeFlow es={es} />}
            <div lang={lang} className="article-body mt-10">
              {entry.body}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={getHref(previous)}
                className="rounded-3xl border border-border bg-sidebar-bg p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  {es ? "Anterior" : "Previous"}
                </p>
                <p lang={previous.language} className="mt-2 font-semibold text-primary">{previous.title}</p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                href={getHref(next)}
                className="rounded-3xl border border-border bg-sidebar-bg p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{es ? "Siguiente" : "Next"}</p>
                <p lang={next.language} className="mt-2 font-semibold text-primary">{next.title}</p>
              </Link>
            ) : null}
          </div>
        </article>

        <aside className="lg:sticky lg:top-8 lg:h-fit">
          <div className="rounded-[2rem] border border-border bg-sidebar-bg p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
              {es ? "En esta página" : "On this page"}
            </h2>
            <nav lang={lang} className="mt-4 space-y-3">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block text-sm transition-colors hover:text-primary ${
                    item.level === 3
                      ? "pl-4 text-muted"
                      : "font-medium text-secondary"
                  }`}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
}
