import type { TranslationSchema } from '../i18n/translations';
import { ExpertiseMonochromeDetail } from './MonochromePlates';
import { Reveal, RevealLine } from './Reveal';

interface ExpertiseSectionProps {
  t: TranslationSchema['expertise'];
}

export function ExpertiseSection({ t }: ExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      className="scroll-mt-16 border-t border-white/10 bg-[#080808] py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <RevealLine className="mb-6 h-px w-10 bg-white" />
              <p className="mb-3 text-xs font-medium tracking-[0.08em] text-[#888888]">
                {t.kicker}
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#D0D0D0] sm:text-base lg:col-span-6 lg:max-w-xl lg:justify-self-end">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 border-t border-l border-white/10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {t.items.map((item, index) => (
            <Reveal key={item.key} delay={Math.min(index * 0.05, 0.25)}>
              <article className="group flex h-full flex-col justify-between border-r border-b border-white/10 bg-[#080808] p-7 transition-colors duration-300 hover:bg-[#111111] sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <ExpertiseMonochromeDetail domainKey={item.key} />
                  <span className="font-display text-xs font-semibold tracking-widest text-[#888888] tabular-nums">
                    {item.number}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D0D0D0]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
