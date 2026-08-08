import { motion } from "motion/react"
import { TIMELINE_EYEBROW, TIMELINE_HEADING_LINES, TIMELINE_SUBTITLE, TIMELINE_EVENTS } from "./data"

export function TimelineSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {TIMELINE_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
          >
            {TIMELINE_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{TIMELINE_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {TIMELINE_SUBTITLE}
          </p>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Vertical line */}
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-14">
            {TIMELINE_EVENTS.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.25, 0, 0.25, 1] }}
                className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-6 items-start"
              >
                {/* Dot */}
                <div className="absolute -left-8 sm:-left-12 top-1.5 w-3.5 h-3.5 rounded-full bg-primary border-4 border-background" />

                <div>
                  <div
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-accent mb-2"
                  >
                    <span>{event.year}</span>
                    <span className="text-border">·</span>
                    <span className="text-muted-foreground">{event.tradition}</span>
                  </div>
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-xl font-semibold text-foreground mb-2"
                  >
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                    {event.description}
                  </p>
                </div>

                <div className="w-full sm:w-28 h-20 overflow-hidden border border-border shrink-0 order-first sm:order-last">
                  <img
                    src={`https://images.unsplash.com/${event.img}?w=200&h=160&fit=crop&auto=format&q=80`}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}