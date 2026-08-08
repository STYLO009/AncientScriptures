import { useMemo } from "react"

// A quiet, cinematic ambient backdrop: layered golden glow, two slow-drifting
// "aurora" ribbons for depth, and fine dust motes. Original design in
// Scriptura's own palette — not a copy of any reference video — meant to sit
// behind hero sections.

interface Mote {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
}

function generateMotes(count: number): Mote[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 1 + Math.random() * 2.5,
    duration: 16 + Math.random() * 20,
    delay: -(Math.random() * 24),
    opacity: 0.12 + Math.random() * 0.3,
  }))
}

export function AmbientGlow({ className = "", moteCount = 30 }: { className?: string; moteCount?: number }) {
  const motes = useMemo(() => generateMotes(moteCount), [moteCount])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <style>{`
        @keyframes scriptura-mote-drift {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          12%  { opacity: var(--mote-opacity, 0.2); }
          88%  { opacity: var(--mote-opacity, 0.2); }
          100% { transform: translateY(-140px) translateX(18px); opacity: 0; }
        }
        @keyframes scriptura-aurora-a {
          0%   { transform: translate(-6%, -4%) rotate(0deg) scale(1); }
          50%  { transform: translate(4%, 3%) rotate(4deg) scale(1.12); }
          100% { transform: translate(-6%, -4%) rotate(0deg) scale(1); }
        }
        @keyframes scriptura-aurora-b {
          0%   { transform: translate(5%, 4%) rotate(0deg) scale(1.05); }
          50%  { transform: translate(-5%, -3%) rotate(-5deg) scale(1); }
          100% { transform: translate(5%, 4%) rotate(0deg) scale(1.05); }
        }
        @keyframes scriptura-glow-pulse {
          0%, 100% { opacity: 0.7; }
          50%      { opacity: 1; }
        }
      `}</style>

      {/* Deep base tone */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_15%,rgba(10,6,3,0.10),transparent)] dark:bg-[radial-gradient(ellipse_90%_70%_at_50%_15%,rgba(0,0,0,0.35),transparent)]" />

      {/* Aurora ribbon A — slow drifting golden field */}
      <div
        className="absolute -inset-1/4 blur-3xl"
        style={{
          background: "radial-gradient(ellipse 45% 30% at 35% 30%, rgba(196,154,42,0.16), transparent 70%)",
          animation: "scriptura-aurora-a 22s ease-in-out infinite",
        }}
      />
      {/* Aurora ribbon B — slow drifting warm ember field */}
      <div
        className="absolute -inset-1/4 blur-3xl"
        style={{
          background: "radial-gradient(ellipse 40% 26% at 65% 70%, rgba(139,58,42,0.14), transparent 70%)",
          animation: "scriptura-aurora-b 26s ease-in-out infinite",
        }}
      />

      {/* Golden glow, upper field, gently pulsing */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_18%,rgba(196,154,42,0.14),transparent)]"
        style={{ animation: "scriptura-glow-pulse 8s ease-in-out infinite" }}
      />

      {/* Secondary warm glow, lower field */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_95%,rgba(139,58,42,0.08),transparent)]" />

      {/* Drifting dust motes */}
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute rounded-full bg-accent"
          style={{
            left: `${m.left}%`,
            bottom: "-12px",
            width: m.size,
            height: m.size,
            ["--mote-opacity" as string]: m.opacity,
            animation: `scriptura-mote-drift ${m.duration}s linear ${m.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}