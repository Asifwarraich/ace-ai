import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'sv' | 'en';

interface LanguageContextType {
    lang: Language;
    toggleLang: () => void;
    t: (sv: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [lang, setLang] = useState<Language>('sv');

    const toggleLang = () => setLang((l) => (l === 'sv' ? 'en' : 'sv'));
    const t = (sv: string, en: string) => (lang === 'sv' ? sv : en);

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLang = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLang must be used within LanguageProvider');
    return ctx;
};
