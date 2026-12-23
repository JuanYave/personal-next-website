"use client";

import Link from "next/link";
import { useLanguage } from "../language/language-provider";

const cases = [
  {
    slug: "reviewing-ai-transaction-tags",
    en: [
      "Reviewing AI tags in Slack",
      "Finance needed to review suggested transaction tags.",
      "I built Slack Block Kit components for reviewers.",
      "Our team built a prototype in five days. Decisions stayed local pending production clearance.",
    ],
    es: [
      "Revisión de etiquetas de IA en Slack",
      "Finanzas necesitaba revisar las etiquetas sugeridas para transacciones.",
      "Desarrollé componentes de revisión con Slack Block Kit.",
      "En cinco días, el equipo creó un prototipo. Las decisiones se guardaron localmente. Faltaba autorización para producción.",
    ],
  },
  {
    slug: "delegated-slack-messaging",
    en: [
      "Delegated messaging in Slack",
      "Bots and delegated posts used separate apps.",
      "I moved delegated posting to the bot platform and integrated internal approvals.",
      "Most customers switched. The team could retire the old app to simplify maintenance.",
    ],
    es: [
      "Envío delegado en Slack",
      "Los bots y el envío delegado usaban aplicaciones distintas.",
      "Migré el envío delegado a la plataforma de bots e integré las aprobaciones internas.",
      "La mayoría de los clientes migró. Ya era posible retirar la aplicación anterior y simplificar el mantenimiento.",
    ],
  },
];

export default function FeaturedCases() {
  const { language } = useLanguage();
  const es = language === "es";
  const labels = es ? ["Problema", "Mi aporte", "Resultado"] : ["Problem", "My contribution", "Outcome"];
  return (
    <section id="casos">
      <h2 className="section-heading">{es ? "Casos destacados" : "Featured case studies"}</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {cases.map(item => {
          const [title, ...lines] = item[language];
          return (
            <article key={item.slug} className="rounded-xl border border-border p-5">
              <h3 className="text-xl font-bold text-accent">
                <Link className="underline underline-offset-4" href={`/${language}/blog/case-studies/${item.slug}`}>{title} &rarr;</Link>
              </h3>
              <dl>{lines.map((line, i) => (
                <div key={i} className="mt-4">
                  <dt className="font-semibold">{labels[i]}</dt>
                  <dd className="text-secondary">{line}</dd>
                </div>
              ))}</dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}
