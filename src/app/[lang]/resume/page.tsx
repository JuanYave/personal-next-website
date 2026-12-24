import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return lang === "es"
    ? blogMetadata(lang, "/resume", "Currículum", "Currículum de Juan José Herrera Sierra, ingeniero backend sénior y antiguo líder técnico. Experiencia en APIs, sistemas distribuidos, servidores MCP e IA aplicada.")
    : blogMetadata(lang, "/resume", "Résumé", "Résumé of Juan José Herrera Sierra, senior backend engineer and former tech lead with experience in APIs, distributed systems, MCP servers and applied AI.");
}
import LegacyAnchor from "../LegacyAnchor";
import type { ReactElement } from "react";
import Sidebar from "@/components/Sidebar";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import BlogBanner from "@/components/content/BlogBanner";

export default function Resume(): ReactElement {
  return (
    <>
      <LegacyAnchor />
      <header><BlogBanner /></header>
      <div className="lg:flex min-h-screen">
        {/* Sidebar - Fixed on larger screens, top on mobile */}
        <div className="lg:max-h-screen lg:sticky lg:top-0 lg:h-screen lg:w-80 xl:w-96">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="main-content min-w-0 flex-1">
          <div className="mx-auto max-w-4xl px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
            <div className="space-y-12">
              <AboutSection />
              <ExperienceSection />

              {/* Two-column layout for Skills and Education on desktop */}
              <div className="grid gap-12 lg:grid-cols-2">
                <SkillsSection />
                <EducationSection />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
