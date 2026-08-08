import {
  Landmark, Sparkles, SearchCode, Languages as LanguagesIcon, BrainCircuit,
  ScanLine, Network, Compass,
  HeartHandshake, Scale, Sun, Shield, HandHeart, Timer, Anchor,
} from "lucide-react"
import type {
  HeroStat, LanguageOption, NavLinkItem, StoryParagraph, MatterPoint,
  TimelineEvent, LostLibrary, LanguageEntry, HumanValue, ProcessStep,
  AIFeature, PreservationStat, FAQItem, KnowledgeEntry,
} from "./types"

// ── SHARED NAV (self-contained copy for the About page) ─────────────────

export const ABOUT_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", isRoute: true },
  { label: "Collections", href: "/#collections" },
  { label: "Traditions", href: "/#traditions" },
  { label: "Scholars", href: "/#scholars" },
]

export const ABOUT_LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", native: "English" },
  { code: "sa", name: "Sanskrit", native: "संस्कृत" },
  { code: "ar", name: "Arabic", native: "العربية" },
  { code: "he", name: "Hebrew", native: "עִברִית" },
]

// ── HERO SECTION ─────────────────────────────────────────────────────────

export const ABOUT_HERO_EYEBROW = "Our Story · Our Purpose"

export const ABOUT_HERO_TITLE_LINES = ["Preserving Wisdom,", "Bridging Traditions"]

export const ABOUT_HERO_SUBTITLE =
  "Scriptura began as a simple question: what would it mean to hold humanity's sacred texts — Vedic, Buddhist, Christian, Islamic, Taoist — side by side, in their own words, without hierarchy between them? This is our answer."

export const ABOUT_HERO_STATS: HeroStat[] = [
  { n: "9", label: "Traditions" },
  { n: "300K+", label: "Verses" },
  { n: "8", label: "Languages" },
  { n: "2021", label: "Founded" },
]

export const ABOUT_HERO_IMAGE = "photo-1481627834876-b7833e8f5570"

// ── STORY SECTION ─────────────────────────────────────────────────────────

export const STORY_EYEBROW = "The Long Version"

export const STORY_HEADING_LINES = ["Why We Built", "Scriptura"]

export const STORY_IMAGE = "photo-1508107536691-b1449928187d"

export const STORY_PARAGRAPHS: StoryParagraph[] = [
  {
    id: "p1",
    text:
      "It started with a disagreement. Two members of a small reading circle — one raised on the Gītā, the other on the Gospels — kept talking past each other, each reaching for a scripture the other had never opened. Every comparison meant a trip to a different book, a different translator, a different set of footnotes with no shared vocabulary between them.",
  },
  {
    id: "p2",
    text:
      "So the group started building a shared reference by hand: original verses, side-by-side translations, rough notes on where traditions echoed one another and where they diverged. What began as a private study aid for a dozen people quietly outgrew the notebook it started in.",
  },
  {
    id: "p3",
    text:
      "Scriptura is that notebook, rebuilt for anyone who has ever wanted to read beyond the tradition they were born into — without a single verse being simplified, stripped of context, or quietly ranked above another to make the interface tidier.",
  },
  {
    id: "p4",
    text:
      "We are not scholars claiming final authority on any of these texts. We are custodians trying to get out of the way — presenting each scripture as faithfully as we can, in its own words first, so the reader can meet it directly.",
  },
]

// ── WHY ANCIENT SCRIPTURES MATTER SECTION ─────────────────────────────────

export const MATTER_EYEBROW = "First Principles"

export const MATTER_HEADING = "Why Ancient Scriptures Matter"

export const MATTER_LEAD =
  "A scripture is rarely just a religious document. It is a civilization's memory of itself — its earliest attempts to name what suffering means, what is owed to one another, and what endures past a single lifetime."

export const MATTER_POINTS: MatterPoint[] = [
  { id: "history", label: "History", text: "These texts are often the oldest continuous written records a culture has — outlasting the empires, languages, and cities that produced them." },
  { id: "philosophy", label: "Philosophy", text: "Long before formal philosophy existed as a discipline, scripture was already asking what is real, what is good, and what a person owes the world." },
  { id: "culture", label: "Culture", text: "Art, law, architecture, and ritual across every civilization trace back to verses that told people how to live alongside one another." },
  { id: "language", label: "Language", text: "Many classical languages survive today largely because sacred texts were copied, chanted, and taught generation after generation." },
  { id: "identity", label: "Identity", text: "For billions of people, scripture is not history at all — it is a living text that still shapes how they understand who they are." },
  { id: "preservation", label: "Preservation", text: "Every generation that failed to pass a text forward meant a permanent loss of how an entire people once understood existence." },
]

// ── THE JOURNEY OF WISDOM (TIMELINE) SECTION ──────────────────────────────

export const TIMELINE_EYEBROW = "Across Millennia"

export const TIMELINE_HEADING_LINES = ["The Journey", "of Wisdom"]

export const TIMELINE_SUBTITLE =
  "Long before printing presses or archives, these words survived by being memorized, chanted, copied by hand, and carried across generations who had never met and never would."

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "rigveda",
    year: "c. 1500 BCE",
    title: "The Ṛigveda Is Composed",
    tradition: "Hindu",
    description:
      "Over a thousand hymns take shape in early Vedic Sanskrit and are preserved by exact oral recitation — a memorization tradition so precise it kept the text virtually unchanged for three millennia before it was ever written down.",
    img: "photo-1544947950-fa07a98d237f",
  },
  {
    id: "upanishads",
    year: "c. 800–200 BCE",
    title: "The Upanishads Take Shape",
    tradition: "Hindu",
    description:
      "Successive generations of teachers and students record dialogues probing the nature of self and reality, forming the philosophical core later systematized as Vedānta.",
    img: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    id: "tao",
    year: "c. 600–400 BCE",
    title: "The Tao Te Ching Is Written",
    tradition: "Taoist",
    description:
      "In 81 short chapters, Lǎozǐ sets down a philosophy of simplicity and non-action that will shape Chinese thought, governance, and art for the next two thousand years.",
    img: "photo-1547981609-4b6bfe67ca0b",
  },
  {
    id: "tripitaka",
    year: "c. 500–29 BCE",
    title: "The Buddhist Canon Is Compiled",
    tradition: "Buddhist",
    description:
      "The Buddha's discourses, preserved orally by monastic communities for centuries, are eventually written onto palm leaves in Sri Lanka — the first Buddhist scripture ever committed to a fixed text.",
    img: "photo-1528360983277-13d401cdc186",
  },
  {
    id: "bible",
    year: "c. 1200 BCE – 100 CE",
    title: "The Hebrew and Christian Scriptures Form",
    tradition: "Christian",
    description:
      "Across more than a millennium, law, poetry, prophecy, and gospel are composed, copied, and assembled — first in Hebrew, later in Koine Greek — into what becomes the Bible.",
    img: "photo-1504052434569-70ad5836ab65",
  },
  {
    id: "quran",
    year: "610–632 CE",
    title: "The Qurʾān Is Revealed",
    tradition: "Islamic",
    description:
      "Recited by the Prophet Muḥammad over more than two decades and preserved through parallel oral and written transmission, the Qurʾān becomes one of the most exactly memorized texts in human history.",
    img: "photo-1542816417-0983c9c9ad53",
  },
]

// ── THE LOST LIBRARIES SECTION ────────────────────────────────────────────

export const LIBRARIES_EYEBROW = "What We Have Already Lost"

export const LIBRARIES_HEADING_LINES = ["The Lost", "Libraries"]

export const LIBRARIES_SUBTITLE =
  "Digitization is not a convenience. It is a response to a pattern that has repeated for as long as writing has existed: knowledge concentrated in one place is knowledge one fire away from disappearing forever."

export const LOST_LIBRARIES: LostLibrary[] = [
  {
    id: "alexandria",
    name: "The Library of Alexandria",
    location: "Alexandria, Egypt",
    era: "c. 3rd century BCE – 3rd century CE",
    fate: "Gradual destruction",
    description:
      "Once the largest repository of written knowledge in the ancient world, holding an estimated hundreds of thousands of scrolls. It was not lost in a single dramatic fire but through centuries of neglect, conflict, and gradual decline — an entire era of scholarship reduced to fragments and secondhand references.",
    img: "photo-1507842217343-583bb7270b66",
  },
  {
    id: "nalanda",
    name: "Nālandā University",
    location: "Bihar, India",
    era: "c. 5th–12th century CE",
    fate: "Destroyed, 1193 CE",
    description:
      "For over 700 years, Nālandā drew scholars from across Asia to study Buddhist philosophy, logic, and medicine. Its library reportedly burned for months after the university was destroyed — a loss of texts that, by some accounts, has never been fully reconstructed.",
    img: "photo-1524995997946-a1c2e315a42f",
  },
  {
    id: "house-of-wisdom",
    name: "The House of Wisdom",
    location: "Baghdad, Iraq",
    era: "c. 8th–13th century CE",
    fate: "Destroyed, 1258 CE",
    description:
      "A center of translation and research where scholars rendered Greek, Persian, and Sanskrit works into Arabic, preserving classical knowledge that would otherwise have vanished from Europe entirely. Accounts describe its manuscripts thrown into the Tigris in such numbers that the river ran black with ink.",
    img: "photo-1544716278-ca5e3f4abd8c",
  },
]

export const LIBRARIES_CLOSING =
  "Every one of these institutions believed its collection was permanent. None of them were wrong to preserve what they had — only wrong to assume a single copy, in a single place, would be enough."

// ── LANGUAGES THROUGH TIME SECTION ────────────────────────────────────────

export const LANGUAGES_EYEBROW = "The Vessels of Meaning"

export const LANGUAGES_HEADING_LINES = ["Languages", "Through Time"]

export const LANGUAGES_SUBTITLE =
  "A translation is never neutral. Something is always gained and something is always risked in the space between one language's words and another's. This is why Scriptura shows the original script first — translation is offered as a bridge, never a replacement."

export const LANGUAGE_ENTRIES: LanguageEntry[] = [
  { id: "sanskrit", name: "Sanskrit", native: "संस्कृत", family: "Indo-Aryan", era: "c. 1500 BCE", usedFor: "Vedas, Upanishads, Gītā, epics" },
  { id: "pali", name: "Pali", native: "Pāli", family: "Prakrit", era: "c. 500 BCE", usedFor: "Buddhist Tipiṭaka" },
  { id: "hebrew", name: "Hebrew", native: "עִברִית", family: "Semitic", era: "c. 1200 BCE", usedFor: "Hebrew Bible / Old Testament" },
  { id: "greek", name: "Greek", native: "Ελληνικά", family: "Hellenic", era: "c. 1st century CE", usedFor: "New Testament, Septuagint" },
  { id: "arabic", name: "Arabic", native: "العربية", family: "Semitic", era: "7th century CE", usedFor: "Qurʾān, ḥadīth" },
  { id: "chinese", name: "Classical Chinese", native: "文言文", family: "Sino-Tibetan", era: "c. 600 BCE", usedFor: "Tao Te Ching, Analects" },
  { id: "latin", name: "Latin", native: "Latina", family: "Italic", era: "4th century CE", usedFor: "Vulgate, early commentary" },
  { id: "english", name: "English", native: "English", family: "Germanic", era: "Contemporary", usedFor: "Modern translation on Scriptura" },
]

// ── WISDOM WITHOUT BORDERS (VALUES) SECTION ───────────────────────────────

export const VALUES_EYEBROW = "What Every Tradition Shares"

export const VALUES_HEADING_LINES = ["Wisdom Without", "Borders"]

export const VALUES_SUBTITLE =
  "We don't compare traditions to rank them. We notice, instead, how often they arrive at the same human concerns — from entirely different starting points, in entirely different centuries."

export const HUMAN_VALUES: HumanValue[] = [
  { id: "compassion", icon: HeartHandshake, title: "Compassion", description: "From the Buddhist mettā to Christian charity to Islamic raḥma — the instinct to relieve another's suffering appears in every tradition on Scriptura." },
  { id: "truth", icon: Sun, title: "Truth", description: "Satya in the Vedas, ṣidq in Islamic ethics, aletheia in the Gospels — truthfulness is treated as a discipline, not a convenience, across every scripture." },
  { id: "love", icon: HandHeart, title: "Love", description: "Bhakti, agapē, ʿishq — traditions that never encountered one another independently arrived at love as a path toward the divine." },
  { id: "peace", icon: Shield, title: "Peace", description: "Śānti, salām, and shalom don't just mean the absence of conflict — in each tradition, they describe a state of right relationship with the world." },
  { id: "forgiveness", icon: Timer, title: "Forgiveness", description: "Kṣamā, maghfirah, and forgiveness in the Gospels all treat releasing a grievance as a discipline that frees the one who forgives, not just the forgiven." },
  { id: "discipline", icon: Anchor, title: "Discipline", description: "Tapas, ṣawm, and monastic rule — every tradition on Scriptura holds that freedom is cultivated through voluntary restraint, not the absence of it." },
  { id: "hope", icon: Sparkles, title: "Hope", description: "Whether framed as liberation, salvation, or the Tao's quiet return to balance, every tradition insists that present suffering is not the final word." },
  { id: "justice", icon: Scale, title: "Justice", description: "Dharma, ʿadl, and mishpat each describe a moral order larger than any individual — one that traditions across the world hold people accountable to." },
]

// ── HOW SCRIPTURA WORKS (PROCESS) SECTION ─────────────────────────────────

export const PROCESS_EYEBROW = "From Manuscript to Meaning"

export const PROCESS_HEADING_LINES = ["How Scriptura", "Works"]

export const PROCESS_SUBTITLE =
  "Every verse you read on Scriptura passes through the same disciplined pipeline — no shortcuts taken between the original manuscript and what appears on your screen."

export const PROCESS_STEPS: ProcessStep[] = [
  { id: "source", icon: Landmark, title: "Ancient Scripture", description: "Work begins from a recognized critical edition in the text's original script." },
  { id: "digitize", icon: ScanLine, title: "Digitization", description: "The original script is transcribed character-by-character and checked against the source edition." },
  { id: "translate", icon: LanguagesIcon, title: "Translation", description: "Scholars and practitioners produce a transliteration and translation, preserving structure and meaning." },
  { id: "search", icon: SearchCode, title: "Semantic Search", description: "Verses are indexed by meaning, not just keywords, so related passages surface across traditions." },
  { id: "ai", icon: BrainCircuit, title: "AI Understanding", description: "A language model builds contextual understanding of theme, tone, and cross-tradition parallels." },
  { id: "crossref", icon: Network, title: "Cross-Reference", description: "Related verses across traditions are linked, so a single query returns a fuller picture." },
  { id: "discovery", icon: Compass, title: "Knowledge Discovery", description: "You search, compare, and read — meeting each scripture in its own words, with context intact." },
]

// ── AI & SEMANTIC SEARCH SECTION ─────────────────────────────────────────

export const AI_SECTION_EYEBROW = "Beyond Keyword Search"

export const AI_SECTION_HEADING_LINES = ["Search by Meaning,", "Not Just Words"]

export const AI_SECTION_SUBTITLE =
  "A search for 'letting go of the self' will never match the word 'nirvāṇa' or 'kenosis' by keyword alone. Our semantic search is built to close that gap."

export const AI_FEATURES: AIFeature[] = [
  { id: "meaning", icon: Sparkles, title: "Meaning-Aware Matching", description: "Queries are matched to verses by underlying meaning, so a search in plain English can surface a Sanskrit or Arabic passage that speaks to it." },
  { id: "cross-tradition", icon: SearchCode, title: "Cross-Tradition Results", description: "Results are never limited to a single scripture — a single query can return relevant passages from all nine collections at once." },
  { id: "language", icon: LanguagesIcon, title: "Multilingual by Design", description: "Search works whether you type in English, Sanskrit, Arabic, or any of our eight supported languages, and returns results across all of them." },
  { id: "context", icon: BrainCircuit, title: "Contextual Suggestions", description: "As you type, suggested themes and passages surface in real time, helping you discover verses you didn't know to look for." },
]

// ── PRESERVATION NUMBERS (STATS) SECTION ──────────────────────────────────

export const STATS_EYEBROW = "By The Numbers"

export const STATS_HEADING_LINES = ["Preservation,", "Measured"]

export const PRESERVATION_STATS: PreservationStat[] = [
  { id: "years", value: 3500, suffix: "+", label: "Years of History Represented" },
  { id: "languages", value: 8, suffix: "", label: "Original & Translation Languages" },
  { id: "scriptures", value: 9, suffix: "", label: "Traditions Preserved" },
  { id: "verses", value: 300000, suffix: "+", label: "Verses Digitized" },
  { id: "manuscripts", value: 40, suffix: "+", label: "Source Editions Referenced" },
  { id: "reviewers", value: 25, suffix: "+", label: "Scholars & Practitioners Involved" },
]

// ── FAQ SECTION ───────────────────────────────────────────────────────────

export const FAQ_EYEBROW = "Common Questions"

export const FAQ_HEADING_LINES = ["Before You", "Dive In"]

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "sources",
    question: "Where do the original-language texts come from?",
    answer:
      "Each collection is sourced from recognized critical editions in its original script — Devanagari for Sanskrit texts, the Uthmani text for the Qurʾān, the Masoretic and Koine Greek texts for the Bible's two testaments, and comparable standard editions for Pali and Classical Chinese sources. Every verse is checked against at least one such edition before publication.",
  },
  {
    id: "translations",
    question: "Who writes the translations and commentary?",
    answer:
      "Translations begin from established scholarly renderings and are then reviewed by practitioners and academics connected to each tradition, so wording reflects both linguistic accuracy and how the text is actually understood by the communities who hold it sacred.",
  },
  {
    id: "neutrality",
    question: "How do you avoid favoring one tradition over another?",
    answer:
      "No collection receives preferential placement, larger space, or different depth of treatment. The same fields — original script, transliteration, translation, era, and context — are presented for every tradition, in the same layout, without editorial ranking.",
  },
  {
    id: "search",
    question: "How is the semantic search different from a normal search bar?",
    answer:
      "A standard search matches literal keywords. Ours matches meaning — so a query like 'letting go of ego' can surface a Buddhist verse on anattā or a Sufi passage on fanāʾ, even though neither contains the words you typed.",
  },
  {
    id: "cost",
    question: "Is Scriptura free to use?",
    answer:
      "Yes. Reading, searching, and browsing every collection is free. A free account adds bookmarking, cross-tradition comparisons, and guided reading paths, but no scripture is ever placed behind a paywall.",
  },
  {
    id: "contribute",
    question: "Can I contribute as a scholar or translator?",
    answer:
      "We're always looking to add reviewers from traditions we don't yet have deep coverage for. Reach out through the Contact link in the footer and tell us which tradition and languages you work with.",
  },
]

// ── CLOSING SECTION ────────────────────────────────────────────────────────

export const CLOSING_EYEBROW = "In Closing"

export const CLOSING_STATEMENT_LINES = [
  "Knowledge survives not because stone endures,",
  "but because every generation chooses to remember.",
]

export const CLOSING_SUBTEXT =
  "Scriptura is one generation's attempt to keep that choice easy for the next."

export const CLOSING_PRIMARY_LABEL = "Start Reading — Free"
export const CLOSING_SECONDARY_LABEL = "Back to Home"

// ── AI CHAT WIDGET ────────────────────────────────────────────────────────

export const CHAT_WIDGET_TITLE = "Scriptura Guide"

export const CHAT_WIDGET_SUBTITLE = "Ask me anything about the site or the traditions"

export const CHAT_WELCOME_MESSAGE =
  "Namaste, and welcome. I can help you find a tradition, explain how search works, or answer questions about how Scriptura is put together. What would you like to know?"

export const CHAT_SUGGESTED_QUESTIONS = [
  "What traditions does Scriptura cover?",
  "How does semantic search work?",
  "Where do the translations come from?",
  "How do I compare verses across traditions?",
]

// System prompt intended to be forwarded to your backend, which then sends
// it to the Anthropic API as the `system` field. Keeping it here (not in the
// chat component) makes it easy to update the assistant's knowledge without
// touching any component code.
export const CHAT_SYSTEM_PROMPT = `You are the Scriptura Guide, a helpful on-site assistant for Scriptura, a website that preserves and presents sacred texts from nine world traditions (Hindu, Buddhist, Christian, Islamic, and Taoist collections including the Vedas, Upanishads, Bhagavad Gītā, Rāmāyaṇa, Mahābhārata, Bible, Qurʾān, Tipiṭaka, and Tao Te Ching) side by side, in original script, transliteration, and translation, across eight languages.

Answer questions about: what Scriptura is and why it exists, which traditions and texts are covered, how the semantic search works (meaning-based, cross-tradition, multilingual), how to navigate the site (Home has the search bar, Collections grid, and Scripture Cards; About has the project's story, timeline, and FAQ), and general respectful information about the traditions represented.

Keep answers concise, warm, and neutral across all traditions — never rank one tradition's truth claims above another's. If asked something outside Scriptura's scope, answer briefly and steer back to how Scriptura can help.`

// ── LOCAL KNOWLEDGE BASE ────────────────────────────────────────────────
//
// The chat widget answers entirely from this list — no external API, no
// cost, no backend required. Each entry is matched against the visitor's
// question by keyword overlap; the highest-scoring entry above a minimum
// threshold is returned. Add more entries any time to broaden what the
// guide can answer, without touching ChatWidget.tsx.

export const CHAT_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "traditions",
    keywords: ["tradition", "traditions", "religion", "religions", "cover", "collections", "which", "how many"],
    answer:
      "Scriptura covers nine traditions: Hindu (Vedas, Upanishads, Bhagavad Gītā, Rāmāyaṇa, Mahābhārata), Christian (Bible), Islamic (Qurʾān), Buddhist (Tipiṭaka), and Taoist (Tao Te Ching) — all shown side by side with no tradition ranked above another.",
  },
  {
    id: "search",
    keywords: ["search", "semantic", "find", "how does search work", "meaning"],
    answer:
      "Search on Scriptura is meaning-based, not just keyword matching — a query like 'letting go of ego' can surface a Buddhist verse on anattā or a Sufi passage on fanāʾ, even without matching words. Results span all nine traditions at once and work in any of our eight languages.",
  },
  {
    id: "translations",
    keywords: ["translation", "translations", "translate", "scholar", "scholars", "who translates", "accurate", "accuracy"],
    answer:
      "Translations begin from established scholarly renderings and are reviewed by practitioners and academics connected to each tradition, checked against recognized critical editions in the original script before publication.",
  },
  {
    id: "neutral",
    keywords: ["neutral", "bias", "favor", "fair", "ranking", "equal", "respect"],
    answer:
      "No tradition receives preferential placement, size, or depth of treatment — every collection gets the same fields (original script, transliteration, translation, era, context) in the same layout.",
  },
  {
    id: "cost",
    keywords: ["free", "cost", "price", "paywall", "pay", "subscription", "money"],
    answer:
      "Reading, searching, and browsing every collection on Scriptura is completely free. A free account adds bookmarking and guided reading paths, but no scripture is ever placed behind a paywall.",
  },
  {
    id: "contribute",
    keywords: ["contribute", "volunteer", "scholar", "translator", "join", "help build", "contact"],
    answer:
      "We're always looking for reviewers from traditions we don't yet cover deeply. Use the Contact link in the footer and mention which tradition and languages you work with.",
  },
  {
    id: "navigate-home",
    keywords: ["home", "homepage", "navigate", "where", "search bar", "collections page"],
    answer:
      "The Home page has the search bar, the Collections grid (browsable by tradition), and expandable Scripture Cards with full verses and transliterations. The About page has our story, the scripture timeline, and this FAQ.",
  },
  {
    id: "timeline",
    keywords: ["timeline", "history", "oldest", "when written", "journey of wisdom", "date", "dates", "era"],
    answer:
      "The Journey of Wisdom timeline on this page traces scripture history from the Ṛigveda (c. 1500 BCE) through the Upanishads, Tao Te Ching, Buddhist canon, Bible, and finally the Qurʾān (610–632 CE) — over three thousand years of preserved text.",
  },
  {
    id: "languages",
    keywords: ["language", "languages", "sanskrit", "arabic", "hebrew", "greek", "pali", "chinese", "latin", "how many languages"],
    answer:
      "Scriptura supports eight languages: Sanskrit, Pali, Hebrew, Greek, Arabic, Classical Chinese, Latin, and English — original scripts are always shown first, translation offered as a bridge alongside them.",
  },
  {
    id: "libraries",
    keywords: ["alexandria", "nalanda", "house of wisdom", "lost library", "lost libraries", "burned", "destroyed"],
    answer:
      "The Lost Libraries section covers the Library of Alexandria, Nālandā University, and the House of Wisdom in Baghdad — three great collections lost to fire, conflict, or neglect, which is part of why Scriptura treats digital preservation seriously.",
  },
  {
    id: "values",
    keywords: ["values", "compassion", "love", "peace", "justice", "wisdom without borders", "common", "shared"],
    answer:
      "The Wisdom Without Borders section highlights eight values — compassion, truth, love, peace, forgiveness, discipline, hope, and justice — that recur independently across all nine traditions on Scriptura.",
  },
  {
    id: "dark-mode",
    keywords: ["dark mode", "theme", "toggle", "light mode", "night mode"],
    answer:
      "You can toggle dark mode using the moon/sun icon in the top navigation bar, on both the Home and About pages.",
  },
  {
    id: "what-is-scriptura",
    keywords: ["what is scriptura", "about scriptura", "what does scriptura do", "purpose", "mission"],
    answer:
      "Scriptura is a home for sacred texts from nine world traditions, presented in their original script alongside transliteration and translation — built so anyone can read beyond the tradition they grew up in, without any single verse being simplified or ranked above another.",
  },
]