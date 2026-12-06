import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, X, Sparkles, Info } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Lede, Card } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { SourceList } from '@/components/marketing/SourceList'
import type { AlternativePageConfig } from '@/lib/content/alternative/_type'

/** Renders one `/alternatives/<slug>` page from its config. */
export function AlternativeLanding({ config }: { config: AlternativePageConfig }) {
  const {
    path,
    competitor,
    breadcrumbLabel,
    eyebrow,
    h1,
    h1Highlight,
    subheading,
    intro,
    whySwitch,
    clienterFit,
    otherOptions,
    compare,
    pricing,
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
            { name: 'Alternatives', path: '/compare' },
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
          { name: 'Alternatives', href: '/compare' },
          { name: breadcrumbLabel, href: path },
        ]}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={signupUrl('alternatives', path)}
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

      {/* ── Why switch ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="px-6 sm:px-10 lg:px-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">{whySwitch.heading}</Title>
            <Lede className="mx-auto mt-4">{whySwitch.sub}</Lede>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whySwitch.items.map(({ title, desc }, i) => (
              <Reveal key={title} delay={i * 70}>
                <Card className="h-full p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lp-tint text-lp-muted">
                    <X className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-lp-heading">{title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-lp-copy">{desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* ── Clienter fit ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="md">{clienterFit.heading}</Title>
          <Lede className="mx-auto mt-4">{clienterFit.sub}</Lede>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clienterFit.items.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 70}>
              <Card className="h-full p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-lp-heading">{title}</h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-lp-copy">{desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── Other options (optional, listicle intent) ── */}
      {otherOptions && (
        <Band tone="tint" className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-6 sm:px-10">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Title size="md">{otherOptions.heading}</Title>
              <Lede className="mx-auto mt-4">{otherOptions.sub}</Lede>
            </Reveal>
            <div className="mt-12 space-y-4">
              {otherOptions.items.map(({ name, desc }, i) => (
                <Reveal key={name} delay={i * 50}>
                  <Card className="p-6" dots={false}>
                    <h3 className="font-display text-lg font-semibold text-lp-heading">{name}</h3>
                    <p className="mt-1.5 leading-[1.6] text-lp-copy">{desc}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-xs text-lp-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
              <span>
                Details on other tools are our fair reading as of {asOf} and can change — check each
                tool’s own site for current features and pricing. Where something is not stated on a
                tool’s own pages we say so rather than claiming it does not have it.
              </span>
            </p>
            <SourceList sources={sources} />
          </div>
        </Band>
      )}

      {/* ── Compare ledger ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">{compare.heading}</Title>
            <Lede className="mx-auto mt-4">{compare.sub}</Lede>
          </Reveal>
          <Reveal className="mt-14">
            <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
              <div className="grid grid-cols-2 text-sm font-semibold">
                <div className="flex items-center gap-2 px-5 py-4 text-lp-muted sm:px-8">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lp-tint text-lp-muted">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  {competitor}
                </div>
                <div className="flex items-center gap-2 bg-lp-tint px-5 py-4 text-lp-brand sm:px-8">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lp-brandLit text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  With Clienter
                </div>
              </div>
              {compare.old.map((oldItem, i) => (
                <div key={oldItem} className="group grid grid-cols-2 border-t border-lp-line text-[15px]">
                  <div className="flex items-start gap-3 px-5 py-4 text-lp-copy sm:px-8">
                    <X className="mt-0.5 h-4 w-4 flex-none text-lp-muted/60" />
                    <span>{oldItem}</span>
                  </div>
                  <div className="flex items-start gap-3 bg-lp-tint px-5 py-4 text-lp-ink sm:px-8">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-lp-brandLit" />
                    <span className="font-medium">{compare.calm[i]}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ── Pricing ── */}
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
            {/* Sources also sit here, because the `otherOptions` block above is
                optional and most of these pages do not render it. */}
            {!otherOptions && <SourceList sources={sources} />}
          </Reveal>
        </div>
      </Band>

      {/* ── Related ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="sm">Keep exploring</Title>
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

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="alternatives" campaign={path} />
    </PageShell>
  )
}
