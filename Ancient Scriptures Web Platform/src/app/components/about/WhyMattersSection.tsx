import { motion } from "motion/react"
import { MATTER_EYEBROW, MATTER_HEADING, MATTER_LEAD, MATTER_POINTS } from "./data"

export function WhyMattersSection() {
  return (
    <section className="py-28 lg:py-36">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0, 0.25, 1] }}
        >
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-6 text-center"
          >
            {MATTER_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.08] text-center max-w-3xl mx-auto mb-10"
          >
            {MATTER_HEADING}
          </h2>
          <p
            style={{ fontFamily: "'EB Garamond', serif" }}
            className="text-xl sm:text-2xl text-muted-foreground text-center leading-relaxed max-w-2xl mx-auto mb-20"
          >
            {MATTER_LEAD}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {MATTER_POINTS.map((point, i) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0, 0.25, 1] }}
              className="border-t border-border pt-6"
            >
              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-[10px] uppercase tracking-[0.3em] text-accent mb-3"
              >
                {String(i + 1).padStart(2, "0")} · {point.label}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}