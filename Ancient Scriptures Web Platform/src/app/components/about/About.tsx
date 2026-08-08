import { useState } from "react"
import { NavBar } from "./NavBar"
import { Footer } from "./Footer"
import { GeoBorder } from "./Mandala"
import { CinematicBackground } from "../shared/CinematicBackground"
import { HeroSection } from "./HeroSection"
import { StorySection } from "./StorySection"
import { WhyMattersSection } from "./WhyMattersSection"
import { TimelineSection } from "./TimelineSection"
import { LostLibrariesSection } from "./LostLibrariesSection"
import { LanguagesSection } from "./LanguagesSection"
import { ValuesSection } from "./ValuesSection"
import { ProcessSection } from "./ProcessSection"
import { AISection } from "./AISection"
import { StatsSection } from "./StatsSection"
import { FAQSection } from "./FAQSection"
import { ClosingSection } from "./ClosingSection"

export default function About() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? "dark" : ""}>
      <div
        className="min-h-screen bg-background text-foreground transition-colors duration-500"
        style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
      >
        <CinematicBackground />

        <NavBar dark={dark} onToggleDark={() => setDark((d) => !d)} />

        <HeroSection />

        <div className="h-8 overflow-hidden">
          <GeoBorder className="w-full h-full text-border/70" id="about-gb1" />
        </div>

        <StorySection />

        <div className="h-8 overflow-hidden">
          <GeoBorder className="w-full h-full text-border/70" id="about-gb2" />
        </div>

        <WhyMattersSection />

        <TimelineSection />

        <LostLibrariesSection />

        <LanguagesSection />

        <ValuesSection />

        <ProcessSection />

        <AISection />

        <StatsSection />

        <FAQSection />

        <ClosingSection />

        <Footer />
      </div>
    </div>
  )
}