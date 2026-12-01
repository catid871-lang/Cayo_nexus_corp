import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Language } from '../config/brand';
import { BRAND_CONFIG } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import { RevealLine } from './Reveal';

interface HeroSectionProps {
  language: Language;
  t: TranslationSchema['hero'];
}

export function HeroSection({ language, t }: HeroSectionProps) {
  const imageParallaxRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = imageParallaxRef.current;
      if (!el) {
        return;
      }
      const offset = Math.min(window.scrollY * 0.08, 42);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.04)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080808] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Editorial Column with Staggered Reveal */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-16">
          <div>
            <RevealLine className="mb-8 h-px w-12 bg-white" />
            <p
              className="animate-hero-fade-up mb-4 text-xs font-medium tracking-[0.08em] text-[#888888]"
              style={{ animationDelay: '60ms' }}
            >
              {t.kicker}
            </p>
            <h1
              className="animate-hero-fade-up font-display font-bold tracking-tight text-white [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.5rem, 4.4vw, 4.25rem)',
                lineHeight: 1.06,
                animationDelay: '130ms',
              }}
            >
              {t.title}
            </h1>
            <p
              className="animate-hero-fade-up mt-6 max-w-xl text-base leading-relaxed text-[#D0D0D0] lg:text-lg"
              style={{ animationDelay: '220ms' }}
            >
              {t.description}
            </p>

            <div
              className="animate-hero-fade-up mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '310ms' }}
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[#080808] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D0D0D0] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#about"
                className="inline-flex min-h-[48px] items-center justify-center border border-white/30 bg-transparent px-7 py-3.5 text-sm font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white hover:bg-white hover:text-[#080808] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Right Monochrome Photography Column with Cinematic Reveal & Depth */}
        <div className="lg:col-span-6">
          <div className="animate-hero-photo relative h-[420px] w-full overflow-hidden bg-[#111111] sm:h-[520px] lg:h-[640px]">
            <img
              ref={imageParallaxRef}
              src="/src/assets/images/cnc_hero_engineering_1796088245738.jpg"
              alt={t.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center grayscale contrast-110 will-change-transform motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/60 via-transparent to-transparent lg:from-[#080808]/75 lg:via-[#080808]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/55 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Full-width Slogan Strip below split */}
      <div className="mx-auto mt-14 max-w-[1320px] px-6 lg:mt-20 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#888888]">
            {BRAND_CONFIG.slogan[language]}
          </span>
          <span className="text-xs tracking-wider text-[#888888]">
            {BRAND_CONFIG.officialDisplayName} ({BRAND_CONFIG.acronym})
          </span>
        </div>
      </div>
    </section>
  );
}
