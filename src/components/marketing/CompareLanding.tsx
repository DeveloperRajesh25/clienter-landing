import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Minus, Sparkles, Info } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Card } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { SourceList } from '@/components/marketing/SourceList'
import type { ComparePageConfig } from '@/lib/content/compare/_type'

/** A pros/cons card. */
function ProsCons({ title, pros, cons, accent }: { title: string; pros: string[]; cons: string[]; accent: boolean }) {
  return (
    <Card className={`p-6 sm:p-8 ${accent ? 'ring-1 ring-lp-lineStrong' : ''}`} dots={false}>
      <h3 className="font-display text-xl font-semibold text-lp-heading">{title}</h3>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-lp-brand">Strengths</p>
      <ul className="mt-3 space-y-2.5">
        {pros.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[15px] text-lp-ink">
            <Check className="mt-0.5 h-4 w-4 flex-none text-lp-brandLit" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-lp-muted">Trade-offs</p>
      <ul className="mt-3 space-y-2.5">
        {cons.map((c) => (
          <li key={c} className="flex items-start gap-2.5 text-[15px] text-lp-copy">
            <Minus className="mt-0.5 h-4 w-4 flex-none text-lp-muted/60" />
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

/**
 * Renders one `/compare/clienter-vs-<competitor>` page from its config. Includes
 * a responsive feature table, fair pros/cons for both tools, a ₹ pricing
 * comparison, a "who should choose which" split, migration notes, an FAQ (with
 * FAQPage schema), and a dated accuracy disclaimer.
 */
export function CompareLanding({ config }: { config: ComparePageConfig }) {
  const {
    path,
    competitor,
    breadcrumbLabel,
    eyebrow,
    h1,
    h1Highlight,
    subheading,
    intro,
    tableHeading,
    rows,
    clienterPros,
    clienterCons,
    competitorPros,
    competitorCons,
    pricing,
    chooseClienter,
    chooseOther,
    migration,
    faqHeading,
    faqs,
    related,
    ctaTitle,
    ctaSubtitle,
    asOf,
    sources,
  } = config

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Compare', path: '/compare' },
            { name: breadcrumbLabel, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Sparkles className="h-4 w-4" /> {eyebrow}
          </>
        }
        title={h1}
        highlight={h1Highlight}
        subtitle={subheading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Compare', href: '/compare' },
          { name: breadcrumbLabel, href: path },
        ]}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={signupUrl('comparison', path)}
            className="press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-lp-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-lp-brandDeep sm:w-auto"
          >
            {PRIMARY_CTA}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/pricing"
            className="press inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            See pricing
          </Link>
        </div>
      </PageHero>

      {/* ── Intro ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Title size="md">{intro.heading}</Title>
            <div className="mt-6 space-y-5">
              {intro.body.map((p, i) => (
                <p key={i} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ── Feature comparison table ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">{tableHeading}</Title>
          </Reveal>
          <Reveal className="mt-12">
            <div className="overflow-x-auto rounded-lp-card border border-lp-line bg-white shadow-lp-card">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-lp-line">
                    <th className="px-5 py-4 font-display text-sm font-semibold text-lp-muted sm:px-7">Feature</th>
                    <th className="bg-lp-tint px-5 py-4 font-display text-sm font-semibold text-lp-brand sm:px-7">
                      Clienter
                    </th>
                    <th className="px-5 py-4 font-display text-sm font-semibold text-lp-muted sm:px-7">{competitor}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.feature} className="border-b border-lp-line last:border-0">
                      <td className="px-5 py-4 font-medium text-lp-ink sm:px-7">{row.feature}</td>
                      <td className="bg-lp-tint px-5 py-4 text-lp-ink sm:px-7">{row.clienter}</td>
                      <td className="px-5 py-4 text-lp-copy sm:px-7">{row.other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs text-lp-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
              <span>
                Competitor details are our fair reading as of {asOf} and can change. Always check{' '}
                {competitor}’s own site for their current plans and pricing. Where something is not
                stated on their own pages we say so rather than claiming they do not have it.
              </span>
            </p>
            <SourceList sources={sources} />
          </Reveal>
        </div>
      </Band>

      {/* ── Pros / cons ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">An honest look at both</Title>
            <p className="mx-auto mt-4 max-w-[46ch] text-[17px] leading-[1.6] text-lp-copy sm:text-[19px]">
              No tool is perfect. Here’s where each one is strong and where it isn’t.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <ProsCons title="Clienter" pros={clienterPros} cons={clienterCons} accent />
            </Reveal>
            <Reveal delay={80}>
              <ProsCons title={competitor} pros={competitorPros} cons={competitorCons} accent={false} />
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ── Pricing comparison ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <Reveal>
            <Title size="md">{pricing.heading}</Title>
            <div className="mt-6 space-y-5">
              {pricing.body.map((p, i) => (
                <p key={i} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ── Who should choose which ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="h-full p-6 ring-1 ring-lp-lineStrong sm:p-8" dots={false}>
                <h3 className="font-display text-xl font-semibold text-lp-heading">{chooseClienter.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {chooseClienter.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] text-lp-ink">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-lp-brandLit" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={80}>
              <Card className="h-full p-6 sm:p-8" dots={false}>
                <h3 className="font-display text-xl font-semibold text-lp-heading">{chooseOther.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {chooseOther.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] text-lp-copy">
                      <ArrowRight className="mt-0.5 h-4 w-4 flex-none text-lp-muted" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ── Migration ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <Reveal>
            <Title size="md">{migration.heading}</Title>
            <div className="mt-6 space-y-5">
              {migration.body.map((p, i) => (
                <p key={i} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ── Related ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="sm">Keep comparing</Title>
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
      </Band>

      {/* ── FAQ ── */}
      <Band tone="page" className="mx-auto max-w-3xl pb-16 sm:pb-24">
        <Reveal>
          <Title size="md" className="text-center">
            {faqHeading}
          </Title>
        </Reveal>
        <div className="mt-10">
          <Faq items={faqs} variant="cards" />
        </div>
      </Band>

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="comparison" campaign={path} />
    </PageShell>
  )
}
