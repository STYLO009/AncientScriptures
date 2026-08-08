import { Mandala } from "./Mandala"
import {
  ABOUT_HERO_EYEBROW, ABOUT_HERO_TITLE_LINES, ABOUT_HERO_SUBTITLE,
  ABOUT_HERO_STATS, ABOUT_HERO_IMAGE,
} from "./data"

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-16 overflow-hidden">
      {/* Full-bleed background photograph, slow zoom */}
      <div className="absolute inset-0">
        <style>{`
          @keyframes scriptura-hero-zoom {
            0%   { transform: scale(1); }
            100% { transform: scale(1.08); }
          }
        `}</style>
        <img
          src={`https://images.unsplash.com/${ABOUT_HERO_IMAGE}?w=1600&h=1200&fit=crop&auto=format&q=80`}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ animation: "scriptura-hero-zoom 30s ease-in-out infinite alternate" }}
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
      </div>

      {/* Background mandala */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Mandala className="w-[900px] h-[900px] text-primary opacity-[0.05]" />
      </div>
      {/* Subtle vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_40%,rgba(26,15,8,0.12)_100%)]" />

      <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center">
        {/* Eyebrow line */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-accent/40" />
          <span
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
          >
            {ABOUT_HERO_EYEBROW}
          </span>
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-accent/40" />
        </div>

        {/* Main heading */}
        <h1
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground mb-8"
        >
          {ABOUT_HERO_TITLE_LINES[0]}
          <br />
          <em className="text-primary italic">{ABOUT_HERO_TITLE_LINES[1]}</em>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-14 leading-relaxed">
          {ABOUT_HERO_SUBTITLE}
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-10 sm:gap-20 flex-wrap">
          {ABOUT_HERO_STATS.map(({ n, label }) => (
            <div key={label} className="text-center">
              <div style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl sm:text-3xl font-bold text-foreground">
                {n}
              </div>
              <div style={{ fontFamily: "'DM Mono', monospace" }} className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-gradient-to-b from-accent/50 to-transparent" />
      </div>
    </section>
  )
}