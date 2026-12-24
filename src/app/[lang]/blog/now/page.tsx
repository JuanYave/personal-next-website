import { ArrowRight, FlaskConical, GitPullRequest, Radio } from "lucide-react";
import Link from "next/link";
import { blogMetadata, type PageProps } from "@/lib/metadata";

const titles = {
  en: "What I’m working on",
  es: "En qué estoy trabajando",
};

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return blogMetadata(
    lang,
    "/blog/now",
    titles[lang],
    lang === "es"
      ? "Mis proyectos actuales de revisión de código con IA, MCP Events y Cloudflare Code Mode."
      : "My current work on AI-assisted code review, MCP Events and a planned Cloudflare Code Mode experiment.",
  );
}

export default async function NowPage({ params }: PageProps) {
  const { lang } = await params;
  const es = lang === "es";
  const updates = [
    {
      Icon: GitPullRequest,
      label: es ? "En mi día a día" : "Daily work",
      title: es ? "Revisión de código con dos agentes" : "Code review with two agents",
      body: es
        ? "Uso Codex y Claude en paralelo para revisar pull requests. Este mes añadí un validador que elimina hallazgos duplicados. Sigo revisando cada resultado antes de publicar los comentarios."
        : "I run Codex and Claude in parallel to review pull requests. This month I added a validator to catch duplicate findings. I still review the results myself before posting comments.",
      path: "case-studies/unified-review-cli",
      link: es ? "Cómo funciona mi CLI de revisión" : "How my review CLI works",
    },
    {
      Icon: Radio,
      label: es ? "Investigación" : "Research",
      title: es ? "Qué pasa al reconectar un cliente MCP" : "When an MCP client reconnects",
      body: es
        ? "¿Qué pasa si alguien aprueba un envío y luego retira el permiso mientras el cliente está desconectado? Investigo cómo recuperar ambos eventos y comprobar si el envío sigue autorizado."
        : "What if someone approves a message and then revokes permission while the client is offline? I’m exploring how to recover both events and check whether the message can still be sent.",
      path: "notes/mcp-events",
      link: es ? "Leer mi nota sobre MCP Events" : "Read my MCP Events note",
    },
    {
      Icon: FlaskConical,
      label: es ? "Próximo experimento" : "Next experiment",
      title: es ? "Cloudflare Code Mode en este blog" : "Testing Cloudflare Code Mode on this blog",
      body: es
        ? "Quiero comparar las llamadas directas a herramientas MCP con Code Mode en una copia del blog. ¿Podrá el agente detectar una traducción ausente y un enlace roto con menos datos en su contexto?"
        : "I plan to compare direct MCP tool calls with Code Mode on a copy of this blog. Can an agent spot a missing translation and a broken link while reading less data?",
      path: "case-studies/redesigning-my-site-with-codex",
      link: es ? "Cómo rediseñé el sitio con Codex" : "How I redesigned the site with Codex",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-12">
      <header className="mb-9">
        <time dateTime="2026-12" className="text-accent text-sm font-semibold">
          {es ? "Actualizado en diciembre de 2026" : "Updated December 2026"}
        </time>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{titles[lang]}</h1>
        <p className="text-secondary mt-4 max-w-2xl">
          {es
            ? "En Salesforce trabajo en comunicación interna y aprobaciones basadas en eventos. En paralelo, exploro cómo usar agentes para probar y revisar el software que desarrollo."
            : "At Salesforce, I work on internal communications and event-driven approvals. Alongside that work, I’m exploring how agents can help me test and review the software I build."}
        </p>
      </header>
      {updates.map(({ Icon, label, title, body, path, link }) => (
        <section key={path} className="grid gap-4 border-t border-border py-7 md:grid-cols-[13rem_1fr] lg:grid-cols-[16rem_1fr]">
          <div className="text-accent flex items-center gap-3 self-start text-sm font-semibold">
            <span className="rounded-xl bg-[var(--accent-soft)] p-2.5">
              <Icon size={20} aria-hidden="true" />
            </span>
            {label}
          </div>
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
            <p className="text-secondary mt-2">{body}</p>
            <Link className="text-accent mt-3 inline-flex items-center gap-2 font-medium hover:underline" href={`/${lang}/blog/${path}`}>
              {link} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}
