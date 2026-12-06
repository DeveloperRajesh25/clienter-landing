import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Smartphone,
  Download,
  ShieldCheck,
  Bell,
  Wifi,
  FolderDown,
  CheckCircle2,
  AlertTriangle,
  Apple,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { pageMetadata, APP_URL } from '@/lib/site'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { breadcrumbSchema, mobileApplicationSchema } from '@/lib/structured-data'

/**
 * Release facts for the current APK in public/clienter.apk.
 *
 * Keep these three in sync with android/app/build.gradle in the clienter-mobile
 * repo whenever a new build is published — they drive the download card, the
 * structured data, and what users see before they tap.
 */
const APP_VERSION = '1.4.2'
const APP_SIZE = '4.6 MB'
const APP_UPDATED = 'November 2026'

export const metadata: Metadata = pageMetadata({
  title: 'Download the Clienter Android App',
  description:
    'Get Clienter on your Android phone. Manage clients, projects, invoices and payments from a real app — free download, no Play Store needed.',
  path: '/download',
  keywords: [
    'Clienter Android app',
    'client management app download',
    'freelance CRM app India',
    'invoice app APK',
  ],
})

// ── Install steps ───────────────────────────────────────────────────────────
// Written against the dialogs Android actually shows. Users WILL hit the
// unknown-sources and Play Protect warnings, and a download page that doesn't
// mention them reads as sketchy — naming them up front is what makes the
// process feel normal instead of alarming.
const STEPS: { title: string; body: string }[] = [
  {
    title: 'Tap Download APK',
    body: 'Chrome will warn that "this type of file can harm your device". That message appears for every APK on the internet. Choose Download anyway.',
  },
  {
    title: 'Open the downloaded file',
    body: 'Tap the download notification, or find clienter.apk in Files → Downloads and tap it.',
  },
  {
    title: 'Allow installs from this source',
    body: 'Android will say your phone "isn\'t allowed to install unknown apps from this source". Tap Settings, turn on Allow from this source, then press back.',
  },
  {
    title: 'Install',
    body: 'Tap Install. If Play Protect offers to scan the app or says it wasn\'t recognised, choose Install anyway — it flags everything that doesn\'t come from the Play Store.',
  },
  {
    title: 'Sign in',
    body: 'Open Clienter and sign in with the same email or Google account you already use. All your data is exactly where you left it.',
  },
]

const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Smartphone,
    title: 'Built for your phone',
    body: 'Bottom navigation, swipeable pipelines and full-screen chat — the whole workspace, sized for one hand.',
  },
  {
    icon: FolderDown,
    title: 'Real file downloads',
    body: 'Invoices, contracts and project files save straight into your Downloads folder like any other app.',
  },
  {
    icon: ShieldCheck,
    title: 'Same secure account',
    body: 'The app is a signed, secure wrapper around app.clienter.co.in. Nothing is stored on the phone — your data lives in your Clienter account.',
  },
]

// Stated plainly so nobody installs expecting something the build doesn't do.
const NOTES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Wifi,
    title: 'Needs an internet connection',
    body: 'The app works online only. There is no offline mode yet.',
  },
  {
    icon: Bell,
    title: 'Notifications',
    body: "Meeting reminders, payments and messages reach your lock screen, even when Clienter is closed. You'll be asked to allow notifications the first time you sign in.",
  },
  {
    icon: Download,
    title: 'Updates are manual',
    body: 'There is no auto-update yet. When a new version ships, come back here and install it over the old one — nothing is lost.',
  },
]

export default function DownloadPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Download', path: '/download' },
          ]),
          mobileApplicationSchema({ version: APP_VERSION, fileSize: APP_SIZE }),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Smartphone className="h-4 w-4" /> Android app
          </>
        }
        title="Clienter, now on your"
        highlight="phone"
        subtitle="Run your whole client business from your pocket — leads, projects, invoices and payments. Free download, straight from us."
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Download', href: '/download' },
        ]}
      >
        <div className="flex flex-col items-center gap-4">
          <a
            href="/clienter.apk"
            download
            className="press inline-flex items-center gap-2.5 rounded-full bg-lp-brand px-8 py-4 text-base font-semibold text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-lp-brandDeep"
          >
            <Download className="h-5 w-5" />
            Download APK
          </a>

          <p className="text-sm text-lp-muted">
            Version {APP_VERSION} · {APP_SIZE} · Android 7.0 and newer
          </p>
          <p className="text-xs text-lp-muted">Updated {APP_UPDATED}</p>
        </div>
      </PageHero>

      {/* Why it isn't on the Play Store — answered before anyone has to wonder. */}
      <Band tone="page" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Card className="p-7 sm:p-9">
              <h2 className="font-display text-xl font-semibold text-lp-heading">
                Why is this a direct download?
              </h2>
              <p className="mt-3 leading-relaxed text-lp-copy">
                We&apos;re publishing to the Play Store soon. Rather than make you wait for review,
                you can install the app today straight from us. It&apos;s the same Clienter you
                already use — a signed, secure app around{' '}
                <span className="font-medium text-lp-heading">app.clienter.co.in</span>, with the
                same account, the same data and the same privacy rules.
              </p>
            </Card>
          </Reveal>
        </div>
      </Band>

      {/* Install guide */}
      <Band tone="tint" className="pb-16">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <Title as="h2" size="md">
              How to install it
            </Title>
            <p className="mt-3 text-lp-copy">
              Takes about a minute. Android shows a couple of security warnings along the way —
              that&apos;s normal for any app installed outside the Play Store, and here&apos;s
              exactly what they look like.
            </p>
          </Reveal>

          <ol className="mt-10 space-y-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <li>
                  <Card className="p-5">
                    <div className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lp-brand text-sm font-semibold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-lp-heading">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-lp-copy">{step.body}</p>
                      </div>
                    </div>
                  </Card>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Band>

      {/* What you get */}
      <Band tone="page" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <Title as="h2" size="md" className="text-center">
              What you get
            </Title>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <Card className="h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-lp-heading">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-lp-copy">{f.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* Good to know */}
      <Band tone="tint" className="pb-16">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <Title as="h2" size="md">
              Good to know
            </Title>
          </Reveal>

          <div className="mt-8 space-y-3">
            {NOTES.map((n, i) => (
              <Reveal key={n.title} delay={i * 60}>
                <Card className="p-5">
                  <div className="flex gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                      <n.icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-lp-heading">{n.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-lp-copy">{n.body}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* Troubleshooting */}
      <Band tone="page" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Card className="p-7 sm:p-9">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-lp-heading">
                <AlertTriangle className="h-5 w-5 text-lp-brand" />
                If something goes wrong
              </h2>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-lp-heading">
                    &ldquo;Install blocked&rdquo; or &ldquo;unknown apps&rdquo;
                  </dt>
                  <dd className="mt-1 leading-relaxed text-lp-copy">
                    Step 3 above — turn on <em>Allow from this source</em> for whichever app you
                    opened the file with (usually Chrome or Files).
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-lp-heading">&ldquo;App not installed&rdquo;</dt>
                  <dd className="mt-1 leading-relaxed text-lp-copy">
                    You likely have an older Clienter build installed. Uninstall it and try again —
                    your data is safe in your account, not on the phone.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-lp-heading">Blank or stuck screen on launch</dt>
                  <dd className="mt-1 leading-relaxed text-lp-copy">
                    Check your internet connection and reopen the app. If it persists, email{' '}
                    <a
                      href="mailto:support@clienter.co.in"
                      className="font-medium text-lp-brand hover:underline"
                    >
                      support@clienter.co.in
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        </div>
      </Band>

      {/* iPhone */}
      <Band tone="tint" className="pb-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <Card className="p-7 sm:p-9">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                    <Apple className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-lp-heading">On an iPhone?</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-lp-copy">
                      There&apos;s no iOS app yet. Open Clienter in Safari and tap{' '}
                      <em>Share → Add to Home Screen</em> — you&apos;ll get an app icon and a
                      full-screen experience.
                    </p>
                  </div>
                </div>
                <a
                  href={APP_URL}
                  className="press inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Open Clienter
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Card>
          </Reveal>
        </div>
      </Band>

      {/* Second download prompt for anyone who read to the bottom first. */}
      <Band tone="page" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Card className="p-9">
              <div className="text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lp-tint text-lp-brand">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <Title as="h2" size="sm" className="mt-5">
                  Ready to install?
                </Title>
                <p className="mx-auto mt-3 max-w-md text-lp-copy">
                  Free, {APP_SIZE}, and works with the account you already have.
                </p>
                <a
                  href="/clienter.apk"
                  download
                  className="press mt-7 inline-flex items-center gap-2.5 rounded-full bg-lp-brand px-8 py-4 text-base font-semibold text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-lp-brandDeep"
                >
                  <Download className="h-5 w-5" />
                  Download APK
                </a>
                <p className="mt-4 text-sm text-lp-muted">
                  Don&apos;t have an account yet?{' '}
                  <Link
                    href={signupUrl('download', '/download')}
                    className="font-medium text-lp-brand hover:underline"
                  >
                    Create one free
                  </Link>
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </Band>

      <CtaSection medium="download" campaign="/download" />
    </PageShell>
  )
}
