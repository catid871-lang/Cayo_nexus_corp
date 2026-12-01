export type Language = 'en' | 'fr';

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'linkedin';

export interface SocialAccountConfig {
  platform: SocialPlatform;
  label: string;
  /**
   * Set to the real verified profile URL (e.g. 'https://www.linkedin.com/company/...')
   * Keep null until the official account URL is confirmed.
   */
  url: string | null;
}

/**
 * Centralized brand configuration for Cayo Nexus Corp (CNC).
 * Update `officialLogoPath` once the official CNC SVG/PNG asset is placed in /public.
 */
export const BRAND_CONFIG = {
  officialName: 'Cayo Nexus Corp',
  officialDisplayName: 'CAYO NEXUS CORP',
  acronym: 'CNC',
  /** Set to e.g. '/logo-cnc.svg' when the official CNC logo file is provided. */
  officialLogoPath: null as string | null,
  /** Single source of truth for the corporate slogan. */
  slogan: {
    en: "BUILDING WHAT'S NEXT.",
    fr: 'CONSTRUIRE CE QUI VIENT ENSUITE.',
  } satisfies Record<Language, string>,
  contact: {
    phoneDisplay: '+243 981 734 354',
    phoneHref: 'tel:+243981734354',
    whatsappDigits: '243981734354',
    /**
     * Set to true once a real backend contact endpoint (e.g. /api/contact)
     * or email delivery provider is connected.
     */
    emailDeliveryConfigured: false,
    recipientEmail: null as string | null,
  },
  /**
   * Centralized social accounts configuration.
   * Icons with `url: null` remain disabled without a link so no fake URLs are ever exposed.
   */
  socialAccounts: [
    { platform: 'facebook', label: 'Facebook', url: null },
    { platform: 'instagram', label: 'Instagram', url: null },
    { platform: 'tiktok', label: 'TikTok', url: null },
    { platform: 'youtube', label: 'YouTube', url: null },
    { platform: 'linkedin', label: 'LinkedIn', url: null },
  ] as SocialAccountConfig[],
} as const;
