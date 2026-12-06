import Link from 'next/link'
import { ArrowUpRight, FileText, Check, Info } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Card } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { CopyButton } from '@/components/marketing/CopyButton'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import type { TemplateConfig } from '@/lib/content/templates/_type'

/** Renders one `/templates/<slug>` page: intro, copyable template, how-to, FAQ. */
export function TemplatePage({ config }: { config: TemplateConfig }) {
  const {
    path,
    title,
    eyebrow,
    h1,
    h1Highlight,
    subheading,
    intro,
    templateTitle,
    templateBody,
    howToUse,
    tips,
    faqHeading,
    faqs,
    related,
    ctaTitle,
    ctaSubtitle,
    disclaimer,
  } = config

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Templates', path: '/templates' },
            { name: title, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <FileText className="h-4 w-4" /> {eyebrow}
          </>
        }
        title={h1}
        highlight={h1Highlight}
        subtitle={subheading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Templates', href: '/templates' },
          { name: title, href: path },
        ]}
      />

      {/* Intro */}
      <Band tone="page" className="pt-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="space-y-4">
              {intro.map((p, i) => (
                <p key={i} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      {/* The template */}
      <Band tone="page" className="py-12">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lp-line bg-lp-tint px-5 py-4 sm:px-7">
                <h2 className="font-display text-base font-semibold text-lp-heading">{templateTitle}</h2>
                <CopyButton text={templateBody} filename={`${config.slug}.txt`} />
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-6 font-mono text-[13px] leading-relaxed text-lp-ink sm:px-7">
                {templateBody}
              </pre>
            </div>
            {disclaimer && (
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-lp-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
                <span>{disclaimer}</span>
              </p>
            )}
          </Reveal>
        </div>
      </Band>

      {/* How to use */}
      <Band tone="page" className="py-12">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Title size="sm">How to use this template</Title>
            <ol className="mt-6 space-y-3">
              {howToUse.map((step, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-lp-copy">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-lp-tint font-display text-xs font-semibold text-lp-brand">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-10">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-lp-muted">Tips</h3>
            <ul className="mt-4 space-y-2.5">
              {tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[15px] text-lp-copy">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-lp-brandLit" />
                  {tip}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Band>

      {/* Related */}
      {related.length > 0 && (
        <Band tone="page" className="py-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="sm">More free templates & tools</Title>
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
      )}

      {/* FAQ */}
      <Band tone="page" className="mx-auto max-w-3xl py-12">
        <Reveal>
          <Title size="md" className="text-center">
            {faqHeading}
          </Title>
        </Reveal>
        <div className="mt-10">
          <Faq items={faqs} variant="cards" />
        </div>
      </Band>

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="template" campaign={path} />
    </PageShell>
  )
}
