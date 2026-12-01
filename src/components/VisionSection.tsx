import type { TranslationSchema } from '../i18n/translations';
import { Reveal, RevealLine } from './Reveal';

interface VisionSectionProps {
  t: TranslationSchema['vision'];
}

export function VisionSection({ t }: VisionSectionProps) {
  return (
    <section
      id="vision"
      className="scroll-mt-16 border-t border-white/10 bg-[#080808] py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Large Architectural Monochrome Image */}
        <Reveal>
          <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#121212]">
            <img
              src="/src/assets/images/cnc_vision_horizon_1796088246277.jpg"
              alt={t.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60"
            />
          </div>
        </Reveal>

        {/* Editorial Vision Content & Future Perspectives */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <RevealLine className="mb-6 h-px w-10 bg-white" />
              <p className="mb-3 text-xs font-medium tracking-[0.08em] text-[#888888]">
                {t.kicker}
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D0D0D0] lg:text-lg">
                {t.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="mb-6 text-xs font-semibold tracking-[0.08em] text-[#888888]">
                {t.perspectivesLabel}
              </p>
              <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                {t.perspectives.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <span className="font-display text-lg font-medium text-white sm:text-xl">
                      {item}
                    </span>
                    <span className="font-display text-xs tracking-widest text-[#888888] tabular-nums">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
