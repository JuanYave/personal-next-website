import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root } from "hast";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type {
  ContentCollection,
  ContentDetail,
  ContentEntry,
  ContentFrontmatter,
  TocItem,
} from "@/types/content";
import { mdxComponents } from "@/components/content/mdx-components";

import type { Language } from "@/components/language/language-provider";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function getCollectionDir(collection: ContentCollection, lang: Language): string {
  return path.join(CONTENT_ROOT, collection, lang === "es" ? "es" : "");
}

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}

function getReadingTime(source: string): number {
  const words = source.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function toEntry(
  collection: ContentCollection,
  frontmatter: ContentFrontmatter,
  source: string
): ContentEntry {
  return {
    ...frontmatter,
    collection,
    tags: frontmatter.tags.map(normalizeTag),
    readingTime: getReadingTime(source),
  };
}

async function readCollection(collection: ContentCollection, lang: Language): Promise<ContentEntry[]> {
  const directory = getCollectionDir(collection, lang);
  const files = await fs.readdir(directory);

  if (lang === "es") {
    const originals = await fs.readdir(getCollectionDir(collection, "en"));
    const names = (paths:string[]) => paths.filter(p=>p.endsWith(".mdx")).sort().join("\n");
    if (names(files) !== names(originals)) throw new Error("Missing translation in " + collection);
  }

  const entries = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const fullPath = path.join(directory, file);
        const raw = await fs.readFile(fullPath, "utf8");
        const { data, content } = matter(raw);

        if (data.language !== lang || file !== data.slug + ".mdx") throw new Error("Invalid translation: " + fullPath);
        return toEntry(collection, data as ContentFrontmatter, content);
      })
  );

  // Keep the editorial timeline independent of publication metadata.
  function timelineKey(entry: ContentEntry) {
    if (!entry.timelineMonth) return entry.publishedAt ?? "";
    const order = { early: "01", mid: "15", late: "31" };
    return entry.timelineMonth + "-" + (entry.monthPart ? order[entry.monthPart] : "31");
  }
  return entries.sort((a,b) =>
    timelineKey(b).localeCompare(timelineKey(a)) || a.slug.localeCompare(b.slug)
  );
}

export async function getEntries(
  collection: ContentCollection, lang: Language
): Promise<ContentEntry[]> {
  return readCollection(collection, lang);
}

export async function getFeaturedEntries(
  collection: ContentCollection,
  lang: Language,
  limit = 2
): Promise<ContentEntry[]> {
  const entries = await readCollection(collection, lang);
  return entries.filter((entry) => entry.featured).slice(0, limit);
}

export async function getTags(collection: ContentCollection, lang: Language): Promise<string[]> {
  const entries = await readCollection(collection, lang);
  return Array.from(new Set(entries.flatMap((entry) => entry.tags))).sort();
}

export async function getEntryBySlug(
  collection: ContentCollection,
  slug: string, lang: Language
): Promise<ContentDetail | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const fullPath = path.join(getCollectionDir(collection, lang), `${slug}.mdx`);

  const raw = await fs.readFile(fullPath, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (!raw) return null;
    const { data, content } = matter(raw);
    const entry = toEntry(collection, data as ContentFrontmatter, content);
    const toc: TocItem[] = [];
    function collectHeadings() {
      return (tree: Root) => {
        visit(tree, "element", node => {
          if (node.tagName === "h2" || node.tagName === "h3") {
            toc.push({ id: String(node.properties.id), text: toString(node), level: node.tagName === "h2" ? 2 : 3 });
          }
        });
      };
    }

    const { content: body } = await compileMDX({
      source: content,
      options: {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug, collectHeadings],
        },
      },
      components: mdxComponents,
    });

    return {
      ...entry,
      body,
      toc,
    };
}

export async function getAdjacentEntries(
  collection: ContentCollection,
  slug: string, lang: Language
): Promise<{ previous: ContentEntry | null; next: ContentEntry | null }> {
  const entries = await readCollection(collection, lang);
  const index = entries.findIndex((entry) => entry.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: entries[index + 1] ?? null,
    next: entries[index - 1] ?? null,
  };
}

export function filterEntries(
  entries: ContentEntry[],
  filters: { tag?: string; language?: "en" | "es" }
): ContentEntry[] {
  return entries.filter((entry) => {
    const tagMatch = typeof filters.tag === 'string' && filters.tag ? entry.tags.includes(normalizeTag(filters.tag)) : true;
    const languageMatch = filters.language ? entry.language === filters.language : true;

    return tagMatch && languageMatch;
  });
}
