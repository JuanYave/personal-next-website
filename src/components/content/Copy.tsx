"use client";
import { useLanguage } from "../language/language-provider";

export default function Copy({en, es}: {en:string; es:string}) {
  return useLanguage().language === "es" ? es : en;
}
