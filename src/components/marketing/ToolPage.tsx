import Link from 'next/link'
import { ArrowUpRight, Wrench } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Card } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { ToolInteractive } from '@/components/tools/ToolInteractive'
import { ToolQualifier } from '@/components/tools/ToolQualifier'
import type { ToolConfig } from '@/lib/content/tools/_type'

/** Renders one `/tools/<slug>` page: the tool (client island) + SEO content. */
export function ToolPage({ config }: { config: ToolConfig }) {
  const { slug, path, kind, eyebrow, h1, h1Highlight, subheading, sections, faqHeading, faqs, related, ctaTitle, ctaSubtitle } = config

  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Free Tools', path: '/tools' },
            { name: config.title, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Wrench className="h-4 w-4" /> {eyebrow}
          </>
        }
        title={h1}
        highlight={h1Highlight}
        subtitle={subheading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Free Tools', href: '/tools' },
          { name: config.title, href: path },
        ]}
      />

      {/* The tool itself */}
      <Band tone="page" className="pt-4">
        <div className="mx-auto max-w-5xl">
          <ToolInteractive slug={slug} kind={kind} />
        </div>
      </Band>

      {/* Supporting SEO content */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          {sections.map((s, i) => (
            <Reveal key={s.heading} className={i > 0 ? 'mt-12' : ''}>
              <Title size="sm">{s.heading}</Title>
              <div className="mt-4 space-y-4">
                {s.body.map((p, j) => (
                  <p key={j} className="text-[17px] leading-[1.7] text-lp-copy sm:text-[19px]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* Related */}
      {related.length > 0 && (
        <Band tone="page" className="pb-16 sm:pb-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title size="sm">More free tools & guides</Title>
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

      {/* One qualifying question, then an honest recommendation. Placed above the
          FAQ so it is seen right after the tool has been used, which is the only
          moment the visitor is thinking about their own situation. */}
      <ToolQualifier campaign={path} />

      {/* FAQ */}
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

      <CtaSection title={ctaTitle} subtitle={ctaSubtitle} medium="tool" campaign={path} />
    </PageShell>
  )
}
