import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, CreditCard, CalendarX, Download } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Lede, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { FEATURE_PAGES, type FeaturePageConfig } from '@/lib/feature-pages'
import { Faq } from '@/components/landing/Faq'

const TRUST = [
  { icon: CreditCard, label: 'No credit card to start' },
  { icon: CalendarX, label: 'Cancel anytime' },
  { icon: Download, label: 'Export your data anytime' },
]

/**
 * Renders one in-depth feature explainer page from a config: what it is, how to
 * use it (steps), how it helps, where it fits, what's included, related
 * features, and an FAQ (with FAQPage + Breadcrumb rich-result schema).
 */
export function FeatureLanding({ config }: { config: FeaturePageConfig }) {
  const {
    path,
    navLabel,
    icon: Icon,
    eyebrow,
    h1,
    h1Highlight,
    subheading,
    intro,
    stepsHeading,
    steps,
    helpsHeading,
    helps,
    whereHeading,
    where,
    capabilitiesHeading,
    capabilities,
    faqHeading,
    faqs,
    ctaTitle,
    ctaSubtitle,
  } = config

  // Rotate the related grid through the whole feature set by starting after the
  // current page's own index, so each page links a different trio — spreading
  // internal links across all /features/<slug> pages instead of every page
  // pointing at the same first three.
  const selfIndex = FEATURE_PAGES.findIndex((f) => f.slug === config.slug)
  const others = [
    ...FEATURE_PAGES.slice(selfIndex + 1),
    ...FEATURE_PAGES.slice(0, selfIndex),
  ]
  const related = others.slice(0, 3)

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Features', path: '/features' },
            { name: navLabel, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Icon className="h-4 w-4" /> {eyebrow}
          </>
        }
        title={h1}
        highlight={h1Highlight}
        subtitle={subheading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Features', href: '/features' },
          { name: navLabel, href: path },
        ]}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={signupUrl('feature', path)}
            className="press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-lp-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-lp-brandDeep sm:w-auto"
          >
            {PRIMARY_CTA}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/features"
            className="press inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            See all features
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-lp-muted">
          {TRUST.map(({ icon: TIcon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <TIcon className="h-4 w-4 text-lp-brandLit" />
              {label}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* ── What is it ── */}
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

      {/* ── How to use (numbered steps) ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="px-6 sm:px-10 lg:px-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="md">{stepsHeading}</Title>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <Card className="flex h-full gap-4 p-6">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-lp-brandLit font-display text-lg font-semibold text-white shadow-[0_10px_24px_-12px_rgba(249,115,22,0.8)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-lp-heading">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-lp-copy">{step.desc}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* ── How it helps ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="md">{helpsHeading}</Title>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {helps.map(({ icon: HIcon, title, desc }, i) => (
            <Reveal key={title} delay={i * 90} className="group flex gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-lp-brandLit text-white shadow-[0_10px_24px_-12px_rgba(249,115,22,0.8)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <HIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-lp-heading">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-lp-copy">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── Where to use + What's included ── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Title size="sm">{whereHeading}</Title>
              <div className="mt-8 space-y-4">
                {where.map((w) => (
                  <Card key={w.title} className="p-5" dots={false}>
                    <h3 className="font-display text-base font-semibold text-lp-heading">{w.title}</h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-lp-copy">{w.desc}</p>
                  </Card>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <Title size="sm">{capabilitiesHeading}</Title>
              <ul className="mt-8 space-y-3.5">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[15px] text-lp-ink">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-lp-tint text-lp-brand">
                      <Check className="h-3 w-3" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ── Related features ── */}
      <Band tone="page" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Title size="sm">Explore more features</Title>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map(({ path: rPath, navLabel: rLabel, navDescription, icon: RIcon }, i) => (
            <Reveal key={rPath} delay={i * 70}>
              <Link href={rPath} className="group block h-full">
                <Card className="h-full p-5" dots={false}>
                  <span className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                      <RIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
                  </span>
                  <span className="mt-4 font-display text-base font-semibold text-lp-heading">{rLabel}</span>
                  <span className="mt-1.5 text-sm leading-[1.6] text-lp-copy">{navDescription}</span>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 font-semibold text-lp-brand transition-colors hover:text-lp-brandDeep"
          >
            See all features
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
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

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="feature" campaign={path} />
    </PageShell>
  )
}
