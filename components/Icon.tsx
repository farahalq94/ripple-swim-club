// The 12 stroke icons from the design system (design-system/icons), drawn in currentColor.
const paths = {
  back: { w: 2.2, d: <path d="M15 18l-6-6 6-6" /> },
  "arrow-right": { w: 2.4, d: <path d="M5 12h14M13 6l6 6-6 6" /> },
  "arrow-down": { w: 2.4, d: <path d="M12 5v14M6 13l6 6 6-6" /> },
  check: { w: 2.6, d: <path d="M20 6L9 17l-5-5" /> },
  plus: { w: 2.4, d: <path d="M12 5v14M5 12h14" /> },
  minus: { w: 2.4, d: <path d="M5 12h14" /> },
  star: { w: 2, d: <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" /> },
  alert: { w: 2.2, d: <><circle cx="12" cy="12" r="10" /><path d="M12 7.5v5.5M12 16.5v.5" /></> },
  lock: { w: 2.2, d: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></> },
  calendar: { w: 2.2, d: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></> },
  wave: { w: 2, d: <><circle cx="16" cy="6" r="2.4" /><path d="M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" /><path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" /></> },
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const p = paths[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.w}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p.d}
    </svg>
  );
}
