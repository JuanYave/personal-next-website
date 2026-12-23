import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return lang === "es"
    ? blogMetadata(lang, "/blog/case-studies", "Casos de estudio", "Casos de arquitectura, migraciones, observabilidad y liderazgo técnico de Juan José Herrera Sierra.")
    : blogMetadata(lang, "/blog/case-studies", "Case studies", "Architecture, migration, observability, and leadership case studies from Juan José Herrera Sierra.");
}
import ContentIndex from "@/components/content/ContentIndex";
import { filterEntries, getEntries, getTags } from "@/lib/content";


export default async function CaseStudiesPage({params, searchParams}: PageProps & {searchParams:Promise<{tag?:string}>}) {
  const {lang} = await params;
  const {tag} = await searchParams;
  const entries = await getEntries("case-studies",lang);
  const tags = await getTags("case-studies",lang);
  const filteredEntries = filterEntries(entries, { tag: tag });

  return (
    <>
      <ContentIndex
        collection="case-studies"
        entries={filteredEntries}
        availableTags={tags}
        selectedTag={tag}
      />
    </>
  );
}
