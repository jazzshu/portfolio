import React from 'react';
import type { CompanyId } from '@/data/portfolio';

export interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Swiss AviationSoftware — Swiss cross + aviation wing motif + clean wordmark
 */
export const SwissAsLogo: React.FC<LogoProps> = ({
  className = 'h-7 w-auto',
  showWordmark = true,
}) => (
  <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      {/* Rounded badge */}
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8.5"
        fill="var(--terracotta-soft)"
        stroke="var(--terracotta)"
        strokeWidth="1.5"
      />
      {/* Aviation wing sweep */}
      <path
        d="M6.5 24.5C12.5 23.2 21.5 19.2 29.5 11.5C25.5 19.2 19.5 24.8 11.5 27.5L6.5 24.5Z"
        fill="var(--accent)"
        fillOpacity="0.45"
      />
      {/* Crisp Swiss cross */}
      <path
        d="M15.75 9.5H20.25V15.75H26.5V20.25H20.25V26.5H15.75V20.25H9.5V15.75H15.75V9.5Z"
        fill="var(--terracotta)"
      />
    </svg>
    {showWordmark && (
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[13px] font-semibold tracking-tight text-ink">
          Swiss-AS
        </span>
        <span className="font-mono text-[9.5px] tracking-wider uppercase text-muted">
          AviationSoftware
        </span>
      </span>
    )}
  </span>
);

/**
 * Accenture — Iconic '>' greater-than accent mark + crisp lowercase wordmark
 */
export const AccentureLogo: React.FC<LogoProps> = ({
  className = 'h-7 w-auto',
  showWordmark = true,
}) => (
  <span className={`inline-flex items-center gap-2 select-none ${className}`}>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8.5"
        fill="var(--accent-soft)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      {/* Iconic greater-than mark */}
      <path
        d="M12.5 11.2L24.5 18L12.5 24.8"
        stroke="var(--accent)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {showWordmark && (
      <span className="relative inline-flex items-baseline font-sans text-[15px] font-bold tracking-tight text-ink">
        accenture
        <span
          className="ml-0.5 font-mono text-[11px] font-bold text-accent -translate-y-1.5"
          aria-hidden="true"
        >
          &gt;
        </span>
      </span>
    )}
  </span>
);

/**
 * Capgemini — Iconic spade/ace flowing curve emblem + wordmark
 */
export const CapgeminiLogo: React.FC<LogoProps> = ({
  className = 'h-7 w-auto',
  showWordmark = true,
}) => (
  <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8.5"
        fill="var(--sage-soft)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      {/* Flowing ace/spade curve */}
      <path
        d="M18 8.5C15.5 13 10 15.8 10 20.5C10 23.6 12.4 25.5 14.9 25.5C16.3 25.5 17.3 24.8 18 23.8C18.7 24.8 19.7 25.5 21.1 25.5C23.6 25.5 26 23.6 26 20.5C26 15.8 20.5 13 18 8.5Z"
        stroke="var(--sage)"
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill="var(--sage-soft)"
      />
      <path
        d="M18 23.8V28M15 28H21"
        stroke="var(--sage)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
    {showWordmark && (
      <span className="font-sans text-[14.5px] font-semibold tracking-tight text-ink">
        Capgemini
      </span>
    )}
  </span>
);

/**
 * Cineca — Geometric supercomputing node/prism emblem + wordmark
 */
export const CinecaLogo: React.FC<LogoProps> = ({
  className = 'h-7 w-auto',
  showWordmark = true,
}) => (
  <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8.5"
        fill="var(--accent-soft)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      {/* Geometric hexagonal supercomputing lattice */}
      <polygon
        points="18,7.5 27,12.75 27,23.25 18,28.5 9,23.25 9,12.75"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 7.5V18M18 18L27 23.25M18 18L9 23.25"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="2.3" fill="var(--terracotta)" />
    </svg>
    {showWordmark && (
      <span className="font-mono text-[13.5px] font-semibold tracking-[0.14em] uppercase text-ink">
        CINECA
      </span>
    )}
  </span>
);

/**
 * University of Bologna — Alma Mater Studiorum crest emblem (est. 1088)
 */
export const UniboLogo: React.FC<LogoProps> = ({
  className = 'h-7 w-auto',
  showWordmark = true,
}) => (
  <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        fill="var(--terracotta-soft)"
        stroke="var(--terracotta)"
        strokeWidth="1.5"
      />
      <circle
        cx="18"
        cy="18"
        r="12.2"
        stroke="var(--terracotta)"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity="0.7"
      />
      {/* Classical crest shield & open book motif */}
      <path
        d="M12.5 13.2H23.5V19.6C23.5 23.2 18 25.8 18 25.8C18 25.8 12.5 23.2 12.5 19.6V13.2Z"
        stroke="var(--terracotta)"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="var(--surface)"
      />
      <path
        d="M18 13.2V25.2M13.5 17.5H22.5"
        stroke="var(--accent)"
        strokeWidth="1.4"
      />
    </svg>
    {showWordmark && (
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[13px] font-semibold text-ink">
          University of Bologna
        </span>
        <span className="font-mono text-[9.5px] tracking-wider uppercase text-muted">
          Alma Mater · 1088
        </span>
      </span>
    )}
  </span>
);

export interface CompanyLogoProps extends LogoProps {
  id: CompanyId;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  id,
  className,
  showWordmark = true,
}) => {
  switch (id) {
    case 'swiss-as':
      return <SwissAsLogo className={className} showWordmark={showWordmark} />;
    case 'accenture':
      return <AccentureLogo className={className} showWordmark={showWordmark} />;
    case 'capgemini':
      return <CapgeminiLogo className={className} showWordmark={showWordmark} />;
    case 'cineca':
      return <CinecaLogo className={className} showWordmark={showWordmark} />;
    case 'unibo':
      return <UniboLogo className={className} showWordmark={showWordmark} />;
  }
};
