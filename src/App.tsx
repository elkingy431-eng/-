import { useState, createContext, useContext, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EnvironmentalDashboard } from './components/EnvironmentalDashboard';
import { RiskAssessment } from './components/RiskAssessment';
import { InteractiveMap } from './components/InteractiveMap';
import { ReportForm } from './components/ReportForm';
import { MitigationSection } from './components/MitigationSection';
import { NewsSection } from './components/NewsSection';
import { Footer } from './components/Footer';

type Lang = 'en' | 'ar';
interface AppContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  dark: boolean;
  setDark: (d: boolean) => void;
  t: (en: string, ar: string) => string;
  dir: 'ltr' | 'rtl';
}

export const AppContext = createContext<AppContextType>({
  lang: 'en', setLang: () => {}, dark: false, setDark: () => {},
  t: (en) => en, dir: 'ltr',
});

export const useApp = () => useContext(AppContext);

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(false);
  const t = useCallback((en: string, ar: string) => lang === 'en' ? en : ar, [lang]);
  const dir = lang === 'ar' ? 'rtl' as const : 'ltr' as const;

  return (
    <AppContext.Provider value={{ lang, setLang, dark, setDark, t, dir }}>
      <div dir={dir} className={`${dark ? 'dark-mode' : ''} min-h-screen transition-colors duration-500`}
        style={{
          fontFamily: lang === 'ar' ? "'Noto Kufi Arabic', 'Amiri', sans-serif" : "'Inter', sans-serif",
          background: dark ? '#0f1a14' : '#faf6f0',
          color: dark ? '#e4d5b8' : '#3f2e1c',
        }}>
        <Header />
        <main>
          <HeroSection />
          <InteractiveMap />
          <EnvironmentalDashboard />
          <RiskAssessment />
          <ReportForm />
          <MitigationSection />
          <NewsSection />
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}
