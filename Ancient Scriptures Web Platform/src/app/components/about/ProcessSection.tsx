import { ArrowRight, ArrowDown } from "lucide-react"
import { motion } from "motion/react"
import { PROCESS_EYEBROW, PROCESS_HEADING_LINES, PROCESS_SUBTITLE, PROCESS_STEPS } from "./data"

export function ProcessSection() {
  return (
    <section className="py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-20">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {PROCESS_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
          >
            {PROCESS_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{PROCESS_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {PROCESS_SUBTITLE}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
          {PROCESS_STEPS.map(({ id, icon: Icon, title, description }, i) => (
            <div key={id} className="flex flex-col lg:flex-row items-center gap-2 flex-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0, 0.25, 1] }}
                className="w-full bg-card border border-border p-5 text-center hover:border-accent/40 hover:shadow-md transition-all duration-400"
              >
                <div className="w-9 h-9 mx-auto flex items-center justify-center border border-border text-primary mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <div
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="text-[9px] uppercase tracking-wider text-muted-foreground mb-1"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm font-semibold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </motion.div>

              {i < PROCESS_STEPS.length - 1 && (
                <div className="shrink-0 text-accent/50">
                  <ArrowRight className="hidden lg:block w-4 h-4" />
                  <ArrowDown className="lg:hidden w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}