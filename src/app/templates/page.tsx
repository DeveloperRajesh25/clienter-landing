import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, itemListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/seo/metadata'
import { TEMPLATES } from '@/lib/content/templates'

export const metadata: Metadata = buildMetadata({
  title: 'Free Templates for Freelancers — Contracts, Proposals & More',
  description:
    'Free, copyable templates for freelancers and agencies: freelance contract, proposal, scope of work, NDA, invoice, quotation, onboarding, and retainer templates.',
  path: '/templates',
  keywords: ['freelance templates', 'freelance contract template', 'proposal template'],
})

export default function TemplatesHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          itemListSchema(
            TEMPLATES.map((t) => ({ name: t.title, path: t.path })),
            'Free templates for freelancers',
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Templates', path: '/templates' },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <FileText className="h-4 w-4" /> Templates
          </>
        }
        title="Free templates for freelancers &"
        highlight="agencies"
        subtitle="Copyable contracts, proposals, checklists and invoices — the paperwork of running a client business, ready to use and adapt. Amounts and governing law are placeholders you fill in, so they work wherever you invoice. Free, no signup."
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Templates', href: '/templates' },
        ]}
      />

      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 60}>
                <Link href={t.path} className="group block h-full">
                  <Card className="h-full p-5" dots={false}>
                    <span className="flex items-center justify-between">
                      <span className="font-display text-base font-semibold text-lp-heading">{t.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
                    </span>
                    <span className="mt-2 text-sm leading-[1.6] text-lp-copy">{t.tagline}</span>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      <CtaSection
        title="Templates are a start. Clienter finishes the job."
        subtitle="Send proposals clients e-sign, raise invoices, and track it all in one place. Start free."
      />
    </PageShell>
  )
}
