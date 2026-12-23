import { blogMetadata, type PageProps } from "@/lib/metadata";

export async function generateMetadata({params}: PageProps) {
  const {lang} = await params;
  return lang === "es"
    ? blogMetadata(lang, "", "Ingeniero de backend sénior", "Currículum de Juan José Herrera Sierra, ingeniero de backend y antiguo líder técnico. Casos de arquitectura y notas de ingeniería.")
    : blogMetadata(lang, "", "Senior Backend Engineer", "Resume, architecture case studies and engineering notes by Juan José Herrera Sierra, senior backend engineer and former tech lead.");
}
import FeaturedCases from "@/components/content/FeaturedCases";
/**
 * Home page component for Juan Herrera's personal website
 * Two-column layout with sidebar and main content
 */
import type { ReactElement } from "react";
import Sidebar from "@/components/Sidebar";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import BlogBanner from "@/components/content/BlogBanner";

export default function Home(): ReactElement {
  return (
    <>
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

              <FeaturedCases />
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
