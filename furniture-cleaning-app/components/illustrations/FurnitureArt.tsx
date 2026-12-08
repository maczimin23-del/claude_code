import type { SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement>;

/**
 * Собственные плоские иллюстрации мебели — вместо généric-иконок из
 * библиотеки. Общий язык: мягкий градиент-заливка + один контрастный
 * контур, 64×64 вьюбокс, единая палитра (управляется currentColor для
 * контура и CSS-переменными --art-a/--art-b для градиента заливки).
 */

function Base({ children, ...props }: ArtProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {children}
    </svg>
  );
}

export function SofaStraightArt(props: ArtProps) {
  return (
    <Base {...props}>
      <defs>
        <linearGradient id="sofaStraightFill" x1="8" y1="20" x2="56" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--art-a)" />
          <stop offset="1" stopColor="var(--art-b)" />
        </linearGradient>
      </defs>
      <rect x="10" y="30" width="44" height="16" rx="5" fill="url(#sofaStraightFill)" />
      <path
        d="M8 42v6a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3v-4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M56 42v6a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3v-4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="10" y="30" width="44" height="16" rx="5" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M14 30v-8a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v8"
        fill="url(#sofaStraightFill)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M22 30v-9M32 30v-9M42 30v-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
    </Base>
  );
}

export function SofaCornerArt(props: ArtProps) {
  return (
    <Base {...props}>
      <defs>
        <linearGradient id="sofaCornerFill" x1="8" y1="14" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--art-a)" />
          <stop offset="1" stopColor="var(--art-b)" />
        </linearGradient>
      </defs>
      <path
        d="M12 46V22a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v4h12a4 4 0 0 1 4 4v16"
        fill="url(#sofaCornerFill)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="9" y="38" width="16" height="12" rx="4" fill="url(#sofaCornerFill)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="25" y="38" width="24" height="12" rx="4" fill="url(#sofaCornerFill)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M10 50v3a2.4 2.4 0 0 0 2.4 2.4h.2a2.4 2.4 0 0 0 2.4-2.4v-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M48 50v3a2.4 2.4 0 0 0 2.4 2.4h.2a2.4 2.4 0 0 0 2.4-2.4v-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </Base>
  );
}

export function ArmchairArt(props: ArtProps) {
  return (
    <Base {...props}>
      <defs>
        <linearGradient id="armchairFill" x1="12" y1="14" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--art-a)" />
          <stop offset="1" stopColor="var(--art-b)" />
        </linearGradient>
      </defs>
      <path
        d="M16 44V22a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v8"
        fill="url(#armchairFill)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="10" y="28" width="8" height="18" rx="3.5" fill="url(#armchairFill)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="46" y="28" width="8" height="18" rx="3.5" fill="url(#armchairFill)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="16" y="36" width="32" height="12" rx="4" fill="url(#armchairFill)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M14 46v3.4a2.6 2.6 0 0 0 2.6 2.6 2.6 2.6 0 0 0 2.6-2.6V48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44.8 46v3.4a2.6 2.6 0 0 0 2.6 2.6 2.6 2.6 0 0 0 2.6-2.6V48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </Base>
  );
}

export function ChairArt(props: ArtProps) {
  return (
    <Base {...props}>
      <defs>
        <linearGradient id="chairFill" x1="16" y1="10" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--art-a)" />
          <stop offset="1" stopColor="var(--art-b)" />
        </linearGradient>
      </defs>
      <rect x="18" y="10" width="28" height="18" rx="4" fill="url(#chairFill)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="14" y="30" width="36" height="10" rx="3.5" fill="url(#chairFill)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18 40 15 54M46 40l3 14M24 40l-1.4 14M40 40l1.4 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </Base>
  );
}

export function MattressArt(props: ArtProps) {
  return (
    <Base {...props}>
      <defs>
        <linearGradient id="mattressFill" x1="8" y1="18" x2="56" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--art-a)" />
          <stop offset="1" stopColor="var(--art-b)" />
        </linearGradient>
      </defs>
      <rect x="8" y="20" width="48" height="24" rx="6" fill="url(#mattressFill)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 28h48" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      <circle cx="18" cy="24" r="1.6" fill="currentColor" opacity="0.55" />
      <circle cx="32" cy="24" r="1.6" fill="currentColor" opacity="0.55" />
      <circle cx="46" cy="24" r="1.6" fill="currentColor" opacity="0.55" />
    </Base>
  );
}

export const FURNITURE_ART: Record<string, (props: ArtProps) => React.JSX.Element> = {
  sofa_straight: SofaStraightArt,
  sofa_corner: SofaCornerArt,
  armchair: ArmchairArt,
  chair: ChairArt,
  mattress: MattressArt,
};
