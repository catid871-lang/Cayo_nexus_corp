import { BRAND_CONFIG, type SocialPlatform } from '../config/brand';
import { resolveSocialAccounts } from '../utils/portfolio';

interface SocialLinksProps {
  pendingHint: string;
  size?: 'sm' | 'md';
  className?: string;
}

function SocialPlatformIcon({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6v3.2h2.7V21h3.2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.3 6.9a4.8 4.8 0 0 1-3.4-1.4A4.7 4.7 0 0 1 14.5 2h-3.2v13.2a2.6 2.6 0 1 1-1.9-2.5V9.4a5.8 5.8 0 1 0 5.1 5.8V8.5a7.9 7.9 0 0 0 4.8 1.6V6.9z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2C1.9 9 1.9 12 1.9 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM10 15.2V8.8l5.3 3.2L10 15.2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.5 8.2A1.8 1.8 0 1 1 6.5 4.6a1.8 1.8 0 0 1 0 3.6zM4.9 9.8h3.2V20H4.9V9.8zm5.2 0h3.1v1.4h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V20h-3.2v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6V20h-3.2V9.8z" />
        </svg>
      );
  }
}

export function SocialLinks({
  pendingHint,
  size = 'md',
  className = '',
}: SocialLinksProps) {
  const accounts = resolveSocialAccounts(BRAND_CONFIG.socialAccounts);
  const iconDimensions = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';
  const boxDimensions = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {accounts.map((account) => {
        if (account.isConfigured && account.href) {
          return (
            <li key={account.platform}>
              <a
                href={account.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={account.label}
                title={account.label}
                className={`inline-flex ${boxDimensions} items-center justify-center border border-white/20 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:text-[#D0D0D0] active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white`}
              >
                <SocialPlatformIcon platform={account.platform} className={iconDimensions} />
              </a>
            </li>
          );
        }

        return (
          <li key={account.platform}>
            <span
              role="img"
              aria-label={`${account.label} — ${pendingHint}`}
              aria-disabled="true"
              title={`${account.label} — ${pendingHint}`}
              className={`inline-flex ${boxDimensions} cursor-default items-center justify-center border border-white/10 text-white/40 transition-colors duration-200 hover:border-white/25 hover:text-[#D0D0D0]`}
            >
              <SocialPlatformIcon platform={account.platform} className={iconDimensions} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
