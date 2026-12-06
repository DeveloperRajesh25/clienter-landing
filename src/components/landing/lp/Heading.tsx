import type { ReactNode } from 'react'

/**
 * The display headline.
 *
 * The whole look of this page lives in two numbers: weight **600** and
 * tracking **-0.026em**. The old page set every headline at `font-extrabold`
 * (800), which is why it read as loud rather than designed — at display sizes
 * an 800 weight closes up the counters and the line turns into a block. 600
 * with negative tracking stays tight and confident but lets the letterforms
 * breathe.
 */
export function Title({
  children,
  as: Tag = 'h2',
  size = 'md',
  tone = 'light',
  className = '',
}: {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'p'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  tone?: 'light' | 'onBrand'
  className?: string
}) {
  // The base (mobile) steps carry their own leading and tracking: an arbitrary
  // `text-[2.375rem]` inherits the body's 1.5 line-height, which on 38px display
  // type opens the lines up to a 58px pitch and undoes the whole look.
  const scale = {
    sm: 'text-[1.625rem] leading-[1.18] tracking-[-0.02em] sm:text-lp-sm',
    md: 'text-[1.875rem] leading-[1.15] tracking-[-0.022em] sm:text-lp-sm lg:text-lp-md',
    lg: 'text-[2rem] leading-[1.12] tracking-[-0.025em] sm:text-lp-md lg:text-lp-lg',
    xl: 'text-[2.25rem] leading-[1.1] tracking-[-0.028em] sm:text-lp-lg lg:text-lp-xl',
  }[size]

  return (
    <Tag
      className={`text-balance font-display font-semibold ${scale} ${
        tone === 'onBrand' ? 'text-white' : 'text-lp-heading'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}

/**
 * One word of a headline, set in Instrument Serif italic.
 *
 * Use it on at most one word per headline. The move only works because it is
 * rare — two accented words in a line and it stops being an accent.
 */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="lp-accent">{children}</span>
}

/** Standing body copy under a Title. One measure, never full-bleed. */
export function Lede({
  children,
  tone = 'light',
  className = '',
}: {
  children: ReactNode
  tone?: 'light' | 'onBrand'
  className?: string
}) {
  return (
    <p
      className={`max-w-[46ch] text-[17px] leading-[1.6] sm:text-[19px] sm:leading-[1.58] ${
        // Full white, not white/90: on the brand fill (#C2410C) white/90
        // measures 4.48:1, just under the AA floor for normal-size text.
        tone === 'onBrand' ? 'text-white' : 'text-lp-copy'
      } ${className}`}
    >
      {children}
    </p>
  )
}
