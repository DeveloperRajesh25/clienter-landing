import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Crumb = { name: string; href: string }

/**
 * Consistent page header for marketing sub-pages, on the `lp` design system.
 *
 * No animated blobs, no faint grid, no gradient-filled text — those were the
 * old page's "generated landing page" tells. This is one calm, inset-feeling
 * light header: a soft brand eyebrow, a weight-600 display H1 with an optional
 * serif-italic editorial accent, and a lead paragraph on a single measure.
 *
 * The API is unchanged so the ~26 callers (and the SEO templates) keep working:
 *  - `highlight` renders in Instrument Serif italic (same ink, never a gradient).
 *    It may be a phrase; the serif italic reads as an editorial accent either way.
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  crumbs,
  children,
}: {
  eyebrow?: React.ReactNode
  title: string
  highlight?: string
  subtitle?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <section className="px-3 pt-24 sm:px-5 sm:pt-28">
      <div className="relative mx-auto w-full max-w-[1400px] overflow-clip rounded-[1.75rem] bg-lp-tint sm:rounded-lp">
        <span aria-hidden className="lp-dots" />
        <div className="relative z-[2] mx-auto max-w-3xl px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
          {crumbs && crumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center justify-center gap-1 text-sm text-lp-muted"
            >
              {crumbs.map((c, i) => (
                <span key={c.href} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-lp-muted/60" />}
                  {i === crumbs.length - 1 ? (
                    <span className="font-medium text-lp-copy">{c.name}</span>
                  ) : (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-lp-brand"
                    >
                      {c.name}
                    </Link>
                  )}
                </span>
              ))}
            </nav>
          )}

          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-[13px] font-semibold text-lp-brand ring-1 ring-inset ring-[rgba(194,65,12,0.12)] backdrop-blur-sm">
              {eyebrow}
            </span>
          )}

          <h1
            className={`text-balance font-display font-semibold text-lp-heading ${
              eyebrow ? 'mt-6' : ''
            } text-[2.125rem] leading-[1.12] tracking-[-0.024em] sm:text-lp-sm lg:text-lp-md`}
          >
            {title}
            {highlight && (
              <>
                {' '}
                <span className="lp-accent">{highlight}</span>
              </>
            )}
          </h1>

          {subtitle && (
            <p className="mx-auto mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-lp-copy sm:text-[19px]">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
    </section>
  )
}
