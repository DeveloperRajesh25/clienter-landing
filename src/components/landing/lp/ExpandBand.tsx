'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A tinted section block whose background widens as it scrolls into view.
 *
 * Only the background grows. The content column stays a fixed 1400px and never
 * moves, and the block's height is whatever the content makes it, so nothing
 * reflows. The background is a full-width layer behind the content, clipped
 * inward to 1400px at rest (so before any scrolling it is identical to a
 * regular `<Band>`) and opened out to the same side gap every other block has
 * as the section rises through the viewport.
 *
 * The clip is pure CSS driven by one custom property, `--p` (0 → 1). It is
 * written from a rAF scroll listener, so React never re-renders. On viewports
 * narrower than 1400px there is nothing to grow into, and under
 * `prefers-reduced-motion` the block simply stays at its resting width.
 */
export function ExpandBand({
  children,
  id,
  className = '',
}: {
  children: ReactNode
  id?: string
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let last = -1

    const apply = () => {
      raf = 0
      const vh = window.innerHeight
      const top = el.getBoundingClientRect().top
      // 0 as the block's top edge enters the bottom of the screen, 1 by the
      // time it has risen about 60% of the way up.
      const t = Math.min(Math.max((vh * 0.92 - top) / (vh * 0.6), 0), 1)
      const p = t * t * (3 - 2 * t) // smoothstep
      if (Math.abs(p - last) < 0.0005) return
      last = p
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id={id} className={`scroll-mt-28 px-3 sm:px-5 ${className}`}>
      <div
        ref={wrapRef}
        className="relative [--r:1.75rem] sm:[--r:2.5rem]"
        style={{ ['--p' as string]: 0 }}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-lp-tint will-change-[clip-path]"
          style={{
            clipPath:
              'inset(0 max(0px, calc((100% - 1400px) / 2 * (1 - var(--p, 0)))) 0 max(0px, calc((100% - 1400px) / 2 * (1 - var(--p, 0)))) round var(--r))',
          }}
        />
        <div className="relative mx-auto w-full max-w-[1400px] text-lp-ink">{children}</div>
      </div>
    </section>
  )
}
