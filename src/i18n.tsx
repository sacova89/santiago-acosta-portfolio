import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "es" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const languageStorageKey = "santiago-portfolio-language";
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(languageStorageKey);
      if (savedLanguage === "en" || savedLanguage === "es") setLanguage(savedLanguage);
    } catch {
      // The language switch still works when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    if (!ready) return;
    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch {
      // Keep the selected language for the current page if storage is unavailable.
    }
  }, [language, ready]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
