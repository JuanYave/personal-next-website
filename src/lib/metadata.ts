import type { Metadata } from "next";
import type { Language } from "@/components/language/language-provider";

export type PageProps = { params: Promise<{lang: Language}> };
export function blogMetadata(lang: Language, path: string, name: string, description: string, date?: string): Metadata {
  const title = name + " | Juan José Herrera Sierra";
  const url = "/" + lang + path;
  return {
    title, description,
    alternates: { canonical: url, languages: { es: "/es"+path, en: "/en"+path } },
    openGraph: {
      title, description, url, locale: lang === "es" ? "es_MX" : "en_US",
      ...(path.split("/").length === 4 ? { type: "article", publishedTime: date } : { type: "website" }),
    },
    twitter: { card: "summary", title, description },
  };
}
