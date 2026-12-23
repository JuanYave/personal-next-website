import { blogMetadata, type PageProps } from "@/lib/metadata";

import Link from "next/link";
import Copy from "@/components/content/Copy";

export async function generateMetadata({params}:PageProps) {
  const {lang} = await params;
  return lang === "es" ? blogMetadata(lang,"/blog/now","Ahora","Qué estoy aprendiendo y explorando en este momento.") : blogMetadata(lang,"/blog/now","Now","What I am learning and exploring right now.");
}

export default async function NowPage({params}:PageProps) {
  const {lang:language} = await params;
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="section-heading"><Copy en="Now" es="Ahora" /></h1>
      <p><Copy en="I’m researching MCP Events and how approval workflows recover after a disconnect." es="Estoy investigando MCP Events y cómo se recuperan los flujos de aprobación después de una desconexión." /></p>
      <Link className="text-accent underline" href={`/${language}/blog/notes/mcp-events`}><Copy en="Read the research note" es="Leer la nota de investigación" /></Link>
      <p className="mt-6"><Copy en="I’m also exploring AI-assisted testing and code review, service boundaries and observability." es="También exploro las pruebas y la revisión de código con IA, los límites entre servicios y la observabilidad." /></p>
    </div>
  );
}
