import type { Language } from '../config/brand';
import { BRAND_CONFIG } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import { Reveal, RevealLine } from './Reveal';

interface PhilosophySectionProps {
  language: Language;
  t: TranslationSchema['philosophy'];
}

export function PhilosophySection({ language, t }: PhilosophySectionProps) {
  return (
    <section
      id="philosophy"
      className="scroll-mt-16 border-t border-white/10 bg-[#222222] py-20 lg:scroll-mt-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal>
          <div className="max-w-4xl">
            <RevealLine className="mb-6 h-px w-10 bg-white" />
            <p className="mb-4 text-xs font-medium tracking-[0.08em] text-[#888888]">
              {t.kicker}
            </p>
            <h2
              className="font-display font-bold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', lineHeight: 1.08 }}
            >
              {t.title}
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-white/15 lg:mt-18">
          <ol className="divide-y divide-white/15">
            {t.principles.map((principle, index) => (
              <Reveal key={principle} delay={index * 0.05}>
                <li className="grid grid-cols-1 items-baseline gap-3 py-6 sm:grid-cols-12 sm:py-7">
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#888888] tabular-nums sm:col-span-2">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-xl font-semibold tracking-tight text-white sm:col-span-10 sm:text-2xl">
                    {principle}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
            <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#D0D0D0]">
              {BRAND_CONFIG.slogan[language]}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
