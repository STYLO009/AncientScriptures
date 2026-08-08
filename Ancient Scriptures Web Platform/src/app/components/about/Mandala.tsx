// Sacred geometry SVGs used across the About page.
// Intentionally a self-contained copy of the components in App.tsx so that
// App.tsx (and the Home page it renders) never needs to be imported from or
// modified for the About page to share the same visual language.

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      {[175, 155, 132, 110, 85, 55].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 5" />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse
          key={`outer-${i}`} cx="200" cy="48" rx="12" ry="36"
          stroke="currentColor" strokeWidth="0.45" opacity="0.65"
          transform={`rotate(${i * 22.5} 200 200)`}
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={`inner-${i}`} cx="200" cy="118" rx="9" ry="26"
          stroke="currentColor" strokeWidth="0.5" opacity="0.55"
          transform={`rotate(${i * 45} 200 200)`}
        />
      ))}
      <polygon
        points="200,135 218,168 254,168 226,190 236,225 200,205 164,225 174,190 146,168 182,168"
        stroke="currentColor" strokeWidth="0.55" opacity="0.45"
      />
      <line x1="200" y1="25" x2="200" y2="375" stroke="currentColor" strokeWidth="0.25" opacity="0.3" />
      <line x1="25" y1="200" x2="375" y2="200" stroke="currentColor" strokeWidth="0.25" opacity="0.3" />
      <line x1="75" y1="75" x2="325" y2="325" stroke="currentColor" strokeWidth="0.2" opacity="0.2" />
      <line x1="325" y1="75" x2="75" y2="325" stroke="currentColor" strokeWidth="0.2" opacity="0.2" />
      <circle cx="200" cy="200" r="5" fill="currentColor" opacity="0.4" />
      <circle cx="200" cy="200" r="12" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
    </svg>
  )
}

export function GeoBorder({ className = "", id = "gb0" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 800 32" className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={id} x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect x="8" y="8" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="0.6" transform="rotate(45 16 16)" />
          <circle cx="16" cy="16" r="2.5" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="16" x2="6" y2="16" stroke="currentColor" strokeWidth="0.35" />
          <line x1="26" y1="16" x2="32" y2="16" stroke="currentColor" strokeWidth="0.35" />
        </pattern>
      </defs>
      <rect width="800" height="32" fill={`url(#${id})`} />
    </svg>
  )
}

export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" fill="none">
      <path d="M0 60 L0 0 L60 0" stroke="currentColor" strokeWidth="1" />
      <path d="M0 60 L0 10 L50 10" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
      <circle cx="6" cy="6" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="14" cy="14" r="1.5" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.4" />
    </svg>
  )
}