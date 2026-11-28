import { useEffect, useRef } from "react"

/**
 * A lightweight WebGL layer for the home hero: drifting dust plus a slowly
 * turning wireframe of sacred geometry. Deliberately mid-toned so it reads on
 * both the parchment light theme and the near-black dark theme.
 *
 * `three` is imported lazily so it never blocks first paint of the landing
 * page, and the layer renders nothing if WebGL is unavailable.
 */
export function WebGLHero({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let disposed = false
    let teardown: (() => void) | null = null

    import("three")
      .then((THREE) => {
        if (disposed) return

        let renderer: import("three").WebGLRenderer
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        } catch {
          return // no WebGL — the CSS mandala behind this layer is enough
        }

        const width = host.clientWidth || 1
        const height = host.clientHeight || 1
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.setClearAlpha(0)
        renderer.domElement.style.display = "block"
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 120)
        camera.position.set(0, 0, 8)

        const group = new THREE.Group()
        scene.add(group)

        // ── dust ────────────────────────────────────────────────────────────
        const COUNT = 1500
        const positions = new Float32Array(COUNT * 3)
        for (let i = 0; i < COUNT; i++) {
          const radius = 1.6 + Math.pow(Math.random(), 0.65) * 6
          const angle = Math.random() * Math.PI * 2
          positions[i * 3] = Math.cos(angle) * radius
          positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5 * (1 - radius / 11)
          positions[i * 3 + 2] = Math.sin(angle) * radius * 0.55 - 1
        }
        const dustGeometry = new THREE.BufferGeometry()
        dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

        const dustMaterial = new THREE.PointsMaterial({
          color: 0xa8763a,
          size: 0.055,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
          sizeAttenuation: true,
        })
        const dust = new THREE.Points(dustGeometry, dustMaterial)
        group.add(dust)

        // ── wireframe geometry ──────────────────────────────────────────────
        const icoGeometry = new THREE.IcosahedronGeometry(3.1, 1)
        const edges = new THREE.EdgesGeometry(icoGeometry)
        icoGeometry.dispose()

        const wireMaterial = new THREE.LineBasicMaterial({
          color: 0xb8862b,
          transparent: true,
          opacity: 0.17,
        })
        const wire = new THREE.LineSegments(edges, wireMaterial)
        group.add(wire)

        // A second, counter-rotating ring for depth.
        const ringGeometry = new THREE.RingGeometry(4.4, 4.46, 128)
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: 0x9a6a2f,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide,
        })
        const ring = new THREE.Mesh(ringGeometry, ringMaterial)
        ring.rotation.x = Math.PI / 2.35
        group.add(ring)

        // ── interaction ─────────────────────────────────────────────────────
        const pointer = { x: 0, y: 0 }
        const onMove = (e: MouseEvent) => {
          pointer.x = (e.clientX / window.innerWidth) * 2 - 1
          pointer.y = (e.clientY / window.innerHeight) * 2 - 1
        }
        window.addEventListener("mousemove", onMove, { passive: true })

        let visible = true
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
        })
        io.observe(host)

        const onResize = () => {
          const w = host.clientWidth || 1
          const h = host.clientHeight || 1
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
        const ro = new ResizeObserver(onResize)
        ro.observe(host)

        // ── loop ────────────────────────────────────────────────────────────
        let raf = 0
        const start = performance.now()

        const frame = (now: number) => {
          raf = requestAnimationFrame(frame)
          if (!visible) return

          const t = (now - start) / 1000

          dust.rotation.z = t * 0.022
          dust.rotation.y = t * 0.045
          wire.rotation.y = t * 0.07
          wire.rotation.x = Math.sin(t * 0.14) * 0.22
          ring.rotation.z = -t * 0.05

          camera.position.x += (pointer.x * 0.85 - camera.position.x) * 0.035
          camera.position.y += (-pointer.y * 0.55 - camera.position.y) * 0.035
          camera.lookAt(0, 0, 0)

          renderer.render(scene, camera)
        }

        if (reduce) {
          renderer.render(scene, camera)
        } else {
          raf = requestAnimationFrame(frame)
        }

        teardown = () => {
          cancelAnimationFrame(raf)
          window.removeEventListener("mousemove", onMove)
          io.disconnect()
          ro.disconnect()
          dustGeometry.dispose()
          dustMaterial.dispose()
          edges.dispose()
          wireMaterial.dispose()
          ringGeometry.dispose()
          ringMaterial.dispose()
          renderer.dispose()
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement)
          }
        }
      })
      .catch(() => {
        /* three failed to load — the CSS layer is enough */
      })

    return () => {
      disposed = true
      teardown?.()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    />
  )
}
