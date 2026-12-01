import { useState, type FormEvent } from 'react';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import type { Language } from '../config/brand';
import { BRAND_CONFIG } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import {
  buildWhatsAppUrl,
  formatWhatsAppInquiryText,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';
import { Reveal, RevealLine } from './Reveal';
import { SocialLinks } from './SocialLinks';

interface ContactSectionProps {
  language: Language;
  t: TranslationSchema['contact'];
  socialPendingHint: string;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
};

export function ContactSection({
  language,
  t,
  socialPendingHint,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [validatedHandoff, setValidatedHandoff] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(BRAND_CONFIG.contact.whatsappDigits);
  const prefilledWhatsAppUrl = buildWhatsAppUrl(
    BRAND_CONFIG.contact.whatsappDigits,
    formatWhatsAppInquiryText(values, language)
  );

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'company' && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values, t.form.errors);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedHandoff(false);
      return;
    }

    setErrors({});
    // No automated backend email service is connected by default; present honest handoff state.
    setValidatedHandoff(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-white/10 bg-[#222222] py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Coordinates & Discreet Socials Column */}
        <div className="lg:col-span-5">
          <Reveal>
            <RevealLine className="mb-6 h-px w-10 bg-white" />
            <p className="mb-3 text-xs font-medium tracking-[0.08em] text-[#888888]">
              {t.kicker}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#D0D0D0]">
              {t.subtitle}
            </p>

            <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#888888]">
                  {t.phoneLabel}
                </p>
                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-display text-xl font-semibold text-white transition-colors hover:text-[#D0D0D0]"
                >
                  <Phone className="h-4 w-4 text-[#888888]" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-3 bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[#080808] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D0D0D0] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#222222]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t.whatsappCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-3 text-xs text-[#888888]">{t.whatsappHelper}</p>
              </div>

              {/* Discreet Social Icons */}
              <div className="border-t border-white/10 pt-6">
                <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#888888]">
                  {t.socialLabel}
                </p>
                <SocialLinks pendingHint={socialPendingHint} size="sm" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <div className="border border-white/15 bg-[#181818] p-6 sm:p-10">
              {validatedHandoff ? (
                <div role="status" className="space-y-6 py-4">
                  <div className="h-px w-10 bg-white" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t.form.handoffNoticeTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D0D0D0] sm:text-base">
                    {t.form.handoffNoticeBody}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={prefilledWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-6 py-3 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#D0D0D0] active:scale-[0.98]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>{t.form.handoffWhatsAppAction}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setValidatedHandoff(false)}
                      className="inline-flex min-h-[48px] items-center justify-center border border-white/30 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-white/5 active:scale-[0.98]"
                    >
                      {t.form.handoffResetAction}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-medium tracking-wider text-[#D0D0D0] uppercase"
                      >
                        {t.form.fullNameLabel} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder={t.form.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                        className="mt-2 w-full border border-white/15 bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder-[#888888] transition-colors focus:border-white focus:outline-none"
                      />
                      {errors.fullName && (
                        <p id="contact-fullName-error" className="mt-2 text-xs text-white">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-wider text-[#D0D0D0] uppercase"
                      >
                        {t.form.emailLabel} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={t.form.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 w-full border border-white/15 bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder-[#888888] transition-colors focus:border-white focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-2 text-xs text-white">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium tracking-wider text-[#D0D0D0] uppercase"
                      >
                        {t.form.companyLabel}{' '}
                        <span className="font-normal text-[#888888] normal-case">
                          {t.form.companyOptional}
                        </span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={values.company}
                        onChange={(e) => handleFieldChange('company', e.target.value)}
                        placeholder={t.form.companyPlaceholder}
                        className="mt-2 w-full border border-white/15 bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder-[#888888] transition-colors focus:border-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium tracking-wider text-[#D0D0D0] uppercase"
                      >
                        {t.form.subjectLabel} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={values.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        placeholder={t.form.subjectPlaceholder}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        className="mt-2 w-full border border-white/15 bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder-[#888888] transition-colors focus:border-white focus:outline-none"
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" className="mt-2 text-xs text-white">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-wider text-[#D0D0D0] uppercase"
                    >
                      {t.form.messageLabel} <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={t.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 w-full resize-y border border-white/15 bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder-[#888888] transition-colors focus:border-white focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-2 text-xs text-white">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-white px-8 py-3.5 text-sm font-semibold tracking-wide text-[#080808] transition-all duration-200 hover:bg-[#D0D0D0] active:scale-[0.98] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                    >
                      <span>{t.form.submitLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
