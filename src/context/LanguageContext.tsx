import { createContext, ReactNode, useContext } from 'react';

export type Language = 'en' | 'id';


interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: <T>(en: T, id: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);


export function LanguageProvider({ children, lang }: { children: ReactNode; lang: Language }) {
  const setLang = (next: Language) => {
    if (next === lang) return;
    const path = location.pathname.replace(/^\/id(?=\/|$)/, '') || '/';
    location.assign((next === 'id' ? '/id' : '') + path.replace(/\/?$/, '/') + location.search + location.hash);
  };
  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en');
  const t = <T,>(en: T, id: T): T => (lang === 'id' ? id : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
