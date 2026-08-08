import { Flame } from "lucide-react"
import { motion } from "motion/react"
import {
  LIBRARIES_EYEBROW, LIBRARIES_HEADING_LINES, LIBRARIES_SUBTITLE,
  LOST_LIBRARIES, LIBRARIES_CLOSING,
} from "./data"

export function LostLibrariesSection() {
  return (
    <section className="py-28 lg:py-36 bg-[#120b06] text-[#f0e6d8] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,154,42,0.10),transparent)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-5">
            <Flame className="w-3.5 h-3.5 text-amber-500/70" />
            <span
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-[10px] uppercase tracking-[0.35em] text-[#c9b89a]"
            >
              {LIBRARIES_EYEBROW}
            </span>
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] mb-8"
          >
            {LIBRARIES_HEADING_LINES[0]}
            <br />
            <em className="italic text-amber-500">{LIBRARIES_HEADING_LINES[1]}</em>
          </h2>
          <p style={{ fontFamily: "'EB Garamond', serif" }} className="text-lg sm:text-xl text-[#c9b89a] leading-relaxed max-w-2xl mx-auto">
            {LIBRARIES_SUBTITLE}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {LOST_LIBRARIES.map((lib, i) => (
            <motion.article
              key={lib.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group border border-[#3a2c1a] overflow-hidden"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${lib.img}?w=600&h=500&fit=crop&auto=format&q=80`}
                  alt={lib.name}
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120b06] via-[#120b06]/40 to-transparent" />
              </div>
              <div className="p-6">
                <div style={{ fontFamily: "'DM Mono', monospace" }} className="text-[9px] uppercase tracking-[0.2em] text-amber-500/80 mb-2">
                  {lib.location} · {lib.era}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold mb-1">
                  {lib.name}
                </h3>
                <div style={{ fontFamily: "'DM Mono', monospace" }} className="text-[10px] uppercase tracking-wider text-[#c9b89a] mb-4">
                  {lib.fate}
                </div>
                <p className="text-sm text-[#c9b89a] leading-relaxed">
                  {lib.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontFamily: "'EB Garamond', serif" }}
          className="text-lg sm:text-xl italic text-center text-[#c9b89a] max-w-2xl mx-auto mt-20 leading-relaxed"
        >
          {LIBRARIES_CLOSING}
        </motion.p>
      </div>
    </section>
  )
}