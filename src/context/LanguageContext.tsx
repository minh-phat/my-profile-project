"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { uiTranslations, profileData, Profile } from "@/config/profile";

type Locale = "vi" | "en";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (section: keyof typeof uiTranslations.vi, key: string) => string;
  tCategory: (key: string) => string;
  profile: Profile;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>("vi");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale") as Locale;
    if (savedLocale === "vi" || savedLocale === "en") {
      setLocaleState(savedLocale);
    } else {
      // Try to detect user browser language
      const browserLang = navigator.language.split("-")[0];
      if (browserLang === "vi" || browserLang === "en") {
        setLocaleState(browserLang as Locale);
      }
    }
    setMounted(true);
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("locale", newLocale);
  };

  const t = (section: keyof typeof uiTranslations.vi, key: string): string => {
    try {
      const sectionData = uiTranslations[locale][section] as any;
      if (sectionData && sectionData[key]) {
        return sectionData[key];
      }
      // Fallback to vi
      return (uiTranslations.vi[section] as any)[key] || key;
    } catch {
      return key;
    }
  };

  const tCategory = (key: string): string => {
    try {
      const cats = uiTranslations[locale].skills.categories as any;
      if (cats && cats[key]) {
        return cats[key];
      }
      return (uiTranslations.vi.skills.categories as any)[key] || key;
    } catch {
      return key;
    }
  };

  const profile = profileData[locale];

  // During SSR or before hydration, render children with default "vi" state.
  // This prevents layout/hydration mismatch but allows switching on mount.
  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, tCategory, profile }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
