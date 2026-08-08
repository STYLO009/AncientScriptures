import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"
import { STATS_EYEBROW, STATS_HEADING_LINES, PRESERVATION_STATS } from "./data"

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const duration = 1600
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      setDisplay(Math.round(easeOutExpo(progress) * value))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[9px] uppercase tracking-[0.35em] text-primary-foreground/60 mb-4"
          >
            {STATS_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight"
          >
            {STATS_HEADING_LINES[0]}
            <br />
            <em className="italic">{STATS_HEADING_LINES[1]}</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {PRESERVATION_STATS.map((stat) => (
            <div key={stat.id} className="text-center">
              <div
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-2"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-[10px] uppercase tracking-[0.15em] text-primary-foreground/60 max-w-[16ch] mx-auto leading-relaxed"
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}