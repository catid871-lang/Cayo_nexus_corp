import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  showFullName?: boolean;
  className?: string;
}

export function BrandLogo({ showFullName = true, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3.5 whitespace-nowrap shrink-0 ${className}`}>
      {BRAND_CONFIG.officialLogoPath ? (
        <img
          src={BRAND_CONFIG.officialLogoPath}
          alt={BRAND_CONFIG.officialName}
          className="h-7 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      ) : (
        <span
          className="inline-flex items-center justify-center border border-white/35 px-2 py-1 font-display text-[11px] font-bold tracking-[0.2em] text-white sm:px-2.5 sm:text-xs"
          aria-hidden="true"
        >
          {BRAND_CONFIG.acronym}
        </span>
      )}
      {showFullName && (
        <span className="font-display text-[11px] font-semibold tracking-[0.12em] text-white uppercase sm:text-xs sm:tracking-[0.16em] lg:text-sm">
          {BRAND_CONFIG.officialDisplayName}
        </span>
      )}
    </span>
  );
}
