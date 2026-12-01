import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema['nav'];
}

const SECTION_IDS = ['home', 'projects', 'about', 'expertise', 'contact'] as const;
type NavSectionId = (typeof SECTION_IDS)[number];

export function Navbar({ language, onLanguageChange, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);

      const scrollCursor = window.scrollY + 140;
      let current: NavSectionId = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollCursor) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems: Array<{ id: NavSectionId; href: string; label: string }> = [
    { id: 'home', href: '#home', label: t.home },
    { id: 'about', href: '#about', label: t.about },
    { id: 'projects', href: '#projects', label: t.projects },
    { id: 'expertise', href: '#expertise', label: t.expertise },
    { id: 'contact', href: '#contact', label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/15'
          : 'bg-[#080808]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 lg:h-20 lg:gap-8 lg:px-10">
        {/* Zone 1: CNC Logo + CAYO NEXUS CORP */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          onClick={() => {
            setMobileOpen(false);
            setActiveSection('home');
          }}
        >
          <BrandLogo showFullName />
        </a>

        {/* Zone 2: Desktop Navigation Links with Animated Active Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                  isActive ? 'text-white' : 'text-[#888888] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-px origin-left bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100 group-hover:bg-white/50'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center border border-white/20 bg-[#080808]"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[34px] px-2.5 text-[11px] font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-95 sm:min-h-[36px] sm:px-3 sm:text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                language === 'en'
                  ? 'bg-white text-[#080808]'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={language === 'fr'}
              className={`min-h-[34px] px-2.5 text-[11px] font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-95 sm:min-h-[36px] sm:px-3 sm:text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                language === 'fr'
                  ? 'bg-white text-[#080808]'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-white active:scale-95 sm:h-10 sm:w-10 md:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100 border-t border-white/10' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="min-h-0 bg-[#080808] px-6">
          <ul className="flex flex-col divide-y divide-white/10 py-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => {
                      setMobileOpen(false);
                      setActiveSection(item.id);
                    }}
                    className={`flex min-h-[48px] items-center justify-between font-display text-lg font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-[#888888] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-px w-6 bg-white" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
