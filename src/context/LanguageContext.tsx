import { createContext, useContext, useState, ReactNode } from "react";
import translations from "@/constants/translations";
import { Language, LanguageContextProps } from "@/types/language-context";
import { LANGUAGES } from "@/constants";
import { TranslationContent } from "@/types/translations";

const LanguageContext = createContext<LanguageContextProps | undefined>(
  undefined,
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(LANGUAGES.EN);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const newLang = prev === LANGUAGES.EN ? LANGUAGES.VI : LANGUAGES.EN;

      // Log the language switch
      if (typeof window !== "undefined") {
        console.log("[Language] Switched to:", newLang);
      }

      return newLang;
    });
  };

  const getStorySlug = (baseSlug: string): string => {
    return language === LANGUAGES.VI ? `${baseSlug}-vi` : baseSlug;
  };

  const t = <K extends keyof TranslationContent>(
    key: K,
  ): TranslationContent[K] => {
    return translations[language][key];
  };

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, t, getStorySlug }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};