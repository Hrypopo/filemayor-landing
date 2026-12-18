/**
 * The FileMayor mark — the same three gold lines as the favicon. One source
 * for the nav, footer and anywhere else the brand appears. Fixed colours so
 * it reads as the same object (like an app icon) in light and dark themes.
 */
export function Mark({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="7" fill="#0d0b0a" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="6.5" fill="none" stroke="rgba(212,175,55,0.22)" />
      <g stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round">
        <line x1="7" y1="11" x2="25" y2="11" />
        <line x1="11" y1="16" x2="21" y2="16" />
        <line x1="7" y1="21" x2="25" y2="21" />
      </g>
    </svg>
  );
}
