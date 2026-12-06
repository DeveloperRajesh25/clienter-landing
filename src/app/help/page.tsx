import type { Metadata } from 'next'
import Link from 'next/link'
import {
  User, CreditCard, Users, FolderKanban, Filter, FileText, Receipt,
  CheckSquare, Calendar, MessageSquare, UserPlus, Globe, Plug, Gift,
  Shield, Smartphone, Wrench, Mail,
} from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { Band, Title, Card } from '@/components/landing/lp'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'
import { DocsSearch } from '@/components/docs/DocsSearch'
import { buildSearchIndex } from '@/lib/docs/content'
import { HELP_CATEGORIES } from '@/lib/docs/sections'

export const metadata: Metadata = {
  title: 'Help Center',
  description:
    'Get answers to common questions about Clienter — account setup, billing, clients, projects, invoicing, and troubleshooting.',
  alternates: { canonical: '/help' },
}

const CATEGORY_ICONS: Record<string, typeof User> = {
  User, CreditCard, Users, FolderKanban, Filter, FileText, Receipt,
  CheckSquare, Calendar, MessageSquare, UserPlus, Globe, Plug, Gift,
  Shield, Smartphone, Wrench, Mail,
}

export default function HelpPage() {
  const searchItems = buildSearchIndex()

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Help Center', path: '/help' }])} />

      <Band tone="page" className="pt-28 sm:pt-36 pb-16">
        <div className="mx-auto max-w-5xl text-center">
          <Title as="h1" size="lg">
            Help Center
          </Title>
          <p className="mt-4 text-lg text-lp-copy max-w-2xl mx-auto">
            Find answers to common questions and learn how to get the most out of Clienter.
          </p>
          <div className="mt-8 mx-auto max-w-xl">
            <DocsSearch items={searchItems} />
          </div>
        </div>
      </Band>

      <Band tone="page" className="pb-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HELP_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon] ?? FileText
              const href = cat.articles.length > 0 ? `/help/${cat.articles[0]}` : '/contact'
              return (
                <Link key={cat.slug} href={href} className="group block h-full">
                  <Card className="h-full p-6" dots={false}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lp-brandLit text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-semibold text-lp-heading">
                      {cat.title}
                    </h2>
                    <p className="mt-1 text-sm text-lp-copy leading-relaxed">
                      {cat.description}
                    </p>
                    {cat.articles.length > 0 && (
                      <p className="mt-3 text-xs font-semibold text-lp-brand">
                        {cat.articles.length} article{cat.articles.length !== 1 ? 's' : ''}
                      </p>
                    )}
                  </Card>
                </Link>
              )
            })}
          </div>

          <Card className="mt-16 p-8 text-center" dots={false} spot={false}>
            <h2 className="font-display text-xl font-semibold text-lp-heading">Still need help?</h2>
            <p className="mt-2 text-lp-copy">
              Our support team is ready to help you with any question.
            </p>
            <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href="mailto:support@clienter.co.in"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lp-brand px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-lp-brandDeep"
              >
                <Mail className="h-4 w-4" />
                Email Support
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform hover:-translate-y-0.5"
              >
                Contact Us
              </Link>
            </div>
          </Card>
        </div>
      </Band>
    </PageShell>
  )
}
