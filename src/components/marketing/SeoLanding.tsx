import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, X, Sparkles, CreditCard, CalendarX, Download } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { DataSecurity } from '@/components/marketing/DataSecurity'
import { Band, Title, Lede, Card } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import type { SeoLandingConfig } from '@/lib/seo-pages'

/** Honest reassurance chips shared across every SEO landing page. */
const TRUST = [
  { icon: CreditCard, label: 'No credit card to start' },
  { icon: CalendarX, label: 'Cancel anytime' },
  { icon: Download, label: 'Export your data anytime' },
]

/**
 * Renders one keyword-targeted SEO landing page from a config, on the `lp`
 * design system — the same inset blocks, weight-600 display type, one card and
 * one saturated colour the homepage uses. Every section stays config-driven so
 * each page keeps its unique H1, copy, FAQ (with FAQPage schema) and internal
 * links; only the presentation is shared.
 */
export function SeoLanding({ config }: { config: SeoLandingConfig }) {
  const {
    path,
    breadcrumbLabel,
    eyebrow,
    h1,
    h1Highlight,
    subheading,
    intro,
    benefits,
    capabilities,
    compare,
    faqHeading,
    faqs,
    related,
    ctaTitle,
    ctaSubtitle,
  } = config

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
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
          { name: breadcrumbLabel, href: path },
        ]}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={signupUrl('seo-landing', path)}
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

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-lp-muted">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <Icon className="h-4 w-4 text-lp-brandLit" />
              {label}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* ── What is / intro ── */}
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

      {/* ── Benefits grid ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="px-6 sm:px-10 lg:px-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">{benefits.heading}</Title>
            <Lede className="mx-auto mt-4">{benefits.sub}</Lede>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {benefits.items.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 90} className="group flex gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-lp-brandLit text-white shadow-[0_10px_24px_-12px_rgba(249,115,22,0.8)] transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-lp-heading">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-lp-copy">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* ── Capabilities checklist ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="md">{capabilities.heading}</Title>
          <Lede className="mx-auto mt-4">{capabilities.sub}</Lede>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map(({ icon: Icon, title, desc }, i) => (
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

      {/* ── Comparison ledger ── */}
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
                  The old way
                </div>
                <div className="flex items-center gap-2 bg-lp-tint px-5 py-4 text-lp-brand sm:px-8">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lp-brandLit text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  With Clienter
                </div>
              </div>
              {compare.old.map((oldItem, i) => (
                <div
                  key={oldItem}
                  className="group grid grid-cols-2 border-t border-lp-line text-[15px]"
                >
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

      {/* ── Data privacy ── */}
      <DataSecurity className="pb-4" />

      {/* ── Related pages (internal links) ── */}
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

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="seo-landing" campaign={path} />
    </PageShell>
  )
}
