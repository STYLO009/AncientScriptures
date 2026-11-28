import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import {
  ArrowLeft, Bookmark, ChevronLeft, ChevronRight, List, Minus, Moon,
  Plus, Sun, Sunset, X, Copy, Check, Sparkles, Languages,
} from "lucide-react"
import { getBook, getPages, type Collection, type Page } from "../../data/scriptures"
import { Mandala, CornerOrnament } from "../shared/Ornaments"
import "./book.css"

// ── HELPERS ──────────────────────────────────────────────────────────────────

const THEMES = ["paper", "sepia", "night"] as const
type Theme = (typeof THEMES)[number]

const THEME_LABEL: Record<Theme, string> = {
  paper: "Paper",
  sepia: "Sepia",
  night: "Night",
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = () => setMatches(mq.matches)
    handler()
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [query])
  return matches
}

function scriptFor(book: Collection, page: Page) {
  const lang = book.language.toLowerCase()
  if (lang.includes("arabic")) return "arabic"
  if (lang.includes("hebrew"))
    return page.passage.ref.startsWith("Psalm") || page.passage.ref.startsWith("Genesis")
      ? "hebrew"
      : "greek"
  if (lang.includes("chinese")) return "chinese"
  if (lang.includes("greek")) return "greek"
  return "devanagari"
}

type SavedState = { index: number; theme: Theme; fs: number; bookmarks: number[] }

function loadSaved(bookId: string): SavedState | null {
  try {
    const raw = localStorage.getItem(`scriptura:reader:${bookId}`)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (typeof parsed?.index !== "number") return null
    return parsed as SavedState
  } catch {
    return null
  }
}

// ── PAGE CONTENT ─────────────────────────────────────────────────────────────

type FaceProps = {
  book: Collection
  page: Page
  side: "verso" | "recto"
  fs: number
  bookmarked: boolean
  onBookmark: () => void
}

function PageFace({ book, page, side, fs, bookmarked, onBookmark }: FaceProps) {
  const { passage, chapter } = page
  const folio = page.index * 2 + (side === "verso" ? 1 : 2)
  const script = scriptFor(book, page)

  if (side === "verso") {
    return (
      <div className="page-inner">
        <div className="page-head">
          <span className="truncate">{chapter.title}</span>
          <span className="shrink-0">{book.name}</span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto pt-6 pr-1">
          <div
            style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
            className="text-[9px] uppercase tracking-[0.28em] mb-5"
          >
            Original · {book.language}
          </div>

          <p
            className="p-original"
            data-script={script}
            dir={passage.rtl ? "rtl" : "ltr"}
            style={{ textAlign: passage.rtl ? "right" : "left" }}
          >
            {passage.original}
          </p>

          <div className="mt-7 pt-5" style={{ borderTop: "1px solid var(--rule)" }}>
            <div
              style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
              className="text-[9px] uppercase tracking-[0.28em] mb-3"
            >
              Transliteration
            </div>
            <p className="p-translit">{passage.transliteration}</p>
          </div>
        </div>

        <div className="page-foot">
          <span className="truncate">{chapter.subtitle}</span>
          <span className="folio shrink-0">{folio}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="page-inner">
      <div className="page-head">
        <span className="truncate">{book.name}</span>
        <span className="shrink-0 truncate">{chapter.title}</span>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pt-6 pr-1">
        <h2
          style={{ fontFamily: "'Playfair Display', serif", color: "var(--ink)" }}
          className="text-2xl font-semibold leading-tight mb-1"
        >
          {page.chapter.title}
        </h2>
        <div
          style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
          className="text-[9px] uppercase tracking-[0.28em] mb-6"
        >
          {passage.ref}
        </div>

        <p className="p-translation dropcap">{passage.translation}</p>

        {passage.note && (
          <div className="mt-7 pt-5" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="flex items-start gap-3">
              <span
                className="mt-1.5 w-4 h-px shrink-0"
                style={{ background: "var(--accent-ink)" }}
              />
              <p className="p-note italic">{passage.note}</p>
            </div>
          </div>
        )}
      </div>

      <div className="page-foot">
        <button
          onClick={onBookmark}
          className="flex items-center gap-1.5 hover:opacity-70 transition-opacity"
          style={{ color: bookmarked ? "var(--accent-ink)" : "var(--faint)" }}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark this passage"}
        >
          <Bookmark
            className={`w-3 h-3 ${bookmarked ? "fill-current" : ""}`}
          />
          <span>{bookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
        <span className="folio shrink-0">{folio}</span>
      </div>

      {/* Ribbon marking a bookmarked page */}
      {bookmarked && (
        <span
          aria-hidden
          className="absolute top-0 right-5 w-4 h-14"
          style={{
            background: "linear-gradient(180deg, #b3402a, #7d2a1a)",
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
            boxShadow: "0 4px 10px -4px rgba(0,0,0,.5)",
          }}
        />
      )}
    </div>
  )
}

// ── COVER ────────────────────────────────────────────────────────────────────

function BookCover({
  book,
  opening,
  onOpen,
  resumeIndex,
  totalPages,
}: {
  book: Collection
  opening: boolean
  onOpen: () => void
  resumeIndex: number
  totalPages: number
}) {
  const tiltRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent) => {
    const el = tiltRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty("--tilt-y", `${px * 16}deg`)
    el.style.setProperty("--tilt-x", `${-py * 12}deg`)
  }

  const handleLeave = () => {
    const el = tiltRef.current
    if (!el) return
    el.style.setProperty("--tilt-y", "0deg")
    el.style.setProperty("--tilt-x", "0deg")
  }

  const badge =
    book.badge === "Hindu"
      ? "text-amber-300 border-amber-400/40"
      : book.badge === "Islamic"
      ? "text-emerald-300 border-emerald-400/40"
      : book.badge === "Christian"
      ? "text-sky-300 border-sky-400/40"
      : book.badge === "Buddhist"
      ? "text-green-300 border-green-400/40"
      : "text-violet-300 border-violet-400/40"

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-5 py-24">
      {/* ambient stage */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 70% 55% at 50% 42%, ${book.gradientFrom}55, transparent 70%)`,
          }}
        />
        <Mandala className="absolute left-1/2 top-1/2 w-[820px] h-[820px] -translate-x-1/2 -translate-y-1/2 text-amber-200 opacity-[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_35%,rgba(0,0,0,0.72)_100%)]" />
      </div>

      {/* back link */}
      <Link
        to="/"
        className="absolute top-5 left-5 z-20 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-amber-100/60 hover:text-amber-100 transition-colors"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Library
      </Link>

      <div className="relative z-10 flex flex-col items-center">
        {/* the book */}
        <div
          className="book-stage"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          <div
            ref={tiltRef}
            className={`book-tilt ${opening ? "is-opening" : ""}`}
            style={{ width: "min(78vw, 340px)" }}
          >
            <div
              className={`hardcover ${opening ? "is-open" : ""}`}
              style={{ aspectRatio: "0.72 / 1" }}
            >
              <div className="book-block" />
              <div
                className="cover-front"
                style={{
                  background: `linear-gradient(145deg, ${book.gradientFrom} 0%, ${book.gradientTo} 62%, #170b04 100%)`,
                }}
              >
                <div className="cover-sheen" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <div className="w-16 h-16 text-amber-200/70 mb-6">
                    <Mandala className="w-full h-full" />
                  </div>
                  <div
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-[9px] uppercase tracking-[0.3em] text-amber-200/60 mb-4"
                  >
                    {book.badge} · {book.era}
                  </div>
                  <h1
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-3xl font-bold text-amber-50 leading-tight"
                  >
                    {book.name}
                  </h1>
                  <div className="w-10 h-px bg-amber-300/50 my-5" />
                  <p
                    style={{ fontFamily: "'EB Garamond', serif" }}
                    className="text-sm italic text-amber-100/70 leading-relaxed"
                  >
                    {book.subtitle}
                  </p>
                </div>
                <div className="cover-inner" />
              </div>
            </div>
          </div>
        </div>

        {/* meta under the book */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-12 text-center max-w-md"
            >
              <span
                className={`inline-block text-[9px] uppercase tracking-[0.25em] px-3 py-1 border ${badge}`}
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {book.badge} Tradition
              </span>

              <p className="mt-5 text-amber-100/70 text-[15px] leading-relaxed">
                {book.desc}
              </p>

              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.2em] text-amber-100/45"
              >
                <span>{book.era}</span>
                <span>·</span>
                <span>{book.verses} verses</span>
                <span>·</span>
                <span>{book.language}</span>
              </div>

              <button
                onClick={onOpen}
                className="group mt-9 inline-flex items-center gap-3 px-8 py-3.5 border border-amber-300/40 bg-amber-300/10 hover:bg-amber-300/20 transition-colors"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-amber-100">
                  {resumeIndex > 0 ? `Resume · Page ${resumeIndex * 2 + 1}` : "Open the Book"}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-amber-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="mt-4 text-[9px] uppercase tracking-[0.2em] text-amber-100/35"
              >
                {totalPages} spreads · original, transliteration &amp; translation
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── READER ───────────────────────────────────────────────────────────────────

export default function Reader() {
  const { id } = useParams()
  // Keyed by book id so state (page, theme, bookmarks) never bleeds between books.
  return <ReaderBody key={id} id={id} />
}

function ReaderBody({ id }: { id?: string }) {
  const book = getBook(id)

  const pages = useMemo(() => (book ? getPages(book) : []), [book])
  const narrow = useMediaQuery("(max-width: 900px)")

  // Read the saved session once, at mount — then seed every control from it.
  const [saved] = useState<SavedState | null>(() => (book ? loadSaved(book.id) : null))

  const [stage, setStage] = useState<"cover" | "reading">("cover")
  const [opening, setOpening] = useState(false)
  const [index, setIndex] = useState(() =>
    Math.max(0, Math.min(saved?.index ?? 0, pages.length - 1))
  )
  const [flip, setFlip] = useState<{ from: number; to: number; dir: 1 | -1 } | null>(null)
  const [slideDir, setSlideDir] = useState<1 | -1>(1)
  const [tocOpen, setTocOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => saved?.theme ?? "paper")
  const [fs, setFs] = useState(() => saved?.fs ?? 1)
  const [bookmarks, setBookmarks] = useState<number[]>(() => saved?.bookmarks ?? [])
  const [copied, setCopied] = useState(false)

  // persist session
  useEffect(() => {
    if (!book) return
    try {
      localStorage.setItem(
        `scriptura:reader:${book.id}`,
        JSON.stringify({ index, theme, fs, bookmarks })
      )
    } catch {
      /* storage unavailable — reading still works, it just won't resume */
    }
  }, [book, index, theme, fs, bookmarks])

  const goTo = useCallback(
    (to: number) => {
      if (to < 0 || to >= pages.length || to === index) return
      setSlideDir(to > index ? 1 : -1)
      if (narrow) {
        setIndex(to)
        return
      }
      if (flip) return
      setFlip({ from: index, to, dir: to > index ? 1 : -1 })
    },
    [index, flip, narrow, pages.length]
  )

  // settle a flip once the animation has run
  useEffect(() => {
    if (!flip) return
    const timer = setTimeout(() => {
      setIndex(flip.to)
      setFlip(null)
    }, 960)
    return () => clearTimeout(timer)
  }, [flip])

  // keyboard navigation
  useEffect(() => {
    if (stage !== "reading") return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(index + 1)
      else if (e.key === "ArrowLeft") goTo(index - 1)
      else if (e.key === "Escape") setTocOpen(false)
      else if (e.key.toLowerCase() === "b") toggleBookmark(index)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [stage, index, goTo])

  const toggleBookmark = (i: number) =>
    setBookmarks((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    )

  const cycleTheme = () =>
    setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length])

  const copyCurrent = async () => {
    if (!book) return
    const p = pages[index]
    if (!p) return
    const text = `${p.passage.ref} — ${book.name}\n\n${p.passage.original}\n\n${p.passage.transliteration}\n\n${p.passage.translation}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked — silently ignore */
    }
  }

  const openBook = () => {
    setOpening(true)
    setTimeout(() => setStage("reading"), 1150)
  }

  // touch swipe on the spread
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.changedTouches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current
    if (!start) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    // Only treat it as a page turn when the gesture is clearly horizontal.
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      goTo(dx < 0 ? index + 1 : index - 1)
    }
    touchStart.current = null
  }

  if (!book) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-5 text-center px-6">
        <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl">
          This book is not in the library.
        </p>
        <Link
          to="/"
          className="text-[11px] uppercase tracking-[0.2em] text-primary"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          ← Return to the collections
        </Link>
      </div>
    )
  }

  const current = pages[index]
  const target = flip ? flip.to : index
  const fromPage = pages[flip ? flip.from : index]

  // What each static page shows while a leaf is turning.
  const versoPage = flip
    ? flip.dir === 1
      ? fromPage
      : pages[target]
    : current
  const rectoPage = flip
    ? flip.dir === 1
      ? pages[target]
      : fromPage
    : current

  const progress = pages.length ? ((index + 1) / pages.length) * 100 : 0

  // ── COVER STAGE ────────────────────────────────────────────────────────────
  if (stage === "cover") {
    return (
      <div className="reader" data-theme={theme}>
        <BookCover
          book={book}
          opening={opening}
          onOpen={openBook}
          resumeIndex={saved?.index ?? 0}
          totalPages={pages.length}
        />
      </div>
    )
  }

  // ── READING STAGE ──────────────────────────────────────────────────────────
  const isBookmarked = bookmarks.includes(index)

  const faceFor = (page: Page, side: "verso" | "recto") => (
    <PageFace
      key={`${page.index}-${side}`}
      book={book}
      page={page}
      side={side}
      fs={fs}
      bookmarked={bookmarks.includes(page.index)}
      onBookmark={() => toggleBookmark(page.index)}
    />
  )

  return (
    <div className="reader flex flex-col" data-theme={theme}>
      {/* ambient */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${book.gradientFrom}40, transparent 72%)`,
          }}
        />
        <Mandala className="absolute left-1/2 top-[46%] w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 text-amber-100 opacity-[0.05]" />
        <CornerOrnament className="absolute top-4 left-4 w-16 h-16 text-amber-200/15" />
        <CornerOrnament className="absolute bottom-4 right-4 w-16 h-16 text-amber-200/15 rotate-180" />
      </div>

      {/* ─── TOOLBAR ─────────────────────────────────────────────────────── */}
      <header className="relative z-30 border-b border-white/10 bg-black/25 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-5 h-14 flex items-center gap-2 sm:gap-4">
          <Link
            to="/"
            className="shrink-0 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-amber-100/60 hover:text-amber-100 transition-colors"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Library</span>
          </Link>

          <div className="h-5 w-px bg-white/10 shrink-0 hidden sm:block" />

          <div className="min-w-0 flex-1">
            <div
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-sm sm:text-base text-amber-50 truncate leading-tight"
            >
              {book.name}
            </div>
            <div
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-amber-100/40 truncate"
            >
              {current.chapter.title} · {current.passage.ref}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* font size */}
            <div className="hidden sm:flex items-center border border-white/10">
              <button
                onClick={() => setFs((v) => Math.max(0.8, +(v - 0.1).toFixed(2)))}
                className="w-8 h-8 grid place-items-center text-amber-100/60 hover:text-amber-100 hover:bg-white/5 transition-colors"
                aria-label="Smaller text"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-[9px] text-amber-100/40 w-8 text-center tabular-nums"
              >
                {Math.round(fs * 100)}
              </span>
              <button
                onClick={() => setFs((v) => Math.min(1.4, +(v + 0.1).toFixed(2)))}
                className="w-8 h-8 grid place-items-center text-amber-100/60 hover:text-amber-100 hover:bg-white/5 transition-colors"
                aria-label="Larger text"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={cycleTheme}
              className="w-8 h-8 grid place-items-center border border-white/10 text-amber-100/60 hover:text-amber-100 hover:border-white/25 transition-colors"
              aria-label={`Page theme: ${THEME_LABEL[theme]}`}
              title={`Theme: ${THEME_LABEL[theme]}`}
            >
              {theme === "paper" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : theme === "sepia" ? (
                <Sunset className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={copyCurrent}
              className="w-8 h-8 grid place-items-center border border-white/10 text-amber-100/60 hover:text-amber-100 hover:border-white/25 transition-colors"
              aria-label="Copy this passage"
              title="Copy passage"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={() => toggleBookmark(index)}
              className="w-8 h-8 grid place-items-center border border-white/10 transition-colors hover:border-white/25"
              style={{ color: isBookmarked ? "#e0a35a" : "rgba(255,245,225,0.6)" }}
              aria-label="Bookmark this page"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
            </button>

            <button
              onClick={() => setTocOpen(true)}
              className="w-8 h-8 grid place-items-center border border-white/10 text-amber-100/60 hover:text-amber-100 hover:border-white/25 transition-colors"
              aria-label="Table of contents"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* reading progress */}
        <div className="h-[2px] bg-white/5">
          <div
            className="h-full transition-[width] duration-500"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #8b3a2a, #e0a35a)",
            }}
          />
        </div>
      </header>

      {/* ─── SPREAD ──────────────────────────────────────────────────────── */}
      <main
        className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-16 lg:px-24 py-6 sm:py-8"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* prev / next — desktop only, the spread itself handles touch */}
        <button
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="hidden sm:grid absolute left-3 lg:left-8 top-1/2 -translate-y-1/2 w-11 h-11 place-items-center rounded-full border border-white/15 text-amber-100/70 hover:text-amber-100 hover:border-amber-300/50 disabled:opacity-25 disabled:pointer-events-none transition-all z-20"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => goTo(index + 1)}
          disabled={index >= pages.length - 1}
          className="hidden sm:grid absolute right-3 lg:right-8 top-1/2 -translate-y-1/2 w-11 h-11 place-items-center rounded-full border border-white/15 text-amber-100/70 hover:text-amber-100 hover:border-amber-300/50 disabled:opacity-25 disabled:pointer-events-none transition-all z-20"
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          className="w-full max-w-[1180px]"
          style={{ "--fs": fs } as React.CSSProperties}
        >
          {narrow ? (
            /* ── single page on small screens ── */
            <div
              className="spread page-stack relative overflow-hidden"
              style={{ height: "min(74dvh, 720px)" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: slideDir * 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir * -36 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <div className="page h-full">
                    <div className="page-inner">
                      <div className="page-head">
                        <span className="truncate">{current.chapter.title}</span>
                        <span className="shrink-0">{index + 1} / {pages.length}</span>
                      </div>

                      <div className="flex-1 min-h-0 overflow-y-auto py-5">
                        <div
                          style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
                          className="text-[9px] uppercase tracking-[0.28em] mb-4"
                        >
                          Original · {book.language}
                        </div>
                        <p
                          className="p-original"
                          data-script={scriptFor(book, current)}
                          dir={current.passage.rtl ? "rtl" : "ltr"}
                          style={{ textAlign: current.passage.rtl ? "right" : "left" }}
                        >
                          {current.passage.original}
                        </p>

                        <div className="mt-6 pt-5" style={{ borderTop: "1px solid var(--rule)" }}>
                          <div
                            style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
                            className="text-[9px] uppercase tracking-[0.28em] mb-3"
                          >
                            Transliteration
                          </div>
                          <p className="p-translit">{current.passage.transliteration}</p>
                        </div>

                        <div className="mt-6 pt-5" style={{ borderTop: "1px solid var(--rule)" }}>
                          <div
                            style={{ fontFamily: "'DM Mono', monospace", color: "var(--faint)" }}
                            className="text-[9px] uppercase tracking-[0.28em] mb-3"
                          >
                            {current.passage.ref}
                          </div>
                          <p className="p-translation">{current.passage.translation}</p>
                          {current.passage.note && (
                            <p className="p-note italic mt-5">{current.passage.note}</p>
                          )}
                        </div>
                      </div>

                      <div className="page-foot">
                        <button
                          onClick={() => toggleBookmark(index)}
                          className="flex items-center gap-1.5"
                          style={{ color: isBookmarked ? "var(--accent-ink)" : "var(--faint)" }}
                        >
                          <Bookmark className={`w-3 h-3 ${isBookmarked ? "fill-current" : ""}`} />
                          <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
                        </button>
                        <span className="folio">{index + 1} / {pages.length}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            /* ── two-page spread with a real flipping leaf ── */
            <div className="spread" style={{ height: "min(76dvh, 760px)" }}>
              <div className="page page--verso">{faceFor(versoPage, "verso")}</div>
              <div className="page page--recto">{faceFor(rectoPage, "recto")}</div>

              {flip && (
                <div
                  key={`${flip.from}-${flip.to}`}
                  className={`leaf leaf--${flip.dir === 1 ? "next" : "prev"}`}
                  style={
                    {
                      "--shade-dir": flip.dir === 1 ? "left" : "right",
                    } as React.CSSProperties
                  }
                >
                  <div className="leaf__face leaf__face--front">
                    {faceFor(fromPage, flip.dir === 1 ? "recto" : "verso")}
                  </div>
                  <div className="leaf__face leaf__face--back">
                    {faceFor(pages[target], flip.dir === 1 ? "verso" : "recto")}
                  </div>
                  <div className="leaf__shade" />
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ─── FOOTER: page turn + position ────────────────────────────────── */}
      <footer className="relative z-20 border-t border-white/10 bg-black/25 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="sm:hidden flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-amber-100/60 disabled:opacity-30"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="hidden sm:flex items-center gap-4 text-[9px] uppercase tracking-[0.2em] text-amber-100/40"
          >
            <span>
              Page {index * 2 + 1}–{index * 2 + 2} of {pages.length * 2}
            </span>
            <span className="text-amber-100/20">|</span>
            <span>← → to turn · B to bookmark</span>
          </div>

          <div
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="sm:hidden text-[9px] uppercase tracking-[0.2em] text-amber-100/40 tabular-nums"
          >
            {index + 1} / {pages.length}
          </div>

          <button
            onClick={() => goTo(index + 1)}
            disabled={index >= pages.length - 1}
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-amber-100/60 disabled:opacity-30"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* ─── TABLE OF CONTENTS ───────────────────────────────────────────── */}
      <AnimatePresence>
        {tocOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTocOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[min(90vw,360px)] border-r border-white/10 overflow-y-auto"
              style={{
                background:
                  "linear-gradient(180deg, rgba(24,15,9,0.98), rgba(14,9,5,0.98))",
              }}
            >
              <div className="p-5 border-b border-white/10 flex items-start justify-between gap-3">
                <div>
                  <div
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-[9px] uppercase tracking-[0.28em] text-amber-200/50 mb-2"
                  >
                    Contents
                  </div>
                  <div
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-xl text-amber-50"
                  >
                    {book.name}
                  </div>
                  <div
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-[9px] uppercase tracking-[0.18em] text-amber-100/40 mt-1"
                  >
                    {book.era} · {book.language}
                  </div>
                </div>
                <button
                  onClick={() => setTocOpen(false)}
                  className="w-8 h-8 grid place-items-center border border-white/10 text-amber-100/60 hover:text-amber-100 transition-colors shrink-0"
                  aria-label="Close contents"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="py-3">
                {book.chapters.map((chapter, ci) => {
                  const start = pages.findIndex((p) => p.chapter.id === chapter.id)
                  return (
                    <div key={chapter.id} className="mb-2">
                      <div
                        style={{ fontFamily: "'DM Mono', monospace" }}
                        className="px-5 pt-3 pb-1.5 text-[9px] uppercase tracking-[0.24em] text-amber-200/45"
                      >
                        {String(ci + 1).padStart(2, "0")} · {chapter.title}
                      </div>
                      <div
                        className="px-5 pb-1 text-[11px] italic text-amber-100/35"
                        style={{ fontFamily: "'EB Garamond', serif" }}
                      >
                        {chapter.subtitle}
                      </div>
                      {chapter.passages.map((passage) => {
                        const i = pages.findIndex(
                          (p) => p.passage.ref === passage.ref && p.chapter.id === chapter.id
                        )
                        const active = i === index
                        const marked = bookmarks.includes(i)
                        return (
                          <button
                            key={passage.ref}
                            onClick={() => {
                              setTocOpen(false)
                              goTo(i)
                            }}
                            className="w-full text-left px-5 py-2.5 flex items-start gap-3 transition-colors"
                            style={{
                              background: active ? "rgba(224,163,90,0.12)" : "transparent",
                              borderLeft: active
                                ? "2px solid #e0a35a"
                                : "2px solid transparent",
                            }}
                          >
                            <span className="flex-1 min-w-0">
                              <span
                                className="block text-[12px] truncate"
                                style={{
                                  fontFamily: "'EB Garamond', serif",
                                  color: active ? "#f5e6c8" : "rgba(245,230,200,0.7)",
                                }}
                              >
                                {passage.ref}
                              </span>
                              <span
                                className="block text-[11px] truncate mt-0.5"
                                style={{
                                  fontFamily: "'EB Garamond', serif",
                                  fontStyle: "italic",
                                  color: "rgba(245,230,200,0.35)",
                                }}
                              >
                                {passage.transliteration}
                              </span>
                            </span>
                            {marked && (
                              <Bookmark className="w-3 h-3 text-amber-400 fill-current shrink-0 mt-1" />
                            )}
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </nav>

              <div className="px-5 py-5 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="text-[9px] uppercase tracking-[0.2em] text-amber-100/40"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Text size
                  </span>
                  <span className="flex items-center border border-white/10">
                    <button
                      onClick={() => setFs((v) => Math.max(0.8, +(v - 0.1).toFixed(2)))}
                      className="w-8 h-8 grid place-items-center text-amber-100/60 hover:text-amber-100 hover:bg-white/5"
                      aria-label="Smaller text"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span
                      className="text-[9px] text-amber-100/40 w-9 text-center tabular-nums"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {Math.round(fs * 100)}
                    </span>
                    <button
                      onClick={() => setFs((v) => Math.min(1.4, +(v + 0.1).toFixed(2)))}
                      className="w-8 h-8 grid place-items-center text-amber-100/60 hover:text-amber-100 hover:bg-white/5"
                      aria-label="Larger text"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-amber-100/40"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  <Languages className="w-3 h-3" />
                  {bookmarks.length} bookmark{bookmarks.length === 1 ? "" : "s"} ·{" "}
                  {pages.length} spreads
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
