import { Sparkles } from "lucide-react"
import { AI_SECTION_EYEBROW, AI_SECTION_HEADING_LINES, AI_SECTION_SUBTITLE, AI_FEATURES } from "./data"

export function AISection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
            >
              {AI_SECTION_EYEBROW}
            </span>
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
          >
            {AI_SECTION_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{AI_SECTION_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {AI_SECTION_SUBTITLE}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {AI_FEATURES.map(({ id, icon: Icon, title, description }) => (
            <div
              key={id}
              className="flex gap-4 bg-card border border-border p-6 hover:border-accent/40 hover:shadow-md transition-all duration-400"
            >
              <div className="w-9 h-9 shrink-0 flex items-center justify-center border border-border text-accent">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-lg font-semibold text-foreground mb-2"
                >
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}