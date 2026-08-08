import { Globe } from "lucide-react"
import { Link } from "react-router-dom"
import { Mandala } from "./Mandala"
import { ABOUT_LANGUAGES } from "./data"

const FOOTER_COLUMNS = [
  { heading: "Collections", links: ["Vedas", "Upanishads", "Bhagavad Gītā", "Bible", "Qurʾān", "Tipiṭaka"] },
  { heading: "Explore", links: ["By Theme", "By Era", "By Language", "AI Search", "Comparisons"] },
  { heading: "Community", links: ["Reading Groups", "Annotations", "Scholars", "About Us", "Contact"] },
]

export function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 text-primary">
                <Mandala className="w-full h-full" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg font-bold text-foreground">
                Scriptura
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Bringing the world&rsquo;s sacred wisdom traditions together in a single, reverent digital home — preserved for all who seek.
            </p>
            <div
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="flex items-center gap-2 mt-6 text-[10px] text-muted-foreground"
            >
              <Globe className="w-3 h-3" />
              <span>Available in {ABOUT_LANGUAGES.length} languages</span>
            </div>
          </div>

          {/* Links */}
          {FOOTER_COLUMNS.map(({ heading, links }) => (
            <div key={heading}>
              <h4
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-[9px] uppercase tracking-[0.25em] text-foreground mb-4"
              >
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[10px] text-muted-foreground"
          >
            © 2026 Scriptura · Ancient Texts, Eternal Preservation
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Accessibility", "Open Source"].map((l) => (
              <a
                key={l}
                href="#"
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-[10px] text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}