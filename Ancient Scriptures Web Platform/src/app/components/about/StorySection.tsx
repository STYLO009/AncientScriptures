import { STORY_EYEBROW, STORY_HEADING_LINES, STORY_IMAGE, STORY_PARAGRAPHS } from "./data"

export function StorySection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Image column */}
          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] overflow-hidden border border-border">
              <img
                src={`https://images.unsplash.com/${STORY_IMAGE}?w=700&h=900&fit=crop&auto=format&q=80`}
                alt="A quiet reading room lined with old books"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Text column */}
          <div className="lg:col-span-3">
            <div
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4"
            >
              {STORY_EYEBROW}
            </div>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-10"
            >
              {STORY_HEADING_LINES[0]}
              <br />
              <em className="italic text-primary">{STORY_HEADING_LINES[1]}</em>
            </h2>

            <div className="space-y-6">
              {STORY_PARAGRAPHS.map((p, i) => (
                <p
                  key={p.id}
                  className={`leading-relaxed text-muted-foreground ${
                    i === 0
                      ? "text-lg sm:text-xl text-foreground first-letter:text-5xl first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:leading-[0.8]"
                      : "text-base"
                  }`}
                  style={i === 0 ? { fontFamily: "'EB Garamond', serif" } : undefined}
                >
                  {p.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}