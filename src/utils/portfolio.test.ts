import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterProjectsByCategory,
  formatWhatsAppInquiryText,
  getConfirmedProjectStatusLabel,
  resolveSocialAccounts,
  validateContactForm,
} from './portfolio';
import { PROJECTS } from '../config/projects';
import { TRANSLATIONS } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/brand';

test('validateContactForm rejects empty required fields', () => {
  const errors = validateContactForm(
    { fullName: '', email: '', company: '', subject: '', message: '' },
    TRANSLATIONS.en.contact.form.errors
  );
  assert.equal(errors.fullName, TRANSLATIONS.en.contact.form.errors.fullNameRequired);
  assert.equal(errors.email, TRANSLATIONS.en.contact.form.errors.emailRequired);
  assert.equal(errors.subject, TRANSLATIONS.en.contact.form.errors.subjectRequired);
  assert.equal(errors.message, TRANSLATIONS.en.contact.form.errors.messageRequired);
});

test('validateContactForm validates email format and minimum message length', () => {
  const errors = validateContactForm(
    {
      fullName: 'Amina K.',
      email: 'not-an-email',
      company: 'Optional Org',
      subject: 'Partnership',
      message: 'Too short',
    },
    TRANSLATIONS.fr.contact.form.errors
  );
  assert.equal(errors.fullName, undefined);
  assert.equal(errors.email, TRANSLATIONS.fr.contact.form.errors.emailInvalid);
  assert.equal(errors.message, TRANSLATIONS.fr.contact.form.errors.messageTooShort);
});

test('validateContactForm accepts valid input with optional company omitted', () => {
  const errors = validateContactForm(
    {
      fullName: 'David Mbuyi',
      email: 'david@example.com',
      company: '',
      subject: 'Software Systems Inquiry',
      message: 'We would like to discuss an automation project for Q2.',
    },
    TRANSLATIONS.en.contact.form.errors
  );
  assert.deepEqual(errors, {});
});

test('buildWhatsAppUrl builds clean wa.me links with optional encoded text', () => {
  assert.equal(buildWhatsAppUrl('+243 981 734 354'), 'https://wa.me/243981734354');
  const withMessage = buildWhatsAppUrl(
    BRAND_CONFIG.contact.whatsappDigits,
    formatWhatsAppInquiryText(
      {
        fullName: 'Claire',
        email: 'claire@example.com',
        company: '',
        subject: 'Cyclea',
        message: 'Interested in learning more about Cyclea.',
      },
      'en'
    )
  );
  assert.ok(withMessage.startsWith('https://wa.me/243981734354?text='));
  assert.ok(withMessage.includes('Cyclea'));
});

test('projects config keeps unconfirmed statuses hidden and filters accurately', () => {
  assert.equal(PROJECTS.length, 6);
  for (const project of PROJECTS) {
    assert.equal(
      getConfirmedProjectStatusLabel(project.status, TRANSLATIONS.en.projects.statusLabels),
      null
    );
    assert.equal(project.url, null);
  }

  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 6);
  assert.equal(filterProjectsByCategory(PROJECTS, 'digital-products').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'ai-automation').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'access-events').length, 2);
});

test('bilingual dictionaries provide all six domains and five philosophy principles', () => {
  assert.equal(TRANSLATIONS.en.expertise.items.length, 6);
  assert.equal(TRANSLATIONS.fr.expertise.items.length, 6);
  assert.equal(TRANSLATIONS.en.philosophy.principles.length, 5);
  assert.equal(TRANSLATIONS.fr.philosophy.principles.length, 5);
  assert.equal(TRANSLATIONS.en.vision.perspectives.length, 5);
  assert.equal(TRANSLATIONS.fr.vision.perspectives.length, 5);
  assert.equal(BRAND_CONFIG.slogan.en, "BUILDING WHAT'S NEXT.");
  assert.equal(BRAND_CONFIG.slogan.fr, 'CONSTRUIRE CE QUI VIENT ENSUITE.');
});

test('resolveSocialAccounts includes all 5 platforms disabled by default and activates valid https URLs', () => {
  const defaultResolved = resolveSocialAccounts(BRAND_CONFIG.socialAccounts);
  assert.equal(defaultResolved.length, 5);
  assert.deepEqual(
    defaultResolved.map((s) => s.platform),
    ['facebook', 'instagram', 'tiktok', 'youtube', 'linkedin']
  );
  for (const item of defaultResolved) {
    assert.equal(item.isConfigured, false);
    assert.equal(item.href, null);
  }

  const configured = resolveSocialAccounts([
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/cayo-nexus-corp' },
    { platform: 'instagram', label: 'Instagram', url: 'javascript:alert(1)' },
  ]);
  assert.equal(configured[0].isConfigured, true);
  assert.equal(configured[0].href, 'https://linkedin.com/company/cayo-nexus-corp');
  assert.equal(configured[1].isConfigured, false);
  assert.equal(configured[1].href, null);
});
