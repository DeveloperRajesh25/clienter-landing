import type { ReactNode } from 'react'

/**
 * The structural signature of the whole page: every major section is ONE
 * rounded block, inset from the viewport edge rather than bleeding to it.
 *
 * This is what replaced the old page's wave-SVG dividers. Full-bleed bands
 * need a decorative seam wherever two of them meet; inset blocks don't — the
 * page canvas showing through on all four sides *is* the separator. It is also
 * why the page now reads as calm: there is one shape, repeated.
 *
 * `tone` picks the fill:
 *  - `page`  — no block at all; content sits straight on the canvas.
 *  - `tint`  — the palest brand wash, for alternating light sections.
 *  - `brand` — a saturated block. Copy on it must be white; the gradient is
 *              kept deep enough that normal-size white text clears 4.5:1.
 */
export function Band({
  children,
  tone = 'tint',
  className = '',
  innerClassName = '',
  id,
}: {
  children: ReactNode
  tone?: 'page' | 'tint' | 'brand' | 'brandFlat'
  className?: string
  innerClassName?: string
  id?: string
}) {
  if (tone === 'page') {
    return (
      <section id={id} className={`scroll-mt-28 px-5 sm:px-7 ${className}`}>
        <div className={`mx-auto w-full max-w-[1400px] ${innerClassName}`}>{children}</div>
      </section>
    )
  }

  const fill =
    tone === 'brand'
      ? 'lp-ground text-white'
      : tone === 'brandFlat'
        ? 'lp-ground-flat text-white'
        : 'bg-lp-tint text-lp-ink'

  return (
    <section id={id} className={`scroll-mt-28 px-3 sm:px-5 ${className}`}>
      <div
        className={`relative mx-auto w-full max-w-[1400px] overflow-clip rounded-[1.75rem] sm:rounded-lp ${fill} ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  )
}
