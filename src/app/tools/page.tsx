import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Wrench, Calculator, FileText } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, itemListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/seo/metadata'
import { TOOLS } from '@/lib/content/tools'

export const metadata: Metadata = buildMetadata({
  title: 'Free Tools for Freelancers — Calculators & Generators',
  description:
    'Free tools for freelancers and agencies in India: invoice and GST generators, a rate and GST calculator, TDS, retainer, and project cost tools. No signup.',
  path: '/tools',
  keywords: ['free tools for freelancers', 'freelance calculators india', 'invoice generator'],
})

export default function ToolsHubPage() {
  const calculators = TOOLS.filter((t) => t.kind === 'calculator')
  const generators = TOOLS.filter((t) => t.kind !== 'calculator')

  const Group = ({ title, icon: Icon, tools }: { title: string; icon: typeof Wrench; tools: typeof TOOLS }) => (
    <Reveal className="mb-14">
      <h2 className="flex items-center gap-2 text-[13px] font-semibold text-lp-brand">
        <Icon className="h-4 w-4" /> {title}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.slug} href={t.path} className="group block h-full">
            <Card className="h-full p-5" dots={false}>
              <span className="flex items-center justify-between">
                <span className="font-display text-base font-semibold text-lp-heading">{t.title}</span>
                <ArrowUpRight className="h-4 w-4 text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
              </span>
              <span className="mt-2 text-sm leading-[1.6] text-lp-copy">{t.tagline}</span>
            </Card>
          </Link>
        ))}
      </div>
    </Reveal>
  )

  return (
    <PageShell>
      <JsonLd
        data={[
          itemListSchema(
            TOOLS.map((t) => ({ name: t.title, path: t.path })),
            'Free tools for freelancers',
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Free Tools', path: '/tools' },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Wrench className="h-4 w-4" /> Free tools
          </>
        }
        title="Free tools for freelancers &"
        highlight="agencies"
        subtitle="Calculators and generators that do the fiddly maths and paperwork of running a client business — free, no signup, and in the currency you bill in. The GST and TDS tools are India-specific; the rest work anywhere."
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Free Tools', href: '/tools' },
        ]}
      />

      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Group title="Calculators" icon={Calculator} tools={calculators} />
          <Group title="Generators & documents" icon={FileText} tools={generators} />
        </div>
      </Band>

      <CtaSection
        title="Great tools. Even better together."
        subtitle="Clienter brings clients, projects, invoices, and payments into one workspace. Start free."
      />
    </PageShell>
  )
}
