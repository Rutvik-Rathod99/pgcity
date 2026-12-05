'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  formatLocaleCurrency,
  formatLocaleDate,
  getLocaleForLanguage,
  translateMessage,
  translateStatusValue,
  type Language,
  type LocaleCode,
  type Translations,
} from '../lib/i18n';

const STORAGE_KEY = 'pgcity_language';

interface LanguageContextType {
  language: Language;
  locale: LocaleCode;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;
  formatDate: (value?: string | Date | null, options?: Intl.DateTimeFormatOptions) => string;
  formatCurrency: (value?: number | null) => string;
  translateStatus: (rawStatus?: string | null) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  const syncDom = useCallback((lang: Language) => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-language', lang);
    document.documentElement.lang = lang;
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === 'en' || saved === 'hi' || saved === 'gu') {
        setLanguageState(saved);
        syncDom(saved);
      } else {
        syncDom('en');
      }
    } catch {
      syncDom('en');
    }
  }, [syncDom]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      syncDom(lang);
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // ignore storage errors
      }
    },
    [syncDom]
  );

  const locale = getLocaleForLanguage(language);
  const t = useCallback((key: keyof Translations) => translateMessage(language, key), [language]);
  const formatDate = useCallback(
    (value?: string | Date | null, options?: Intl.DateTimeFormatOptions) =>
      formatLocaleDate(language, value, options),
    [language]
  );
  const formatCurrency = useCallback(
    (value?: number | null) => formatLocaleCurrency(language, value),
    [language]
  );
  const translateStatus = useCallback(
    (rawStatus?: string | null) => translateStatusValue(language, rawStatus),
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{ language, locale, setLanguage, t, formatDate, formatCurrency, translateStatus }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
