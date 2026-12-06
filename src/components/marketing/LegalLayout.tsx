import { PageShell } from './PageShell'
import { Prose } from './Prose'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'

/**
 * Shared chrome for policy/legal pages: header with title + last-updated date,
 * readable prose body, and breadcrumb structured data.
 */
export function LegalLayout({
  title,
  updated,
  path,
  intro,
  children,
}: {
  title: string
  updated: string
  path: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: title, path },
        ])}
      />

      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="relative mx-auto w-full max-w-[1400px] overflow-clip rounded-[1.75rem] bg-lp-tint sm:rounded-lp">
          <span aria-hidden className="lp-dots" />
          <div className="relative z-[2] mx-auto max-w-3xl px-6 py-14 sm:px-10 sm:py-16">
            <h1 className="font-display text-[2.125rem] font-semibold leading-[1.12] tracking-[-0.024em] text-lp-heading sm:text-lp-sm">
              {title}
            </h1>
            <p className="mt-3 text-sm text-lp-muted">Last updated: {updated}</p>
            {intro && (
              <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.6] text-lp-copy sm:text-[19px]">
                {intro}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="py-12">
        <Prose>{children}</Prose>
      </div>
    </PageShell>
  )
}
