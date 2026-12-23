"use client";
import { useLanguage } from "../language/language-provider";
import { topic } from "@/lib/topics";
import Link from "next/link";
import type { ContentCollection, ContentEntry } from "@/types/content";
import ArticleCard from "@/components/content/ArticleCard";

type ContentIndexProps = {
  collection: ContentCollection;
  entries: ContentEntry[];
  availableTags: string[];
  selectedTag?: string;
};

export default function ContentIndex({
  collection,
  entries,
  availableTags,
  selectedTag,
}: ContentIndexProps) {
  const {language} = useLanguage();
  const basePath = `/${language}/blog/${collection}`;
  const es = language === "es";
  const studies = collection === "case-studies";
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">
          {studies ? (es ? "Casos de estudio" : "Case studies") : (es ? "Notas de ingeniería" : "Engineering notes")}
        </h1>
      </div>

      <div className="mt-10 flex flex-col gap-6 rounded-3xl border border-border bg-sidebar-bg p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-primary">{es ? "Temas" : "Tags"}</span>
          <Link
            aria-current={!selectedTag ? "true" : undefined}
            href={basePath}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              !selectedTag
                ? "border-accent bg-[color:var(--accent-soft)] text-primary"
                : "border-border text-secondary hover:border-accent/30 hover:text-primary"
            }`}
          >
            {es ? "Todos los temas" : "All topics"}
          </Link>
          {availableTags.map((tag) => (
            <Link
              key={tag}
              aria-current={selectedTag === tag ? "true" : undefined}
              href={`${basePath}?tag=${encodeURIComponent(tag)}`}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                selectedTag === tag
                  ? "border-accent bg-[color:var(--accent-soft)] text-primary"
                  : "border-border text-secondary hover:border-accent/30 hover:text-primary"
              }`}
            >
              {topic(tag, language)}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {entries.map((entry) => (
          <ArticleCard heading="h2" key={`${entry.collection}-${entry.slug}`} entry={entry} />
        ))}
      </div>

      {entries.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border px-6 py-10 text-secondary">
          {es ? "No hay artículos con estos filtros." : "No entries matched the current filters."} <Link className="underline" href={basePath}>{es ? "Quitar filtros" : "Clear filters"}</Link>
        </div>
      ) : null}
    </div>
  );
}
