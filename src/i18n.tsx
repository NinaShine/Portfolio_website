import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'fr' | 'en';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (fr: string, en: string) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = 'portfolio-lang';

const initialLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // localStorage indisponible : on garde le français
  }
  return 'fr';
};

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const t = (fr: string, en: string) => (lang === 'en' ? en : fr);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
};

export const LangSwitch = ({ className = '' }: { className?: string }) => {
  const { lang, setLang } = useLang();
  const base = 'px-2 py-1 text-sm font-semibold rounded-md transition-colors';
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Langue / Language">
      {(['fr', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`${base} ${lang === l ? 'text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          style={lang === l ? { background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' } : undefined}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
