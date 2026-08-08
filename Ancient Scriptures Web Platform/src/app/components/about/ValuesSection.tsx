import { motion } from "motion/react"
import { VALUES_EYEBROW, VALUES_HEADING_LINES, VALUES_SUBTITLE, HUMAN_VALUES } from "./data"

export function ValuesSection() {
  return (
    <section className="py-28 lg:py-36 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {VALUES_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
          >
            {VALUES_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{VALUES_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {VALUES_SUBTITLE}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HUMAN_VALUES.map(({ id, icon: Icon, title, description }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease: [0.25, 0, 0.25, 1] }}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}