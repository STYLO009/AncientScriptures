import { CornerOrnament } from "./Mandala"
import { MISSION_EYEBROW, MISSION_HEADING_LINES, MISSION_STATEMENT, MISSION_PILLARS } from "./data"

export function MissionSection() {
  return (
    <section className="py-24 bg-primary/[0.04] relative overflow-hidden">
      <div className="absolute left-0 top-0 w-20 h-20 text-accent/20">
        <CornerOrnament className="w-full h-full" />
      </div>
      <div className="absolute right-0 bottom-0 w-20 h-20 text-accent/20 rotate-180">
        <CornerOrnament className="w-full h-full" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {MISSION_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8"
          >
            {MISSION_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{MISSION_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
            {MISSION_STATEMENT}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {MISSION_PILLARS.map(({ id, icon: Icon, title, description }) => (
            <div
              key={id}
              className="bg-card border border-border p-6 hover:border-accent/40 hover:shadow-md transition-all duration-400"
            >
              <div className="w-9 h-9 flex items-center justify-center border border-border text-primary mb-5">
                <Icon className="w-4 h-4" />
              </div>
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
          ))}
        </div>
      </div>
    </section>
  )
}