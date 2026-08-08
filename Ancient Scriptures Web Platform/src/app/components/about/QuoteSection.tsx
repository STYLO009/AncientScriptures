import { useState, useEffect } from "react"
import { Quote } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { CornerOrnament } from "./Mandala"
import { ABOUT_QUOTES } from "./data"

export function QuoteSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % ABOUT_QUOTES.length), 7000)
    return () => clearInterval(timer)
  }, [])

  const current = ABOUT_QUOTES[index]

  return (
    <section className="py-24 bg-primary/[0.04] relative overflow-hidden">
      <div className="absolute left-0 top-0 w-20 h-20 text-accent/20">
        <CornerOrnament className="w-full h-full" />
      </div>
      <div className="absolute right-0 bottom-0 w-20 h-20 text-accent/20 rotate-180">
        <CornerOrnament className="w-full h-full" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div
          style={{ fontFamily: "'DM Mono', monospace" }}
          className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-10"
        >
          What Guides Us
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7, ease: [0.25, 0, 0.25, 1] }}
          >
            <div className="flex justify-center mb-8">
              <Quote className="w-10 h-10 text-accent/50" />
            </div>
            <blockquote
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-2xl sm:text-3xl lg:text-4xl italic leading-relaxed text-foreground mb-8"
            >
              &ldquo;{current.text}&rdquo;
            </blockquote>
            <cite
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="not-italic text-xs text-muted-foreground tracking-wider block mb-4"
            >
              — {current.ref} · {current.tradition}
            </cite>
            <div
              style={{ fontFamily: "'EB Garamond', serif" }}
              className="text-lg italic text-accent/70"
            >
              {current.original}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Indicators */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {ABOUT_QUOTES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-px transition-all duration-300 ${i === index ? "w-10 bg-accent" : "w-4 bg-border hover:bg-muted-foreground"}`}
              aria-label={`Quote ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}