import type { Language } from '../config/brand';
import { BRAND_CONFIG } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import { buildWhatsAppUrl } from '../utils/portfolio';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  language: Language;
  navT: TranslationSchema['nav'];
  footerT: TranslationSchema['footer'];
}

export function Footer({ language, navT, footerT }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#home', label: navT.home },
    { href: '#about', label: navT.about },
    { href: '#projects', label: navT.projects },
    { href: '#expertise', label: navT.expertise },
    { href: '#contact', label: navT.contact },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#080808] py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Identity Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <BrandLogo showFullName />
            </a>
            <p className="mt-5 font-display text-sm font-medium text-[#D0D0D0]">
              {footerT.groupTagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#888888]">
              {footerT.description}
            </p>
            <p className="mt-5 font-display text-xs font-semibold tracking-[0.24em] text-white">
              {BRAND_CONFIG.slogan[language]}
            </p>

            {/* Primary Social Links Group */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-4 font-display text-xs font-semibold tracking-[0.18em] text-[#D0D0D0]">
                {footerT.followTitle}
              </p>
              <SocialLinks pendingHint={footerT.socialPendingHint} size="md" />
            </div>
          </div>

          {/* Secondary Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#888888]">
              {footerT.navigationTitle}
            </p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#D0D0D0] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#888888]">
              {footerT.contactTitle}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#D0D0D0]">
              <li>
                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {BRAND_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(BRAND_CONFIG.contact.whatsappDigits)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#888888] sm:flex-row sm:items-center">
          <p>{footerT.copyright(currentYear)}</p>
        </div>
      </div>
    </footer>
  );
}
