import { useState } from "react"
import { Plus } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { FAQ_EYEBROW, FAQ_HEADING_LINES, FAQ_ITEMS } from "./data"

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null)

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
          >
            {FAQ_EYEBROW}
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            {FAQ_HEADING_LINES[0]}
            <br />
            <em className="italic text-primary">{FAQ_HEADING_LINES[1]}</em>
          </h2>
        </div>

        <div className="border-t border-border">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} className="border-b border-border">
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left"
                >
                  <span
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-lg sm:text-xl font-semibold text-foreground"
                  >
                    {item.question}
                  </span>
                  <span className="shrink-0 w-7 h-7 flex items-center justify-center border border-border rounded-full text-muted-foreground">
                    <Plus className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-6 max-w-2xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}