import { useState, useEffect, useRef } from "react"
import { Globe, Moon, Sun, ChevronDown, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Link } from "react-router-dom"
import { Mandala } from "./Mandala"
import { ABOUT_NAV_LINKS, ABOUT_LANGUAGES } from "./data"

interface NavBarProps {
  dark: boolean
  onToggleDark: () => void
}

export function NavBar({ dark, onToggleDark }: NavBarProps) {
  const [langOpen, setLangOpen] = useState(false)
  const [lang, setLang] = useState(ABOUT_LANGUAGES[0])
  const [mobileMenu, setMobileMenu] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 text-primary">
              <Mandala className="w-full h-full" />
            </div>
            <div className="leading-none">
              <div style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg font-bold tracking-tight text-foreground">
                Scriptura
              </div>
              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="hidden sm:block text-[9px] uppercase tracking-[0.25em] text-muted-foreground"
              >
                Ancient Wisdom
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div
            className="hidden md:flex items-center gap-8"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {ABOUT_NAV_LINKS.map((l) =>
              l.isRoute ? (
                <Link key={l.label} to={l.href} className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.href} className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                  {l.label}
                </a>
              )
            )}
            <span className="text-xs uppercase tracking-[0.15em] text-primary">About</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language picker */}
            <div className="relative hidden sm:block" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 border border-border rounded text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang.native}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-1.5 w-48 bg-card border border-border shadow-xl overflow-hidden z-50"
                  >
                    {ABOUT_LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l); setLangOpen(false) }}
                        style={{ fontFamily: "'DM Mono', monospace" }}
                        className={`w-full text-left px-3 py-2.5 text-[11px] flex items-center justify-between hover:bg-muted transition-colors ${l.code === lang.code ? "text-primary" : "text-foreground"}`}
                      >
                        <span>{l.name}</span>
                        <span className="text-muted-foreground text-xs">{l.native}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme toggle */}
            <button
              onClick={onToggleDark}
              className="w-9 h-9 flex items-center justify-center border border-border rounded hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {dark
                ? <Sun className="w-4 h-4" />
                : <Moon className="w-4 h-4" />
              }
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center border border-border rounded hover:bg-muted transition-colors"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="overflow-hidden border-t border-border md:hidden"
            >
              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="px-4 py-4 flex flex-col gap-1"
              >
                {ABOUT_NAV_LINKS.map((l) =>
                  l.isRoute ? (
                    <Link key={l.label} to={l.href} className="py-2 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  ) : (
                    <a key={l.label} href={l.href} className="py-2 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </a>
                  )
                )}
                <span className="py-2 text-xs uppercase tracking-[0.15em] text-primary">About</span>
                <div className="pt-3 border-t border-border mt-2">
                  <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Language</div>
                  <div className="grid grid-cols-4 gap-1">
                    {ABOUT_LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => setLang(l)}
                        className={`text-[10px] py-1 px-1.5 border rounded text-center transition-colors ${l.code === lang.code ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
                      >
                        {l.code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}