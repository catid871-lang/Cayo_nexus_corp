import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Language } from '../config/brand';
import type { ProjectItem } from '../config/projects';
import type { TranslationSchema } from '../i18n/translations';
import { getConfirmedProjectStatusLabel } from '../utils/portfolio';
import { ProjectMonochromePlate } from './MonochromePlates';

interface ProjectModalProps {
  project: ProjectItem | null;
  language: Language;
  t: TranslationSchema['projects'];
  onClose: () => void;
}

export function ProjectModal({ project, language, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const confirmedStatus = getConfirmedProjectStatusLabel(project.status, t.statusLabels);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl border border-white/20 bg-[#121212] text-white"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modalCloseLabel}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#080808]/90 text-white transition-colors hover:border-white hover:bg-white hover:text-[#080808] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#080808]">
          {project.visual.type === 'photo' ? (
            <img
              src={project.visual.src}
              alt={project.visual.alt[language]}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover grayscale"
            />
          ) : (
            <ProjectMonochromePlate
              variant={project.visual.variant}
              label={project.visual.alt[language]}
            />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#888888]">
            <span>
              {t.modalCategoryLabel}: <strong className="font-medium text-[#D0D0D0]">{project.category[language]}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.modalStatusLabel}:{' '}
              <strong className="font-medium text-[#D0D0D0]">
                {confirmedStatus ?? t.modalUnconfirmedStatus}
              </strong>
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {project.name}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#D0D0D0] sm:text-base">
            {project.extendedBrief[language]}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-white px-6 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#D0D0D0]"
              >
                {t.discoverLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-[#888888]">{t.modalNoUrlNotice}</span>
            )}

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/5"
            >
              {t.modalInquireCta}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
