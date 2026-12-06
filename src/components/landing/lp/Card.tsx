'use client'

import { useRef, type MouseEvent, type ReactNode } from 'react'

/**
 * The one card in the system.
 *
 * Its edge is a 14%-brand hairline and a 1px white inset along the top; its
 * depth is one very wide, very soft brand-tinted pool. No gray borders and no
 * hard drop shadows anywhere on the page.
 *
 * A warm pool of light follows the cursor across it. That is written to CSS
 * custom properties on the node — React never re-renders on mousemove, so the
 * whole effect stays on the compositor. It is removed entirely under
 * `prefers-reduced-motion` (see `.lp-spot` in globals.css).
 */
export function Card({
  children,
  className = '',
  dots = true,
  spot = true,
}: {
  children: ReactNode
  className?: string
  /** The masked dot field in the top-right corner. */
  dots?: boolean
  /** The cursor-following pool of light. */
  spot?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--lp-x', `${e.clientX - r.left}px`)
    el.style.setProperty('--lp-y', `${e.clientY - r.top}px`)
  }

  return (
    <div ref={ref} onMouseMove={spot ? onMove : undefined} className={`lp-card ${className}`}>
      {dots && <span aria-hidden className="lp-dots" />}
      {spot && <span aria-hidden className="lp-spot" />}
      <div className="relative z-[2] flex h-full flex-col">{children}</div>
    </div>
  )
}
