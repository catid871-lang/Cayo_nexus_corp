import type { Language, SocialAccountConfig, SocialPlatform } from '../config/brand';
import type { ProjectCategoryKey, ProjectItem, ProjectStatus } from '../config/projects';

export interface ContactFormValues {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<
  Record<'fullName' | 'email' | 'subject' | 'message', string>
>;

export interface ResolvedSocialAccount {
  platform: SocialPlatform;
  label: string;
  href: string | null;
  isConfigured: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues,
  messages: {
    fullNameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    subjectRequired: string;
    messageRequired: string;
    messageTooShort: string;
  }
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = messages.fullNameRequired;
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = messages.emailInvalid;
  }

  if (!values.subject.trim()) {
    errors.subject = messages.subjectRequired;
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = messages.messageRequired;
  } else if (trimmedMessage.length < 15) {
    errors.message = messages.messageTooShort;
  }

  return errors;
}

export function formatWhatsAppInquiryText(
  values: ContactFormValues,
  lang: Language
): string {
  const header =
    lang === 'fr'
      ? 'Bonjour Cayo Nexus Corp (CNC),'
      : 'Hello Cayo Nexus Corp (CNC),';
  const companyLine = values.company.trim()
    ? `\n${lang === 'fr' ? 'Entreprise' : 'Company'}: ${values.company.trim()}`
    : '';
  return [
    header,
    '',
    `${lang === 'fr' ? 'Nom' : 'Name'}: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}${companyLine}`,
    `${lang === 'fr' ? 'Sujet' : 'Subject'}: ${values.subject.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, text?: string): string {
  const sanitizedDigits = phoneDigits.replace(/\D/g, '');
  const base = `https://wa.me/${sanitizedDigits}`;
  if (!text || !text.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(text.trim())}`;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  categoryKey: ProjectCategoryKey
): ProjectItem[] {
  if (categoryKey === 'all') {
    return projects;
  }
  return projects.filter((project) => project.categoryKey === categoryKey);
}

export function getConfirmedProjectStatusLabel(
  status: ProjectStatus | null,
  labels: Record<ProjectStatus, string>
): string | null {
  if (!status) {
    return null;
  }
  return labels[status] ?? null;
}

export function resolveSocialAccounts(
  accounts: readonly SocialAccountConfig[]
): ResolvedSocialAccount[] {
  return accounts.map((account) => {
    const trimmed = account.url?.trim() ?? '';
    const isValidHttpUrl = /^https?:\/\/.+/i.test(trimmed);
    return {
      platform: account.platform,
      label: account.label,
      href: isValidHttpUrl ? trimmed : null,
      isConfigured: isValidHttpUrl,
    };
  });
}
