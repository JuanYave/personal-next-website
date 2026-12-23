import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return lang === "es"
    ? blogMetadata(lang, "/blog/notes", "Notas de ingeniería", "Notas sobre arquitectura de backend, desarrollo asistido por IA, depuración y liderazgo técnico.")
    : blogMetadata(lang, "/blog/notes", "Engineering notes", "Short notes on backend architecture, AI-assisted development, debugging, and technical leadership.");
}
import ContentIndex from "@/components/content/ContentIndex";
import { filterEntries, getEntries, getTags } from "@/lib/content";


export default async function NotesPage({params, searchParams}: PageProps & {searchParams:Promise<{tag?:string}>}) {
  const {lang} = await params;
  const {tag} = await searchParams;
  const entries = await getEntries("notes",lang);
  const tags = await getTags("notes",lang);
  const filteredEntries = filterEntries(entries, { tag: tag });

  return (
    <>
      <ContentIndex
        collection="notes"
        entries={filteredEntries}
        availableTags={tags}
        selectedTag={tag}
      />
    </>
  );
}
