import { Link } from "react-router-dom"
import { Mandala } from "./Mandala"
import {
  CTA_EYEBROW, CTA_HEADING_LINES, CTA_SUBTITLE,
  CTA_PRIMARY_LABEL, CTA_SECONDARY_LABEL,
} from "./data"

export function CTASection() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Mandala className="w-[600px] h-[600px] text-primary-foreground opacity-[0.04]" />
      </div>
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div
          style={{ fontFamily: "'DM Mono', monospace" }}
          className="text-[9px] uppercase tracking-[0.35em] text-primary-foreground/50 mb-6"
        >
          {CTA_EYEBROW}
        </div>
        <h2
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight"
        >
          {CTA_HEADING_LINES[0]}
          <br />
          <em className="italic">{CTA_HEADING_LINES[1]}</em>
        </h2>
        <p className="text-primary-foreground/70 mb-10 max-w-lg mx-auto leading-relaxed">
          {CTA_SUBTITLE}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/#collections"
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="px-8 py-3 bg-primary-foreground text-primary text-xs uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
          >
            {CTA_PRIMARY_LABEL}
          </Link>
          <Link
            to="/"
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="px-8 py-3 border border-primary-foreground/40 text-primary-foreground text-xs uppercase tracking-[0.15em] hover:bg-primary-foreground/10 transition-colors"
          >
            {CTA_SECONDARY_LABEL}
          </Link>
        </div>
      </div>
    </section>
  )
}