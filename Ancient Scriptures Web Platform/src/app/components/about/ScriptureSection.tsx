import { BookOpen, ArrowRight } from "lucide-react"
import {
  SCRIPTURE_SECTION_EYEBROW, SCRIPTURE_SECTION_HEADING_LINES,
  SCRIPTURE_SECTION_SUBTITLE, SCRIPTURE_HIGHLIGHTS,
} from "./data"

export function ScriptureSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
            >
              {SCRIPTURE_SECTION_EYEBROW}
            </div>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
            >
              {SCRIPTURE_SECTION_HEADING_LINES[0]}
              <br />
              <em className="italic text-primary">{SCRIPTURE_SECTION_HEADING_LINES[1]}</em>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed text-sm sm:text-base">
            {SCRIPTURE_SECTION_SUBTITLE}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SCRIPTURE_HIGHLIGHTS.map((s) => (
            <article
              key={s.id}
              className="group bg-card border border-border overflow-hidden hover:border-accent/40 hover:shadow-md transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden" style={{ backgroundColor: s.gradientFrom }}>
                <img
                  src={`https://images.unsplash.com/${s.img}?w=600&h=300&fit=crop&auto=format&q=80`}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, ${s.gradientTo}F0 0%, ${s.gradientFrom}80 50%, transparent 100%)` }}
                />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <span
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className={`self-start text-[8px] uppercase tracking-[0.2em] px-2 py-0.5 mb-2 ${s.badgeClass}`}
                  >
                    {s.tradition}
                  </span>
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-xl font-bold text-white leading-tight"
                  >
                    {s.name}
                  </h3>
                  <p
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-white/65 text-[10px] mt-0.5"
                  >
                    {s.subtitle}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {s.description}
                </p>
                <div
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground mb-5"
                >
                  <span>{s.era}</span>
                  <span className="text-border">·</span>
                  <span>{s.verses} verses</span>
                  <span className="text-border">·</span>
                  <span>{s.language}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="flex items-center gap-1.5 text-[11px] text-primary uppercase tracking-wider"
                  >
                    Explore
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}