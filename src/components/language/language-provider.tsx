"use client";

import {createContext, useContext, useEffect, type ReactNode} from "react";
import { useRouter } from "next/navigation";

export type Language = "es" | "en";
const LanguageContext = createContext<Language>("es");

export function LanguageProvider({children, language}: {children:ReactNode; language:Language}) {
  useEffect(() => {
    document.cookie = `language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [language]);
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  const router = useRouter();
  function setLanguage(next: Language) {
    const {pathname, search, hash} = window.location;
    const target = pathname.replace(/^\/(es|en)\b/, "/" + next);
    router.push(target + search + (pathname.includes("/blog/") ? "" : hash));
  }
  return {language, setLanguage};
}
