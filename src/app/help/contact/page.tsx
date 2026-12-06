import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, MessageCircle, Clock } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { Band, Title, Card } from '@/components/landing/lp'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Contact Support',
  description:
    'Get help from the Clienter support team. Email us at support@clienter.co.in or use the Help button inside the app.',
  alternates: { canonical: '/help/contact' },
}

export default function HelpContactPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Help Center', path: '/help' },
          { name: 'Contact Support', path: '/help/contact' },
        ])}
      />

      <Band tone="page" className="pt-28 sm:pt-36 pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <Title as="h1" size="lg">
            Contact Support
          </Title>
          <p className="mt-4 text-lg text-lp-copy">
            We&apos;re here to help. Choose the best way to reach us.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="space-y-4">
            <Card className="p-6" dots={false} spot={false}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lp-brandLit text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-lp-heading">Email</h2>
                  <p className="mt-1 text-sm text-lp-copy">
                    Send us an email and we&apos;ll get back to you within 24 hours.
                  </p>
                  <a
                    href="mailto:support@clienter.co.in"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-lp-brand hover:text-lp-brandDeep"
                  >
                    support@clienter.co.in
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6" dots={false} spot={false}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lp-brandLit text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-lp-heading">In-App Help</h2>
                  <p className="mt-1 text-sm text-lp-copy">
                    Open the Clienter app and tap the <strong>Help</strong> button in the bottom-right corner for instant support.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6" dots={false} spot={false}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lp-brandLit text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-lp-heading">Response Time</h2>
                  <p className="mt-1 text-sm text-lp-copy">
                    We typically respond within 24 hours on business days. For urgent issues, please include &quot;URGENT&quot; in your email subject line.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-lp-muted">
              Before contacting us, check our{' '}
              <Link href="/help" className="font-medium text-lp-brand underline underline-offset-2 hover:text-lp-brandDeep">
                Help Center
              </Link>{' '}
              and{' '}
              <Link href="/docs" className="font-medium text-lp-brand underline underline-offset-2 hover:text-lp-brandDeep">
                Documentation
              </Link>{' '}
              — your answer might already be there.
            </p>
          </div>
        </div>
      </Band>
    </PageShell>
  )
}
