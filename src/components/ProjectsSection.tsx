import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Language } from '../config/brand';
import { PROJECTS, type ProjectCategoryKey, type ProjectItem } from '../config/projects';
import type { TranslationSchema } from '../i18n/translations';
import { filterProjectsByCategory, getConfirmedProjectStatusLabel } from '../utils/portfolio';
import { ProjectMonochromePlate } from './MonochromePlates';
import { ProjectModal } from './ProjectModal';
import { Reveal, RevealLine } from './Reveal';

interface ProjectsSectionProps {
  language: Language;
  t: TranslationSchema['projects'];
}

const FILTER_KEYS: ProjectCategoryKey[] = [
  'all',
  'digital-products',
  'ai-automation',
  'access-events',
];

export function ProjectsSection({ language, t }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-white/10 bg-[#080808] py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <RevealLine className="mb-6 h-px w-10 bg-white" />
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.title}
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="group"
              aria-label={t.title}
              className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#101010] p-1"
            >
              {FILTER_KEYS.map((key) => {
                const isActive = activeCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCategory(key)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                      isActive
                        ? 'bg-white text-[#080808]'
                        : 'text-[#888888] hover:text-white'
                    }`}
                  >
                    {t.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 2-Column Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16 lg:gap-10">
          {visibleProjects.map((project, index) => {
            const confirmedStatus = getConfirmedProjectStatusLabel(
              project.status,
              t.statusLabels
            );

            return (
              <Reveal key={project.id} delay={Math.min(index * 0.07, 0.28)}>
                <article className="group flex h-full flex-col border border-white/10 bg-[#0E0E0E] transition-colors duration-300 hover:border-white/30">
                  {/* Monochrome Visual Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    {project.visual.type === 'photo' ? (
                      <img
                        src={project.visual.src}
                        alt={project.visual.alt[language]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover grayscale contrast-105 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] group-hover:contrast-115"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                        <ProjectMonochromePlate
                          variant={project.visual.variant}
                          label={project.visual.alt[language]}
                        />
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-transparent opacity-80"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wide text-[#888888]">
                        <span>{project.category[language]}</span>
                        {confirmedStatus && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#D0D0D0]">{confirmedStatus}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#D0D0D0] sm:text-base">
                        {project.description[language]}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:text-[#D0D0D0] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                      >
                        <span>{t.inspectLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold tracking-wider text-[#D0D0D0] uppercase transition-colors hover:text-white"
                        >
                          {t.discoverLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        language={language}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
