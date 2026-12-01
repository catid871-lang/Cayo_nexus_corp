import { useEffect, useState } from 'react';
import type { Language } from './config/brand';
import { TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { PhilosophySection } from './components/PhilosophySection';
import { VisionSection } from './components/VisionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-white selection:text-[#080808]">
      <Navbar language={language} onLanguageChange={setLanguage} t={t.nav} />

      <main>
        <HeroSection language={language} t={t.hero} />
        <ProjectsSection language={language} t={t.projects} />
        <AboutSection t={t.about} />
        <ExpertiseSection t={t.expertise} />
        <PhilosophySection language={language} t={t.philosophy} />
        <VisionSection t={t.vision} />
        <ContactSection
          language={language}
          t={t.contact}
          socialPendingHint={t.footer.socialPendingHint}
        />
      </main>

      <Footer language={language} navT={t.nav} footerT={t.footer} />
    </div>
  );
}
