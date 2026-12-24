import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, Bot, Cloud, Network, Server, Webhook, FileText, Layers, MessagesSquare, Workflow } from "lucide-react";
import { translations } from "@/data/translations";
import { getEntries } from "@/lib/content";
import LegacyAnchor from "./LegacyAnchor";
import styles from "./landing.module.css";
import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return blogMetadata(
    lang, "", translations[lang].hero.subtitle,
    lang === "es"
      ? "Juan José Herrera Sierra, ingeniero backend sénior. Casos de estudio sobre APIs, sistemas distribuidos e IA aplicada."
      : "Juan José Herrera Sierra, senior backend engineer. Case studies on APIs, distributed systems and applied AI."
  );
}

const selections = [
  { slug: "monolith-to-services-playbook", Icon: Boxes, en: "Microservices", es: "Microservicios" },
  { slug: "delegated-slack-messaging", Icon: MessagesSquare, en: "Authorization", es: "Autorización" },
  { slug: "reviewing-ai-transaction-tags", Icon: Workflow, en: "AI workflows", es: "Flujos con IA" },
];

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const es = lang === "es";
  const base = "/" + lang;
  const resume = es ? "Currículum" : "Résumé";
  const contact = translations[lang].contactInfo;
  const roles = translations[lang].experiences.filter(({ website }) =>
    website === "salesforce.com" || website === "yave.mx"
  ).slice(0, 2);
  const capabilities = [
    {
      Icon: Server,
      title: es ? "Servidores MCP" : "MCP servers",
      detail: es
        ? "Desarrollo servidores MCP que conectan asistentes de IA con herramientas y datos de backend."
        : "I build MCP servers that connect AI assistants to backend tools and data.",
      reading: {
        href: base + "/blog/case-studies/slack-events-to-api-and-mcp",
        label: es ? "Cómo creé un servidor MCP sobre una API" : "How I built an MCP server on top of an API",
      },
    },
    {
      Icon: Webhook,
      title: "APIs",
      detail: es
        ? "Diseño APIs con contratos claros para que las aplicaciones puedan evolucionar sin romper sus integraciones."
        : "I design APIs with clear contracts so applications can evolve without breaking existing integrations.",
      reading: {
        href: base + "/blog/notes/api-or-mcp",
        label: es ? "¿Cuándo basta con una API y cuándo añadir MCP?" : "When is an API enough, and when should I add MCP?",
      },
    },
    {
      Icon: Network,
      title: es ? "Sistemas distribuidos" : "Distributed systems",
      detail: es
        ? "Defino las responsabilidades de cada servicio y uso eventos y colas de mensajes para coordinar su trabajo."
        : "I define service boundaries and use events and message queues to coordinate work across services.",
      reading: {
        href: base + "/blog/notes/duplicate-message-delivery",
        label: es
          ? "¿Qué pasa cuando un mensaje se procesa dos veces?"
          : "What happens when a message is processed twice?",
      },
    },
    {
      Icon: Bot,
      title: es ? "IA aplicada" : "Applied AI",
      detail: es
        ? "En mi trabajo diario, elijo el modelo de IA y las habilidades del agente según la tarea. Uso agentes distintos para programar, revisar el código y verificar los requisitos."
        : "I choose AI models and agent skills to suit each task. In my daily workflow, separate agents write code, review it and check it against the requirements.",
      reading: {
        href: base + "/blog/notes/agent-driven-development",
        label: es ? "¿Quién verifica el trabajo de los agentes?" : "Who checks the agents’ work?",
      },
    },
    {
      Icon: Cloud,
      title: es ? "Nube" : "Cloud",
      detail: es
        ? "Desarrollo servicios backend en AWS, gestiono infraestructura con Terraform y monitoreo el rendimiento en producción."
        : "I build backend services on AWS, manage infrastructure with Terraform and monitor performance in production.",
      reading: {
        href: base + "/blog/case-studies/slack-channel-metrics",
        label: es ? "Actualización de métricas de Slack en Amazon Aurora" : "Updating Slack metrics in Amazon Aurora",
      },
    },
  ];
  const cases = await getEntries("case-studies", lang);

  return (
    <div className={styles.landing}>
      <LegacyAnchor />
      <header>
        <Link href={base} className={styles.brand}><Layers /> Juan Herrera</Link>
        <nav>
          <Link href={base} aria-current="page">{es ? "Inicio" : "Home"}</Link>
          <Link prefetch={false} href={base + "/resume"}>{resume}</Link>
          <Link href={base + "/blog"}>Blog</Link>
        </nav>
        <div className={styles.tools}>
          <div className={styles.languages}>
            {(["en", "es"] as const).map(locale =>
              <Link key={locale} href={"/" + locale} hrefLang={locale}
                aria-current={locale === lang ? "page" : undefined}>{locale.toUpperCase()}</Link>
            )}
          </div>
          <a href={contact.linkedin} aria-label="LinkedIn">
            <b aria-hidden="true" className={styles.linkedin}>in</b><span>LinkedIn</span>
          </a>
        </div>
      </header>
      <main>
        <section className={styles.hero}>
          <div>
            <div className={styles.role}>
              <Image src="/images/profile.jpeg" alt="" width={44} height={44} />
              <span>{translations[lang].hero.subtitle}</span>
            </div>
            <h1>
              <span>{es ? "Ingeniería de IA" : "AI engineering"}</span>{" "}
              {es ? "con APIs y" : "built on APIs and"}<br />
              {es ? "sistemas distribuidos." : "distributed systems."}
            </h1>
            <p>{es
              ? "Soy Juan José Herrera Sierra. Llevo más de 12 años desarrollando sistemas backend. Hoy uso IA a diario para programar, diseñar pruebas y revisar código."
              : "I’m Juan José Herrera Sierra. I’ve spent over 12 years building backend systems. Today I use AI daily to write code, design tests and review changes."}</p>
            <div className={styles.actions}>
              <a href="#work">{es ? "Ver casos" : "Explore case studies"} <ArrowDown size={18} /></a>
              <Link prefetch={false} href={base + "/resume"}><FileText size={17} />{es ? "Ver currículum" : "View résumé"}</Link>
            </div>
          </div>
          <div className={styles.stack} aria-hidden="true" />
        </section>
        <div className={styles.overview}>
          <section>
            <h2>{es ? "Qué desarrollo" : "What I build"}</h2>
            {capabilities.map(({ Icon, title, detail, reading }) => (
              <div key={title} className={styles.capability}>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <Link href={reading.href}>
                    {reading.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </section>
          <section className={styles.highlights}>
            <h2>{es ? "Experiencia y habilidades" : "Experience & skills"}</h2>
            {roles.map(({ company, role }) => (
              <p key={company}><strong>{company}</strong> · {role}</p>
            ))}
            <ul aria-label={es ? "Tecnologías" : "Technologies"}>
              {["Python", "Java", "FastAPI", "AWS", "Terraform", "MCP", es ? "Flujos multiagente" : "Multi-agent workflows"].map(skill =>
                <li key={skill}>{skill}</li>
              )}
            </ul>
            <Link prefetch={false} href={base + "/resume"}>
              {es ? "Ver currículum completo" : "View full résumé"} <ArrowRight size={17} />
            </Link>
          </section>
        </div>
        <section id="work" className={styles.work}>
          <div>
            <h2>{es ? "Casos destacados" : "Featured case studies"}</h2>
            <Link href={base + "/blog/case-studies"}>{es ? "Ver todos" : "View all"} <ArrowRight size={17} /></Link>
          </div>
          <div className={styles.cards}>
            {selections.map(({ slug, Icon, ...label }) => {
              const entry = cases.find(item => item.featured && item.slug === slug);
              return entry && (
                <Link key={slug} href={base + "/blog/case-studies/" + slug}>
                  <div><Icon size={22} />{label[lang]}<ArrowUpRight size={20} /></div>
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                </Link>
              );
            })}
          </div>
        </section>
        <section className={styles.contact}>
          <h2>{es ? "¿Hablamos de backend e IA?" : "Let’s talk backend and AI."}</h2>
          <div className={styles.actions}>
            <a href={contact.linkedin}>
              {es ? "Conectemos en LinkedIn" : "Connect on LinkedIn"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <span>Juan José Herrera Sierra</span>
        <a href={contact.github}>GitHub ↗</a>
        <a href={contact.linkedin}>LinkedIn ↗</a>
      </footer>
    </div>
  );
}
