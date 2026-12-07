'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * The hero shell — the one piece of the homepage with scroll-linked motion
 * and a cursor-reactive surface.
 *
 * The orange ground is its own absolute layer behind a fixed-width content
 * column. On load it is clipped inward so it lines up with the 1400px content
 * (an inset block, like every other section). As the page scrolls through the
 * first ~360px the clip opens outward and the ground grows toward the full
 * width of the section, but never edge to edge — it always keeps a small gap on
 * every side, and a thin fixed canvas frame keeps a gap at the very top of the
 * viewport too, so the orange never butts against the screen edge, scrolled or not.
 *
 * Only the ground's `clip-path` animates on scroll, written to a CSS variable
 * from a rAF scroll listener (the `Parallax` pattern), so nothing reflows and
 * the content column never moves. A second rAF loop writes --mx/--my for the
 * cursor field. Off the compositor path it does nothing: narrow viewports and
 * `prefers-reduced-motion` get the static inset block with no cursor field.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const groundRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const fxRef = useRef<HTMLDivElement>(null)

  // Scroll-linked ground expansion.
  useEffect(() => {
    const el = groundRef.current
    if (!el) return

    const CONTENT = 1400 // px — matches the content column's max-width
    const DISTANCE = 360 // px of scroll over which the ground opens up
    const FLOOR = 4 // px — extra inset kept even when fully expanded
    const MIN_GAP = 8 // px — canvas gap left above the ground once scrolled

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const apply = () => {
      const w = el.clientWidth
      const radius = w < 640 ? '1.75rem' : '2.5rem'
      // How far each side must be clipped in for the ground to sit at 1400px.
      const startInset = Math.max((w - CONTENT) / 2, FLOOR)
      const p = reduce ? 0 : Math.min(Math.max(window.scrollY / DISTANCE, 0), 1)
      const hx = FLOOR + (startInset - FLOOR) * (1 - p)
      el.style.clipPath = `inset(0 ${hx}px 0 ${hx}px round ${radius})`

      // Pin the top edge: the ground's top follows the scroll so it stays a
      // fixed gap below the viewport top (rounded corners and all) instead of
      // sliding off-screen. Its bottom stays anchored to the section.
      el.style.top = ''
      const base = el.offsetTop
      const room = (el.parentElement?.clientHeight ?? 0) - base - 160
      const push = reduce ? 0 : Math.min(Math.max(window.scrollY, 0), Math.max(room, 0))
      // As the ground widens it also grows a little taller: its top edge rises
      // so the canvas gap above it narrows (never closes) while scrolled.
      const gap = base - (base - MIN_GAP) * p
      el.style.top = `${base + push - (base - gap)}px`
      el.parentElement?.style.setProperty('--hero-gap', `${gap}px`)
    }

    let raf = 0
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          apply()
        })
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', apply)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', apply)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Cursor field: a warm pool of light and a patch of dots that light up under
  // the pointer. Desktop + fine-pointer + motion-allowed only.
  useEffect(() => {
    const section = sectionRef.current
    const fx = fxRef.current
    if (!section || !fx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return

    let raf = 0
    let tx = 0 // target (pointer)
    let ty = 0
    let x = 0 // eased position the glow actually sits at
    let y = 0
    let primed = false

    let last = 0
    const tick = (now: number) => {
      // Frame-rate independent easing: a soft, floaty trail behind the pointer.
      const dt = last ? Math.min(now - last, 64) : 16
      last = now
      const k = 1 - Math.pow(1 - 0.035, dt / 16)
      x += (tx - x) * k
      y += (ty - y) * k
      fx.style.setProperty('--mx', `${x}px`)
      fx.style.setProperty('--my', `${y}px`)
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(tick)
      else {
        raf = 0
        last = 0
      }
    }
    const onMove = (e: PointerEvent) => {
      const r = fx.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      if (!primed) {
        x = tx
        y = ty
        primed = true
      }
      fx.dataset.on = 'true'
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      fx.dataset.on = 'false'
    }

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative px-3 pt-3 sm:px-5 sm:pt-5">
      {/* The orange ground — a full-width layer behind the content, clipped
          inward at rest and opening out on scroll, always keeping a small gap
          of canvas on every side. */}
      <div
        ref={groundRef}
        aria-hidden
        className="lp-ground pointer-events-none absolute bottom-0 left-3 right-3 top-3 overflow-hidden rounded-[1.75rem] text-white will-change-[clip-path] sm:left-5 sm:right-5 sm:top-5 sm:rounded-lp [--hr:1.75rem] sm:[--hr:2.5rem]"
        // First paint (SSR, before the effect runs) must already be the inset
        // 1400px width, or the ground flashes full-width then snaps in.
        style={{
          clipPath:
            'inset(0 max(4px, calc((100% - 1400px) / 2)) 0 max(4px, calc((100% - 1400px) / 2)) round var(--hr))',
        }}
      >
        <span className="lp-dots-on-brand" />
        <div ref={fxRef} className="hero-fx" data-on="false">
          <div className="hero-fx__glow" />
        </div>
      </div>

      {/* The canvas gap above the ground. Zero-height sticky anchor holding a
          canvas-coloured strip that is exactly as tall as the ground's top
          inset, layered ABOVE the content (z-3 vs z-2) and below the header
          (z-50). Content that scrolls up past the ground therefore slides
          behind this strip instead of showing over the white gap. Being sticky
          inside the section, it leaves with the hero rather than masking the
          rest of the page. */}
      <div aria-hidden className="pointer-events-none sticky top-0 z-[3] -mt-3 mb-3 h-0 sm:-mt-5 sm:mb-5">
        <div className="absolute inset-x-0 top-0 h-[var(--hero-gap,0.75rem)] bg-lp-page sm:h-[var(--hero-gap,1.25rem)]" />
      </div>

      {/* The content column — fixed width, never moves. */}
      <div className="relative z-[2] mx-auto w-full max-w-[1400px] text-white">
        {children}
      </div>
    </section>
  )
}
