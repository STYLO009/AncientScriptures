import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  LANGUAGES_EYEBROW, LANGUAGES_HEADING_LINES, LANGUAGES_SUBTITLE, LANGUAGE_ENTRIES,
} from "./data"

export function LanguagesSection() {
  const [activeId, setActiveId] = useState(LANGUAGE_ENTRIES[0].id)
  const active = LANGUAGE_ENTRIES.find((l) => l.id === activeId) ?? LANGUAGE_ENTRIES[0]

  return (
    <section className="py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {LANGUAGES_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
          >
            {LANGUAGES_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{LANGUAGES_HEADING_LINES[1]}</em>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {LANGUAGES_SUBTITLE}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-4 lg:gap-6 items-stretch">
          {/* Language chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 content-start">
            {LANGUAGE_ENTRIES.map((lang) => {
              const isActive = lang.id === activeId
              return (
                <button
                  key={lang.id}
                  onClick={() => setActiveId(lang.id)}
                  className={`text-left border p-4 transition-all duration-300 ${
                    isActive
                      ? "border-accent bg-primary/[0.04]"
                      : "border-border hover:border-accent/40"
                  }`}
                >
                  <div
                    style={{ fontFamily: "'EB Garamond', serif" }}
                    className={`text-2xl mb-1 ${isActive ? "text-primary" : "text-foreground"}`}
                  >
                    {lang.native}
                  </div>
                  <div
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-[9px] uppercase tracking-wider text-muted-foreground"
                  >
                    {lang.name}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Detail panel */}
          <div className="border border-border bg-card p-8 sm:p-10 flex flex-col justify-center min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  style={{ fontFamily: "'EB Garamond', serif" }}
                  className="text-6xl sm:text-7xl text-primary mb-6"
                >
                  {active.native}
                </div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-2xl font-bold text-foreground mb-4"
                >
                  {active.name}
                </h3>
                <div
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-wider text-muted-foreground mb-4"
                >
                  <span>{active.family}</span>
                  <span className="text-border">·</span>
                  <span>{active.era}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Used for: <span className="text-foreground">{active.usedFor}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}