import { createContext, useContext, useEffect, useState } from "react";
import { useAdminData } from "./AdminDataContext";
import { translations as defaultTranslations } from "../data/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  // Needs <AdminDataProvider> to wrap <LanguageProvider> in main.jsx.
  const admin = useAdminData();
  const translations = admin?.translations || defaultTranslations;
  const [lang, setLang] = useState("en");

  // Falls back to the file in /data if saved data is missing or broken.
  const t = translations?.[lang] || translations?.en || defaultTranslations.en;

  // Helps screen readers and the browser pick the right font for Hindi and Odia.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, allTranslations: translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside <LanguageProvider>.");
  }
  return ctx;
}