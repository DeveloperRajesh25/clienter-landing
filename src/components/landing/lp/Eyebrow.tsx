import type { LucideIcon } from 'lucide-react'

/**
 * Section eyebrow: a soft pill carrying a small filled disc with an icon in it,
 * then the label in sentence case.
 *
 * Deliberately NOT the uppercase, letter-spaced micro-caps the page used
 * before. Tracked all-caps labels are the single most common "generated
 * landing page" tell, and at 11px they are also the least legible text on the
 * page. Sentence case at 13px reads as a real signpost.
 */
export function Eyebrow({
  children,
  icon: Icon,
  tone = 'light',
  className = '',
}: {
  children: React.ReactNode
  icon?: LucideIcon
  /** `onBrand` for use directly on a saturated block. */
  tone?: 'light' | 'onBrand'
  className?: string
}) {
  const onBrand = tone === 'onBrand'
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[13px] font-semibold ${
        onBrand
          ? 'bg-white/15 text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm'
          : 'bg-lp-tint text-lp-brand ring-1 ring-inset ring-[rgba(194,65,12,0.12)]'
      } ${className}`}
    >
      <span
        aria-hidden
        className={`flex h-6 w-6 flex-none items-center justify-center rounded-full ${
          onBrand ? 'bg-white/90 text-lp-brand' : 'bg-lp-brandLit text-white'
        }`}
      >
        {Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={2.4} /> : <Spark />}
      </span>
      {children}
    </span>
  )
}

/** The default mark in the eyebrow disc — a four-point sparkle. */
function Spark() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-3 w-3">
      <path d="M8 0.8c.3 2.6 1.2 4.3 2.6 5.2 1 .6 2.2 .9 3.6 1-2.6.3-4.3 1.2-5.2 2.6-.6 1-.9 2.2-1 3.6-.3-2.6-1.2-4.3-2.6-5.2-1-.6-2.2-.9-3.6-1 2.6-.3 4.3-1.2 5.2-2.6.6-1 .9-2.2 1-3.6Z" />
    </svg>
  )
}
