import type { Metadata } from 'next'
import Link from 'next/link'
import { BookText } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, itemListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/seo/metadata'
import { GLOSSARY_TERMS, GLOSSARY_CATEGORIES } from '@/lib/content/glossary'

export const metadata: Metadata = buildMetadata({
  title: 'Freelance & Agency Glossary — Clienter',
  description:
    'Plain-English definitions of the client, project, invoicing, and agency terms freelancers actually run into — CRM, retainer, GST, scope of work, and more.',
  path: '/glossary',
  keywords: ['freelance glossary', 'agency terms', 'crm glossary'],
})

export default function GlossaryHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          itemListSchema(
            GLOSSARY_TERMS.map((t) => ({ name: t.term, path: t.path })),
            'Clienter freelance & agency glossary',
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Glossary', path: '/glossary' },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <BookText className="h-4 w-4" /> Glossary
          </>
        }
        title="The freelance & agency"
        highlight="glossary"
        subtitle="Every client, project, invoicing, and agency term explained in plain English — with an Indian-freelance lens and a link to where it lives in Clienter."
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Glossary', href: '/glossary' },
        ]}
      />

      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          {GLOSSARY_CATEGORIES.map((category) => {
            const terms = GLOSSARY_TERMS.filter((t) => t.category === category)
            if (terms.length === 0) return null
            return (
              <Reveal key={category} className="mb-14">
                <h2 className="text-[13px] font-semibold text-lp-brand">
                  {category}
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {terms.map((t) => (
                    <Link key={t.slug} href={t.path} className="group block h-full">
                      <Card className="h-full px-4 py-3" dots={false}>
                        <span className="font-display text-[15px] font-semibold text-lp-heading transition-colors group-hover:text-lp-brand">
                          {t.term}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-xs leading-[1.6] text-lp-copy">
                          {t.definition}
                        </span>
                      </Card>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </Band>

      <CtaSection
        title="From glossary to getting it done"
        subtitle="Clienter turns these ideas into one workflow for your clients, projects, and invoices. Start free."
      />
    </PageShell>
  )
}
