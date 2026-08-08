import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import type { ChatMessage } from "../about/types"
import {
  CHAT_WIDGET_TITLE, CHAT_WIDGET_SUBTITLE, CHAT_WELCOME_MESSAGE,
  CHAT_SUGGESTED_QUESTIONS, CHAT_KNOWLEDGE_BASE,
} from "../about/data"

// ─────────────────────────────────────────────────────────────────────────
// This widget runs entirely in the browser — no API key, no backend, no
// cost. It answers by scoring the visitor's question against the keyword
// list on each entry in CHAT_KNOWLEDGE_BASE (see data.ts) and returning the
// best match above a minimum score. Add more entries to that list any time
// to broaden what it can answer — no changes needed here.
// ─────────────────────────────────────────────────────────────────────────

const FALLBACK_ANSWER =
  "I don't have an answer for that yet — I can currently help with questions about our traditions, translations, search, languages, the timeline, values, or how to navigate the site. Try one of the suggestions below, or rephrase your question."

const MIN_SCORE = 1

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
}

function findBestAnswer(question: string): string {
  const queryTokens = new Set(tokenize(question))
  let bestScore = 0
  let bestAnswer = FALLBACK_ANSWER

  for (const entry of CHAT_KNOWLEDGE_BASE) {
    let score = 0
    for (const keyword of entry.keywords) {
      const keywordTokens = tokenize(keyword)
      // Multi-word keyword: only counts if every token in it appears in the query
      const allPresent = keywordTokens.every((t) => queryTokens.has(t))
      if (allPresent) score += keywordTokens.length
    }
    if (score > bestScore) {
      bestScore = score
      bestAnswer = entry.answer
    }
  }

  return bestScore >= MIN_SCORE ? bestAnswer : FALLBACK_ANSWER
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: CHAT_WELCOME_MESSAGE },
  ])
  const [input, setInput] = useState("")
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, thinking, open])

  function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || thinking) return

    const userMessage: ChatMessage = { id: makeId(), role: "user", content: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setThinking(true)

    // Tiny artificial delay so the reply doesn't feel instant/robotic —
    // purely cosmetic, no network call happens here.
    window.setTimeout(() => {
      const answer = findBestAnswer(trimmed)
      setMessages((prev) => [...prev, { id: makeId(), role: "assistant", content: answer }])
      setThinking(false)
    }, 450)
  }

  const showSuggestions = messages.length === 1

  return (
    <div className="fixed bottom-5 right-5 z-[60]" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[92vw] max-w-sm h-[70vh] max-h-[560px] bg-card border border-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-border bg-primary/[0.03]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 shrink-0 flex items-center justify-center bg-primary text-primary-foreground rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm font-semibold text-foreground truncate">
                    {CHAT_WIDGET_TITLE}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace" }} className="text-[9px] uppercase tracking-wider text-muted-foreground truncate">
                    {CHAT_WIDGET_SUBTITLE}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 shrink-0 flex items-center justify-center border border-border rounded hover:bg-muted transition-colors"
                aria-label="Close chat"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex justify-start">
                  <div className="bg-muted text-muted-foreground px-3.5 py-2.5 text-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" />
                  </div>
                </div>
              )}

              {showSuggestions && (
                <div className="flex flex-col gap-1.5 pt-1">
                  {CHAT_SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-left text-xs px-3 py-2 border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage(input)
              }}
              className="flex items-center gap-2 p-3 border-t border-border"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Scriptura…"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none px-2"
                style={{ fontFamily: "'EB Garamond', serif" }}
              />
              <button
                type="submit"
                disabled={thinking || !input.trim()}
                className="w-9 h-9 shrink-0 flex items-center justify-center bg-primary text-primary-foreground disabled:opacity-40 hover:opacity-90 transition-opacity rounded-sm"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 flex items-center justify-center bg-primary text-primary-foreground rounded-full shadow-xl hover:opacity-90 transition-opacity"
        aria-label={open ? "Close Scriptura Guide" : "Open Scriptura Guide"}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  )
}