import type { LucideIcon } from "lucide-react"

// ── SHARED ────────────────────────────────────────────────────────────────

export interface StatItem {
  n: string
  label: string
}

export interface LanguageOption {
  code: string
  name: string
  native: string
}

// ── HERO SECTION ─────────────────────────────────────────────────────────

export interface HeroStat extends StatItem {}

// ── NAV (self-contained copy used only within the About page) ───────────

export interface NavLinkItem {
  label: string
  href: string
  isRoute?: boolean
}

// ── STORY SECTION ─────────────────────────────────────────────────────────

export interface StoryParagraph {
  id: string
  text: string
}

// ── WHY IT MATTERS SECTION ────────────────────────────────────────────────

export interface MatterPoint {
  id: string
  label: string
  text: string
}

// ── JOURNEY OF WISDOM (TIMELINE) SECTION ──────────────────────────────────

export interface TimelineEvent {
  id: string
  year: string
  title: string
  tradition: string
  description: string
  img: string
}

// ── LOST LIBRARIES SECTION ────────────────────────────────────────────────

export interface LostLibrary {
  id: string
  name: string
  location: string
  era: string
  fate: string
  description: string
  img: string
}

// ── LANGUAGES THROUGH TIME SECTION ────────────────────────────────────────

export interface LanguageEntry {
  id: string
  name: string
  native: string
  family: string
  era: string
  usedFor: string
}

// ── WISDOM WITHOUT BORDERS (VALUES) SECTION ───────────────────────────────

export interface HumanValue {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

// ── HOW SCRIPTURA WORKS (PROCESS) SECTION ─────────────────────────────────

export interface ProcessStep {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

// ── AI & SEMANTIC SEARCH SECTION ─────────────────────────────────────────

export interface AIFeature {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

// ── PRESERVATION NUMBERS (STATS) SECTION ──────────────────────────────────

export interface PreservationStat {
  id: string
  value: number
  suffix: string
  label: string
}

// ── FAQ SECTION ───────────────────────────────────────────────────────────

export interface FAQItem {
  id: string
  question: string
  answer: string
}

// ── AI CHAT WIDGET ────────────────────────────────────────────────────────

export type ChatRole = "user" | "assistant"

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
}

export interface KnowledgeEntry {
  id: string
  keywords: string[]
  answer: string
}