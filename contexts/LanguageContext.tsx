'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

// Language type
type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja';

// Available languages
const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

// Context type
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: typeof languages;
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translations cache
const translationsCache: Record<Language, Record<string, unknown>> = {} as Record<Language, Record<string, unknown>>;

// Get nested value from object
function getNestedValue(obj: Record<string, unknown>, path: string): string | undefined {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && acc !== null) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj) as string | undefined;
}

// Provider component
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [translations, setTranslations] = useState<Record<string, unknown>>({});

  // Load translations
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        // Dynamic import of translations
        const data = await import(`@/locales/${language}.json`);
        translationsCache[language] = data.default || data;
        setTranslations(translationsCache[language]);
      } catch (error) {
        console.error(`Failed to load translations for ${language}:`, error);
        // Fallback to English
        if (language !== 'en') {
          const data = await import('@/locales/en.json');
          setTranslations(data.default || data);
        }
      }
    };

    loadTranslations();
  }, [language]);

  // Set language
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nexusai-language', lang);
    }
  }, []);

  // Initialize from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nexusai-language') as Language | null;
      if (saved && languages.some((l) => l.code === saved)) {
        setLanguageState(saved);
      }
    }
  }, []);

  // Translation function
  const t = useCallback(
    (key: string): string => {
      const value = getNestedValue(translations, key);
      if (value) return value;

      // Fallback to key
      return key;
    },
    [translations]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook to use language context
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Hook to get translation function only
export function useTranslation() {
  const { t } = useLanguage();
  return t;
}

export { languages };
export type { Language };