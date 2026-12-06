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
  bare = false,
  id,
}: {
  children: ReactNode
  tone?: 'page' | 'tint' | 'brand' | 'brandFlat'
  className?: string
  innerClassName?: string
  /**
   * Skip the colored block's built-in internal padding. Pass this only when the
   * block's own content already supplies its vertical padding (the homepage's
   * FAQ and closing CTA do). Every other colored band relies on the default so
   * its content never sits flush against the rounded edge.
   */
  bare?: boolean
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

  const pad = bare ? '' : 'py-16 sm:py-24'

  return (
    <section id={id} className={`scroll-mt-28 px-3 sm:px-5 ${className}`}>
      <div
        className={`relative mx-auto w-full max-w-[1400px] overflow-clip rounded-[1.75rem] sm:rounded-lp ${fill} ${pad} ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  )
}
