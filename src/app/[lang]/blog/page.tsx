import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return lang === "es"
    ? blogMetadata(lang, "/blog", "Blog de ingeniería", "Casos de estudio y notas sobre arquitectura de backend, observabilidad y liderazgo técnico.")
    : blogMetadata(lang, "/blog", "Engineering blog", "Case studies and field notes on backend architecture, observability and technical leadership.");
}
import Copy from "@/components/content/Copy";
import ArticleCard from "@/components/content/ArticleCard";
import { getFeaturedEntries } from "@/lib/content";


export default async function Blog({params}: PageProps) {
  const {lang} = await params;
  const [work, notes] = await Promise.all([
    getFeaturedEntries("case-studies",lang), getFeaturedEntries("notes",lang),
  ]);
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-12">
      <p className="text-accent font-medium">Juan José Herrera Sierra</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight"><Copy en="Engineering blog" es="Blog de ingeniería" /></h1>
      {[work, notes].map((entries, i) => (
        <section key={i} className="mt-10">
          <h2 className="section-heading"><Copy en={i ? "Selected notes" : "Selected case studies"} es={i ? "Notas destacadas" : "Casos destacados"} /></h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {entries.map(entry => <ArticleCard key={entry.slug} entry={entry} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
