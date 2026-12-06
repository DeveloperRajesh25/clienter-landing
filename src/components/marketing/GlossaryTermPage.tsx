import Link from 'next/link'
import { ArrowUpRight, BookText, ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import type { GlossaryTermConfig } from '@/lib/content/glossary/_type'

/** Renders one `/glossary/<slug>` term page from its config. */
export function GlossaryTermPage({ config }: { config: GlossaryTermConfig }) {
  const { term, path, category, definition, body, clienterNote, related, relatedTerms } = config

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema([{ q: `What is ${term}?`, a: definition }]),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Glossary', path: '/glossary' },
            { name: term, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <BookText className="h-4 w-4" /> {category}
          </>
        }
        title={term}
        subtitle={definition}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Glossary', href: '/glossary' },
          { name: term, href: path },
        ]}
      />

      <Band tone="page" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="space-y-5">
              {body.map((p, i) => (
                <p key={i} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {clienterNote && (
            <Reveal className="mt-10">
              <div className="rounded-lp-card border border-lp-line bg-lp-tint p-6">
                <h2 className="font-display text-lg font-semibold text-lp-heading">How it works in Clienter</h2>
                <p className="mt-2 leading-[1.7] text-lp-copy">{clienterNote}</p>
                <Link
                  href="/features"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lp-brand hover:text-lp-brandDeep"
                >
                  Explore Clienter’s features
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}

          {relatedTerms.length > 0 && (
            <Reveal className="mt-12">
              <h2 className="font-display text-sm font-semibold text-lp-heading">Related terms</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {relatedTerms.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/glossary/${t.slug}`}
                    className="rounded-full bg-lp-tint px-4 py-1.5 text-sm font-medium text-lp-brand ring-1 ring-inset ring-[rgba(194,65,12,0.12)] transition-colors hover:text-lp-brandDeep"
                  >
                    {t.term}
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </Band>

      {related.length > 0 && (
        <Band tone="tint" className="py-16 sm:py-24">
          <div className="px-6 sm:px-10 lg:px-16">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Title size="md">Put it into practice</Title>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map(({ href, label, desc }, i) => (
                <Reveal key={href} delay={i * 70}>
                  <Link href={href} className="group block h-full">
                    <Card className="h-full p-5" dots={false}>
                      <span className="flex items-center justify-between">
                        <span className="font-display text-base font-semibold text-lp-heading">{label}</span>
                        <ArrowUpRight className="h-4 w-4 text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
                      </span>
                      <span className="mt-2 text-sm leading-[1.6] text-lp-copy">{desc}</span>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Band>
      )}

      <CtaSection
        title="Run the whole thing in one place"
        subtitle="Clienter turns these concepts into a workflow — leads, quotes, projects, invoices and payment tracking together. Start free."
        medium="glossary"
        campaign={path}
      />
    </PageShell>
  )
}
