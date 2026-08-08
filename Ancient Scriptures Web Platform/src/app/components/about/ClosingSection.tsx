import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Mandala } from "./Mandala"
import {
  CLOSING_EYEBROW, CLOSING_STATEMENT_LINES, CLOSING_SUBTEXT,
  CLOSING_PRIMARY_LABEL, CLOSING_SECONDARY_LABEL,
} from "./data"

export function ClosingSection() {
  return (
    <section className="py-28 lg:py-40 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Mandala className="w-[700px] h-[700px] text-primary-foreground opacity-[0.04]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.25, 0, 0.25, 1] }}
        >
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[9px] uppercase tracking-[0.35em] text-primary-foreground/50 mb-8"
          >
            {CLOSING_EYEBROW}
          </div>

          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-[1.3] mb-6"
          >
            {CLOSING_STATEMENT_LINES[0]}
            <br />
            <em className="italic">{CLOSING_STATEMENT_LINES[1]}</em>
          </h2>

          <p className="text-primary-foreground/70 mb-12 max-w-lg mx-auto leading-relaxed">
            {CLOSING_SUBTEXT}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/#collections"
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="px-8 py-3 bg-primary-foreground text-primary text-xs uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
            >
              {CLOSING_PRIMARY_LABEL}
            </Link>
            <Link
              to="/"
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="px-8 py-3 border border-primary-foreground/40 text-primary-foreground text-xs uppercase tracking-[0.15em] hover:bg-primary-foreground/10 transition-colors"
            >
              {CLOSING_SECONDARY_LABEL}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}