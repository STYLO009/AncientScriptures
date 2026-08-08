import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"

// A single, shared premium background: soft moving radial gradients, floating
// blurred shapes with depth-based parallax, subtle paper grain, and gentle
// mouse + scroll reactivity. Built with Framer Motion motion values so every
// transform is GPU-accelerated (translate3d) — no layout thrashing, no
// per-frame React re-renders.

const GRAIN_DATA_URI =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44NSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNuKSIvPjwvc3ZnPg=="

interface Blob {
  id: number
  top: string
  left: string
  size: number
  color: string
  depth: number // higher = moves more with mouse/scroll (foreground), lower = background
  duration: number
}

const BLOBS: Blob[] = [
  { id: 1, top: "8%", left: "12%", size: 480, color: "rgba(196,154,42,0.16)", depth: 0.6, duration: 26 },
  { id: 2, top: "55%", left: "78%", size: 560, color: "rgba(139,58,42,0.12)", depth: 0.4, duration: 32 },
  { id: 3, top: "78%", left: "18%", size: 420, color: "rgba(30,58,92,0.08)", depth: 0.8, duration: 22 },
  { id: 4, top: "20%", left: "70%", size: 360, color: "rgba(196,154,42,0.10)", depth: 0.3, duration: 38 },
]

export function CinematicBackground({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Raw pointer position, normalized to -1..1 around viewport center
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  // Raw scroll progress, 0..1 across the page's scroll height
  const scrollProgress = useMotionValue(0)

  // Smoothed springs so movement feels fluid, not jittery
  const smoothX = useSpring(pointerX, { stiffness: 40, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 40, damping: 20, mass: 0.6 })
  const smoothScroll = useSpring(scrollProgress, { stiffness: 30, damping: 22, mass: 0.7 })

  useEffect(() => {
    let raf = 0

    function handlePointerMove(e: PointerEvent) {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1
        const ny = (e.clientY / window.innerHeight) * 2 - 1
        pointerX.set(nx)
        pointerY.set(ny)
        raf = 0
      })
    }

    function handleScroll() {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        scrollProgress.set(max > 0 ? window.scrollY / max : 0)
        raf = 0
      })
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("scroll", handleScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [pointerX, pointerY, scrollProgress])

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <style>{`
        @keyframes scriptura-blob-drift-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(3%, -4%) scale(1.08); }
        }
        @keyframes scriptura-blob-drift-2 {
          0%, 100% { transform: translate(0, 0) scale(1.05); }
          50%      { transform: translate(-4%, 3%) scale(1); }
        }
        @keyframes scriptura-grain-shift {
          0%   { transform: translate(0, 0); }
          100% { transform: translate(-4%, -3%); }
        }
      `}</style>

      {/* Floating blurred shapes with mouse + scroll parallax, layered by depth */}
      {BLOBS.map((b, i) => (
        <ParallaxBlob key={b.id} blob={b} index={i} smoothX={smoothX} smoothY={smoothY} smoothScroll={smoothScroll} />
      ))}

      {/* Cinematic vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_0%,transparent_45%,rgba(20,12,6,0.10)_100%)] dark:bg-[radial-gradient(ellipse_120%_90%_at_50%_0%,transparent_45%,rgba(0,0,0,0.35)_100%)]" />

      {/* Paper grain / soft noise, slowly drifting */}
      <div
        className="absolute -inset-[10%] opacity-[0.05] dark:opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage: `url(${GRAIN_DATA_URI})`,
          backgroundSize: "220px 220px",
          animation: "scriptura-grain-shift 14s steps(2) infinite alternate",
        }}
      />
    </div>
  )
}

function ParallaxBlob({
  blob, index, smoothX, smoothY, smoothScroll,
}: {
  blob: Blob
  index: number
  smoothX: ReturnType<typeof useSpring>
  smoothY: ReturnType<typeof useSpring>
  smoothScroll: ReturnType<typeof useSpring>
}) {
  // Mouse parallax: farther depth = more travel
  const x = useTransform(smoothX, (v) => v * 40 * blob.depth)
  const y = useTransform(smoothY, (v) => v * 30 * blob.depth)
  // Scroll parallax: background blobs drift slower than foreground ones
  const scrollY = useTransform(smoothScroll, (v) => v * -160 * blob.depth)
  const combinedY = useTransform([y, scrollY], ([a, b]: number[]) => a + b)

  return (
    <motion.div
      className="absolute rounded-full blur-3xl"
      style={{
        top: blob.top,
        left: blob.left,
        width: blob.size,
        height: blob.size,
        background: blob.color,
        x,
        y: combinedY,
        animation: `scriptura-blob-drift-${(index % 2) + 1} ${blob.duration}s ease-in-out infinite`,
      }}
    />
  )
}