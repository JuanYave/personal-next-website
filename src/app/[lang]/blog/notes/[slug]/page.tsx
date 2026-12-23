import { blogMetadata } from "@/lib/metadata";
import type { Language } from "@/components/language/language-provider";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/content/ArticleLayout";
import { getAdjacentEntries, getEntries, getEntryBySlug } from "@/lib/content";

export async function generateStaticParams({params}: {params: {lang: string}}) {
  if (params.lang !== "en" && params.lang !== "es") return [];
  const entries = await getEntries("notes", params.lang);
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: Language }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const entry = await getEntryBySlug("notes", slug, lang);

  if (!entry) {
    return {};
  }

  return blogMetadata(lang, `/blog/notes/${slug}`, entry.title, entry.summary, entry.publishedAt);
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string; lang: Language }>;
}) {
  const { slug, lang } = await params;
  const entry = await getEntryBySlug("notes", slug, lang);

  if (!entry) {
    notFound();
  }

  const adjacentEntries = await getAdjacentEntries("notes", slug, lang);

  return (
    <ArticleLayout
      entry={entry}
      previous={adjacentEntries.previous}
      next={adjacentEntries.next}
    />
  );
}
