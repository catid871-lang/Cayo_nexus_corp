import type { DomainItem } from '../i18n/translations';

interface ProjectPlateProps {
  variant: 'bks' | 'ticket' | 'invitations';
  label: string;
}

export function ProjectMonochromePlate({ variant, label }: ProjectPlateProps) {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#101010]"
      role="img"
      aria-label={label}
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 72% 28%, rgba(255,255,255,0.16) 0%, rgba(16,16,16,0.95) 68%)',
        }}
      />

      {variant === 'bks' && (
        <svg
          viewBox="0 0 800 600"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="bks-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="url(#bks-grid)" />
          <g stroke="rgba(255,255,255,0.22)" fill="none" strokeWidth="1.2">
            <rect x="140" y="110" width="520" height="320" />
            <line x1="140" y1="210" x2="660" y2="210" />
            <line x1="340" y1="110" x2="340" y2="430" />
            <line x1="500" y1="110" x2="500" y2="430" />
          </g>
          <g stroke="rgba(255,255,255,0.65)" fill="none" strokeWidth="1.5">
            <polyline points="180,360 270,290 340,315 440,220 530,255 620,165" />
            <circle cx="270" cy="290" r="5" fill="#080808" />
            <circle cx="440" cy="220" r="5" fill="#FFFFFF" />
            <circle cx="620" cy="165" r="6" fill="#FFFFFF" />
          </g>
          <g stroke="rgba(255,255,255,0.14)" strokeWidth="1">
            <line x1="80" y1="480" x2="720" y2="480" />
            <line x1="80" y1="60" x2="720" y2="60" />
          </g>
        </svg>
      )}

      {variant === 'ticket' && (
        <svg
          viewBox="0 0 800 600"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.09)" fill="none" strokeWidth="1">
            <line x1="0" y1="150" x2="800" y2="150" />
            <line x1="0" y1="300" x2="800" y2="300" />
            <line x1="0" y1="450" x2="800" y2="450" />
            <line x1="200" y1="0" x2="200" y2="600" />
            <line x1="600" y1="0" x2="600" y2="600" />
          </g>
          <g transform="translate(150, 125)">
            <rect
              x="0"
              y="0"
              width="500"
              height="270"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.5"
            />
            <line
              x1="340"
              y1="0"
              x2="340"
              y2="270"
              stroke="rgba(255,255,255,0.35)"
              strokeDasharray="6 6"
              strokeWidth="1.5"
            />
            <rect x="44" y="48" width="170" height="14" fill="rgba(255,255,255,0.75)" />
            <rect x="44" y="80" width="110" height="6" fill="rgba(255,255,255,0.3)" />
            <rect x="44" y="185" width="230" height="1" fill="rgba(255,255,255,0.25)" />
            <rect x="44" y="206" width="90" height="8" fill="rgba(255,255,255,0.45)" />
            <g fill="rgba(255,255,255,0.65)">
              <rect x="378" y="48" width="84" height="84" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
              <rect x="394" y="64" width="20" height="20" />
              <rect x="426" y="64" width="20" height="20" />
              <rect x="394" y="96" width="20" height="20" />
              <rect x="426" y="96" width="8" height="20" />
              <rect x="440" y="96" width="6" height="20" />
            </g>
            <g fill="rgba(255,255,255,0.45)">
              <rect x="378" y="168" width="4" height="54" />
              <rect x="386" y="168" width="2" height="54" />
              <rect x="394" y="168" width="6" height="54" />
              <rect x="406" y="168" width="3" height="54" />
              <rect x="415" y="168" width="8" height="54" />
              <rect x="429" y="168" width="3" height="54" />
              <rect x="438" y="168" width="5" height="54" />
              <rect x="449" y="168" width="3" height="54" />
              <rect x="458" y="168" width="4" height="54" />
            </g>
          </g>
        </svg>
      )}

      {variant === 'invitations' && (
        <svg
          viewBox="0 0 800 600"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.12)" fill="none" strokeWidth="1">
            <rect x="110" y="70" width="580" height="400" />
            <rect x="170" y="110" width="460" height="320" />
          </g>
          <g stroke="rgba(255,255,255,0.5)" fill="none" strokeWidth="1.4">
            <circle cx="400" cy="250" r="115" />
            <circle cx="400" cy="250" r="78" stroke="rgba(255,255,255,0.25)" />
            <circle cx="400" cy="250" r="36" stroke="rgba(255,255,255,0.75)" />
            <line x1="255" y1="250" x2="545" y2="250" stroke="rgba(255,255,255,0.25)" />
            <line x1="400" y1="105" x2="400" y2="395" stroke="rgba(255,255,255,0.25)" />
            <polygon points="400,192 450,250 400,308 350,250" stroke="rgba(255,255,255,0.6)" />
          </g>
          <g fill="#FFFFFF">
            <rect x="397" y="247" width="6" height="6" />
          </g>
        </svg>
      )}
    </div>
  );
}

interface ExpertiseVisualProps {
  domainKey: DomainItem['key'];
}

export function ExpertiseMonochromeDetail({ domainKey }: ExpertiseVisualProps) {
  return (
    <div className="h-14 w-14 border border-white/15 bg-[#121212] p-2.5 transition-colors duration-300 group-hover:border-white/40">
      <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" aria-hidden="true">
        {domainKey === 'digital' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <rect x="6" y="8" width="36" height="24" />
            <line x1="6" y1="15" x2="42" y2="15" />
            <line x1="16" y1="38" x2="32" y2="38" />
            <line x1="24" y1="32" x2="24" y2="38" />
          </g>
        )}
        {domainKey === 'ai' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <circle cx="24" cy="24" r="15" />
            <circle cx="24" cy="24" r="5" />
            <line x1="24" y1="4" x2="24" y2="9" />
            <line x1="24" y1="39" x2="24" y2="44" />
            <line x1="4" y1="24" x2="9" y2="24" />
            <line x1="39" y1="24" x2="44" y2="24" />
          </g>
        )}
        {domainKey === 'business' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <rect x="8" y="24" width="8" height="16" />
            <rect x="20" y="16" width="8" height="24" />
            <rect x="32" y="8" width="8" height="32" />
          </g>
        )}
        {domainKey === 'automation' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <rect x="6" y="8" width="12" height="12" />
            <rect x="30" y="28" width="12" height="12" />
            <polyline points="18,14 36,14 36,28" />
            <polyline points="30,34 12,34 12,20" />
          </g>
        )}
        {domainKey === 'engineering' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" />
            <line x1="24" y1="6" x2="24" y2="42" />
            <line x1="8" y1="15" x2="40" y2="33" />
          </g>
        )}
        {domainKey === 'experiences' && (
          <g stroke="currentColor" strokeWidth="1.4" className="text-white/80">
            <rect x="8" y="8" width="32" height="32" />
            <rect x="16" y="16" width="16" height="16" />
            <line x1="8" y1="8" x2="16" y2="16" />
            <line x1="40" y1="8" x2="32" y2="16" />
            <line x1="8" y1="40" x2="16" y2="32" />
            <line x1="40" y1="40" x2="32" y2="32" />
          </g>
        )}
      </svg>
    </div>
  );
}
