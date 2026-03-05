import { LANGUAGES } from "@/constants";
import { TranslationContent } from "./translations";

export type Language = keyof typeof LANGUAGES;

export type LanguageContextProps = {
  language: Language;
  toggleLanguage: () => void;
  t: <K extends keyof TranslationContent>(key: K) => TranslationContent[K];
  getStorySlug: (baseSlug: string) => string; // NEW
};