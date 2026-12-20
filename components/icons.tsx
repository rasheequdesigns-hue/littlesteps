import type { ReactElement, SVGProps } from "react";

/**
 * Single, tree-shakeable icon set for the whole site.
 * Stroke icons inherit `currentColor`; the WhatsApp glyph is filled.
 * Keeping icons in one file makes them trivial to swap for a CMS icon field.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const paths: Record<string, ReactElement> = {
  /* Navigation */
  home: (
    <g {...stroke}>
      <path d="M4 10.5L12 4l8 6.5" />
      <path d="M6 9.8V19a1 1 0 0 0 1 1h3.5v-5h3V20H17a1 1 0 0 0 1-1V9.8" />
    </g>
  ),
  /* Programs */
  blocks: (
    <g {...stroke}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </g>
  ),
  sprout: (
    <g {...stroke}>
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3 2.7-6 6-6h1v1c0 3.3-2.7 6-6 6h-1z" />
      <path d="M12 14c0-3.3-2.7-6-6-6H5v1c0 3.3 2.7 6 6 6h1z" />
      <path d="M8 21h8" />
    </g>
  ),
  book: (
    <g {...stroke}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 5.5v15" />
      <path d="M19 18v3H6.5" />
      <path d="M9 7.5h6" />
    </g>
  ),
  heart: (
    <g {...stroke}>
      <path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7 2.7C19 15.6 12 20 12 20z" />
    </g>
  ),
  senses: (
    <g {...stroke}>
      <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12" />
      <path d="M11 12V4.5a1.5 1.5 0 0 1 3 0V12" />
      <path d="M14 12V6.5a1.5 1.5 0 0 1 3 0V14" />
      <path d="M17 11.5a1.5 1.5 0 0 1 3 0v3A6.5 6.5 0 0 1 13.5 21h-1A6.5 6.5 0 0 1 6 14.5V13a1.5 1.5 0 0 1 3 0" />
    </g>
  ),
  story: (
    <g {...stroke}>
      <path d="M12 7.5S10.5 5 7.5 5A4.5 4.5 0 0 0 3 9.5v9A4.5 4.5 0 0 1 7.5 16c3 0 4.5 2.5 4.5 2.5z" />
      <path d="M12 7.5S13.5 5 16.5 5A4.5 4.5 0 0 1 21 9.5v9A4.5 4.5 0 0 0 16.5 16c-3 0-4.5 2.5-4.5 2.5z" />
    </g>
  ),
  palette: (
    <g {...stroke}>
      <path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-.9 2-1.8 0-1.6-1.6-1.7-1.6-3 0-1 .9-1.7 2-1.7H17a4 4 0 0 0 4-4c0-4.1-4-7.5-9-7.5z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7.5" r="1" />
      <circle cx="14.5" cy="7" r="1" />
    </g>
  ),

  /* Routine & safety */
  sun: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </g>
  ),
  apple: (
    <g {...stroke}>
      <path d="M12 8c-3 0-5 2.2-5 5.5S9.4 21 12 21s5-4.2 5-7.5S15 8 12 8z" />
      <path d="M12 8V5.5" />
      <path d="M12 5.5c1.6 0 2.5-1 2.5-2.5-1.7 0-2.5 1-2.5 2.5z" />
    </g>
  ),
  ball: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3c3 2.6 4.5 5.6 4.5 9s-1.5 6.4-4.5 9" />
      <path d="M12 3C9 5.6 7.5 8.6 7.5 12s1.5 6.4 4.5 9" />
    </g>
  ),
  shield: (
    <g {...stroke}>
      <path d="M12 3l7 3v5.5c0 4.3-3 7.6-7 9.5-4-1.9-7-5.2-7-9.5V6z" />
      <path d="M9.2 12l1.9 1.9 3.7-3.8" />
    </g>
  ),
  camera: (
    <g {...stroke}>
      <path d="M4 8h2.5l1.3-2h8.4l1.3 2H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.2" />
    </g>
  ),
  users: (
    <g {...stroke}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 6.1" />
      <path d="M17.5 14.4A5.5 5.5 0 0 1 20.5 20" />
    </g>
  ),
  hands: (
    <g {...stroke}>
      <path d="M8 12.5V6a1.5 1.5 0 0 1 3 0v5" />
      <path d="M11 11V5a1.5 1.5 0 0 1 3 0v6" />
      <path d="M14 11.5V7a1.5 1.5 0 0 1 3 0v7.5a6 6 0 0 1-6 6h-.5A6 6 0 0 1 5 14.5V12a1.5 1.5 0 0 1 3 0v.5" />
    </g>
  ),
  drop: (
    <g {...stroke}>
      <path d="M12 3.5S6 10 6 14a6 6 0 0 0 12 0c0-4-6-10.5-6-10.5z" />
    </g>
  ),
  key: (
    <g {...stroke}>
      <circle cx="8" cy="15" r="3.5" />
      <path d="M10.6 12.6L19 4.2" />
      <path d="M16.5 6.7l2.2 2.2" />
      <path d="M14 9.2l1.8 1.8" />
    </g>
  ),
  medkit: (
    <g {...stroke}>
      <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M12 11.5v4M10 13.5h4" />
    </g>
  ),

  /* Notices */
  megaphone: (
    <g {...stroke}>
      <path d="M4 10.5v3a1.5 1.5 0 0 0 1.5 1.5H7l6 3.5V6.5L7 10.5H5.5A1.5 1.5 0 0 0 4 12z" />
      <path d="M17 9.5a4 4 0 0 1 0 5" />
      <path d="M7 15v3.5" />
    </g>
  ),
  star: (
    <g {...stroke}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9z" />
    </g>
  ),
  receipt: (
    <g {...stroke}>
      <path d="M6 3h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 20z" />
      <path d="M9 8h6M9 12h6" />
    </g>
  ),

  /* Contact & UI */
  phone: (
    <g {...stroke}>
      <path d="M6.5 3.5h2.2l1.5 3.7-1.8 1.4a11 11 0 0 0 5 5l1.4-1.8 3.7 1.5v2.2a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" />
    </g>
  ),
  mail: (
    <g {...stroke}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7.5l8 5.5 8-5.5" />
    </g>
  ),
  map: (
    <g {...stroke}>
      <path d="M12 21s6.5-5.4 6.5-10.5A6.5 6.5 0 0 0 5.5 10.5C5.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.3" r="2.4" />
    </g>
  ),
  clock: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.2 2" />
    </g>
  ),
  check: (
    <g {...stroke}>
      <path d="M4.5 12.5l5 5 10-11" />
    </g>
  ),
  chevronDown: (
    <g {...stroke}>
      <path d="M6 9.5l6 6 6-6" />
    </g>
  ),
  arrowRight: (
    <g {...stroke}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </g>
  ),
  arrowUp: (
    <g {...stroke}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </g>
  ),
  menu: (
    <g {...stroke}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
  ),
  close: (
    <g {...stroke}>
      <path d="M6 6l12 12M18 6L6 18" />
    </g>
  ),
  languages: (
    <g {...stroke}>
      <path d="M3 5.5h8" />
      <path d="M7 3.5v2c0 4-1.8 7-4 8.5" />
      <path d="M5 9.5c1.6 2.6 3.4 4.2 5.5 5" />
      <path d="M13 20.5l3.6-9h1.8l3.6 9" />
      <path d="M14.6 17h6.2" />
    </g>
  ),
  sparkles: (
    <g {...stroke}>
      <path d="M12 4l1.6 4.1L18 9.7l-4.4 1.6L12 15.4l-1.6-4.1L6 9.7l4.4-1.6z" />
      <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </g>
  ),
  clock2: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8.5V12l2.5 1.6" />
    </g>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.2h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.76 9.76 0 0 0 12.04 2zm0 1.8c2.15 0 4.17.84 5.69 2.36a8 8 0 0 1 2.36 5.68c0 4.44-3.61 8.05-8.06 8.05a8.1 8.1 0 0 1-4.12-1.13l-.3-.17-3.06.8.82-2.98-.19-.31a8 8 0 0 1-1.23-4.27c0-4.44 3.62-8.05 8.06-8.05zm-2.9 4.1c-.14 0-.37.05-.56.26-.19.21-.73.71-.73 1.74s.75 2.02.85 2.16c.1.14 1.46 2.33 3.6 3.2 1.78.72 2.14.58 2.53.54.39-.04 1.25-.51 1.43-1 .18-.5.18-.92.13-1-.05-.09-.19-.14-.4-.24-.21-.11-1.25-.62-1.44-.69-.19-.07-.33-.1-.47.1-.14.21-.54.69-.66.83-.12.14-.24.16-.45.05-.21-.1-.89-.33-1.7-1.05-.63-.56-1.05-1.25-1.17-1.46-.12-.21-.01-.33.09-.43.09-.09.21-.24.31-.36.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.36-.05-.11-.46-1.15-.64-1.57-.17-.41-.34-.36-.47-.36z"
    />
  ),
};

export type IconName = keyof typeof paths;

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName | string;
  /** Width & height in px (defaults to 24). */
  size?: number;
}

export function Icon({ name, size = 24, className, ...rest }: IconProps) {
  const glyph = paths[name] ?? paths.sparkles;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  );
}
