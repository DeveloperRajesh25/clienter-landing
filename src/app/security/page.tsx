import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Lock,
  ShieldCheck,
  Database,
  CreditCard,
  Download,
  EyeOff,
  ServerCog,
  KeyRound,
  Globe,
  Fingerprint,
  Layers,
  Bug,
  Mail,
  ArrowRight,
  Check,
  type LucideIcon,
} from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Accent, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { CountUp } from '@/components/landing/CountUp'
import { Faq } from '@/components/landing/Faq'
import { JsonLd } from '@/components/marketing/JsonLd'
import { pageMetadata, CONTACT, LEGAL } from '@/lib/site'
import { breadcrumbSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'Security & Data Protection',
  description:
    'How Clienter keeps your business and client data safe: encryption in transit, per-account data isolation, secure payments, and full data export — no lock-in.',
  path: '/security',
  keywords: ['Clienter security', 'data protection', 'secure freelancer software'],
})

// ── Guarantee stat band ─────────────────────────────────────────────────────
// Product-fact figures only, each grounded in a practice below. `to` drives the
// scroll-triggered count-up; suffix/prefix ride along.
const GUARANTEES = [
  { to: 256, suffix: '-bit', label: 'Encryption in transit (HTTPS / TLS)' },
  { to: 100, suffix: '%', label: 'Per-account data isolation' },
  { to: 0, suffix: '', label: 'Times we sell or rent your data' },
  { to: 1, suffix: '-click', label: 'Export anytime — no lock-in' },
]

// ── Defense-in-depth layers (outer → inner) ─────────────────────────────────
// Doubles as the legend beside the concentric visual.
const LAYERS: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Globe,
    title: 'Managed infrastructure',
    desc: 'Supabase + Vercel, with strict security headers and a locked-down content-security policy.',
  },
  {
    icon: Lock,
    title: 'Encryption in transit',
    desc: 'Every request travels over HTTPS/TLS with HSTS enforced — nothing moves in the clear.',
  },
  {
    icon: Fingerprint,
    title: 'Secure authentication',
    desc: 'Passwords are hashed, never stored as plain text; sessions are handled by our auth provider.',
  },
  {
    icon: Database,
    title: 'Row-level isolation',
    desc: 'Database policies scope every row to its owner, so no account can reach another’s data.',
  },
]

// ── The 8 practices, grouped into themes (varied treatment, not 8 cards) ─────
type Practice = { icon: LucideIcon; title: string; desc: string }
type Theme = {
  n: string
  eyebrow: string
  icon: LucideIcon
  title: React.ReactNode
  desc: string
  items: Practice[]
}

const THEMES: Theme[] = [
  {
    n: '01',
    eyebrow: 'Encryption & access',
    icon: Lock,
    title: 'Locked down, end to end',
    desc: 'From the moment data leaves your device to the moment it’s stored, it stays encrypted and behind secure sign-in.',
    items: [
      {
        icon: Lock,
        title: 'Encrypted in transit',
        desc: 'All traffic is served over HTTPS/TLS, with HSTS enforced. Your data is encrypted while moving between your device and our servers.',
      },
      {
        icon: KeyRound,
        title: 'Secure authentication',
        desc: 'Passwords are hashed and never stored in plain text. Sessions are managed securely by our authentication provider.',
      },
    ],
  },
  {
    n: '02',
    eyebrow: 'Isolation & infrastructure',
    icon: Database,
    title: 'Your account, walled off',
    desc: 'We build on reputable managed platforms and enforce isolation at the database layer, so one customer can never see another.',
    items: [
      {
        icon: Database,
        title: 'Per-account data isolation',
        desc: 'Every account’s data is isolated using row-level security at the database layer, so one customer can never see another’s information.',
      },
      {
        icon: ServerCog,
        title: 'Hardened infrastructure',
        desc: 'We run on managed, reputable infrastructure (Supabase and Vercel) with security headers, a strict content-security policy, and regular updates.',
      },
    ],
  },
  {
    n: '04',
    eyebrow: 'Ownership & privacy',
    icon: ShieldCheck,
    title: 'Your data stays yours',
    desc: 'We collect only what’s needed to run Clienter, never sell it, and let you take it with you whenever you want.',
    items: [
      {
        icon: Download,
        title: 'Your data, exportable',
        desc: 'You can export your clients, projects, and invoices at any time. There’s no lock-in — your data stays yours.',
      },
      {
        icon: EyeOff,
        title: 'We never sell your data',
        desc: 'We do not sell or share your personal or client data with advertisers. We only use trusted providers needed to run the service.',
      },
      {
        icon: ShieldCheck,
        title: 'Privacy by design',
        desc: 'We collect only what we need to run Clienter, and we comply with applicable privacy law including India’s DPDP Act, 2023.',
      },
    ],
  },
]

const SECURITY_FAQS = [
  {
    q: 'Where is my data stored?',
    a: 'Clienter runs on managed, reputable infrastructure — Supabase for the database and Vercel for the application — with strict security headers and a locked-down content-security policy. Everything is served over HTTPS/TLS with HSTS enforced, so your data is encrypted while it moves between your device and our servers.',
  },
  {
    q: 'Who can see my clients and invoices?',
    a: 'Only you and the team members you invite. Every account’s data is isolated with row-level security at the database layer, so one customer can never see another’s information. We never sell or share your personal or client data with advertisers, and we collect only what we need to run the service.',
  },
  {
    q: 'Can I export or delete my data?',
    a: 'Yes. You can export your clients, projects, and invoices at any time — there’s no lock-in, your data stays yours. You can also request deletion; we comply with applicable privacy law, including India’s DPDP Act, 2023, and you can reach our Grievance Officer for any data request.',
  },
  {
    q: 'How are payments handled?',
    a: 'Payments are processed by Razorpay in India and PayPal elsewhere, both PCI-DSS compliant providers. We never see or store your full card details on our servers — sensitive payment information stays with the payment processor.',
  },
]

// ── Local presentational helpers ─────────────────────────────────────────────

/** One practice rendered as a light icon row with a top hairline divider — no card chrome. */
function PracticeRow({ icon: Icon, title, desc }: Practice) {
  return (
    <div className="group flex gap-4 border-t border-lp-line py-5 first:border-t-0 first:pt-0">
      <span className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="font-display text-base font-semibold text-lp-heading">{title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-lp-copy">{desc}</p>
      </div>
    </div>
  )
}

/** A theme block: intro on one side, its practices as icon rows on the other. Zig-zags via `flip`. */
function ThemeBlock({ theme, flip = false }: { theme: Theme; flip?: boolean }) {
  const Icon = theme.icon
  return (
    <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-14">
      <Reveal className={`lg:col-span-2 ${flip ? 'lg:order-2' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lp-brandLit text-white">
            <Icon className="h-5 w-5" />
          </span>
          <span className="font-display text-sm font-semibold text-lp-muted">{theme.n}</span>
        </div>
        <span className="mt-5 block text-[13px] font-semibold text-lp-brand">
          {theme.eyebrow}
        </span>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-lp-heading sm:text-[1.7rem]">
          {theme.title}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-lp-copy">{theme.desc}</p>
      </Reveal>

      <Reveal delay={120} className={`lg:col-span-3 ${flip ? 'lg:order-1' : ''}`}>
        <Card className="p-6 sm:p-8">
          {theme.items.map((it) => (
            <PracticeRow key={it.title} {...it} />
          ))}
        </Card>
      </Reveal>
    </div>
  )
}

export default function SecurityPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Security', path: '/security' },
        ])}
      />

      <PageHero
        eyebrow={
          <>
            <ShieldCheck className="h-4 w-4" /> Security &amp; trust
          </>
        }
        title="Your business data is"
        highlight="safe with us"
        subtitle="Your clients trust you with their work. You can trust us with your data. Here’s exactly how we protect it."
      />

      {/* ───────── Guarantee stat band ───────── */}
      <Band tone="tint" className="mt-16 py-4 sm:mt-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((g, i) => (
            <Reveal
              key={g.label}
              delay={i * 80}
              className="relative border-lp-line px-4 py-9 text-center sm:py-11 [&:nth-child(n+3)]:border-t lg:border-l lg:first:border-l-0 lg:[&:nth-child(n+3)]:border-t-0"
            >
              <div className="font-display text-4xl font-semibold tracking-[-0.02em] text-lp-brand sm:text-5xl">
                <CountUp to={g.to} suffix={g.suffix} />
              </div>
              <div className="mx-auto mt-2 max-w-[15rem] text-sm text-lp-muted">{g.label}</div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ───────── Defense in depth (layered visual) ───────── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-lp-brand">
                <Layers className="h-3.5 w-3.5" /> Defense in depth
              </span>
              <Title as="h2" size="md" className="mt-5">
                How your data is <Accent>protected</Accent>
              </Title>
              <p className="mt-4 text-[15px] leading-relaxed text-lp-copy sm:text-base">
                No single lock keeps data safe. We wrap yours in layers — each one an independent
                barrier between the outside world and your clients, projects, and invoices.
              </p>

              <ol className="mt-8 space-y-1">
                {LAYERS.map((layer, i) => {
                  const Icon = layer.icon
                  return (
                    <li
                      key={layer.title}
                      className="flex gap-4 border-t border-lp-line py-4 first:border-t-0"
                    >
                      <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-[11px] font-semibold text-lp-muted">
                            L{i + 1}
                          </span>
                          <h3 className="font-display text-[15px] font-semibold text-lp-heading">
                            {layer.title}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-sm leading-relaxed text-lp-copy">{layer.desc}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </Reveal>

            {/* Concentric layers wrapping "your data" — built from nested divs. */}
            <Reveal delay={140}>
              <div className="relative mx-auto max-w-md">
                {/* L1 — infrastructure */}
                <div className="rounded-[2.25rem] border border-lp-line bg-white p-5 shadow-lp-card">
                  <LayerTag icon={Globe} tone="stone">
                    Managed infrastructure
                  </LayerTag>
                  {/* L2 — encryption */}
                  <div className="mt-3 rounded-[1.9rem] border border-lp-line bg-lp-tint p-5">
                    <LayerTag icon={Lock} tone="soft">
                      Encryption in transit
                    </LayerTag>
                    {/* L3 — auth */}
                    <div className="mt-3 rounded-[1.5rem] border border-lp-line bg-lp-tint2 p-5">
                      <LayerTag icon={Fingerprint} tone="mid">
                        Secure authentication
                      </LayerTag>
                      {/* L4 — isolation */}
                      <div className="mt-3 rounded-[1.15rem] border border-lp-lineStrong bg-lp-tint2 p-5">
                        <LayerTag icon={Database} tone="strong">
                          Row-level isolation
                        </LayerTag>
                        {/* Center — your data */}
                        <div className="mt-3 flex flex-col items-center gap-2 rounded-2xl bg-lp-brand px-4 py-7 text-center text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)]">
                          <ShieldCheck className="h-7 w-7" />
                          <span className="font-display text-lg font-semibold">Your data</span>
                          <span className="text-xs font-medium text-white">
                            Clients · Projects · Invoices
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ───────── Practices, grouped into themes ───────── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-lp-brand">
              <ShieldCheck className="h-3.5 w-3.5" /> Our practices
            </span>
            <Title as="h2" size="md" className="mt-5">
              Every safeguard, in plain English
            </Title>
            <p className="mt-4 text-lg text-lp-copy">
              Grouped by what they protect — so you can see exactly what stands between your data and
              everyone else.
            </p>
          </Reveal>

          <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
            <ThemeBlock theme={THEMES[0]} />
            <ThemeBlock theme={THEMES[1]} flip />

            {/* Payments — an alternating split highlight with a faux product window. */}
            <div className="grid items-center gap-8 lg:grid-cols-5 lg:gap-14">
              <Reveal className="lg:col-span-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lp-brandLit text-white">
                    <CreditCard className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-lp-muted">03</span>
                </div>
                <span className="mt-5 block text-[13px] font-semibold text-lp-brand">
                  Payments
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-lp-heading sm:text-[1.7rem]">
                  Card details never touch our servers
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-lp-copy">
                  Payments are processed by Razorpay in India and PayPal elsewhere. We never see or
                  store your full card details — sensitive information stays with the processor.
                </p>
                <ul className="mt-6 space-y-3">
                  {['PCI-DSS compliant processing', 'Full card numbers never stored by us', 'Handled entirely by Razorpay or PayPal'].map(
                    (p) => (
                      <li key={p} className="flex items-center gap-3 text-[15px] text-lp-ink">
                        <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-lp-tint text-lp-brand">
                          <Check className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    )
                  )}
                </ul>
              </Reveal>

              <Reveal delay={120} className="lg:col-span-3">
                <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
                  <div className="flex items-center gap-1.5 border-b border-lp-line px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-lp-brandLit" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lp-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lp-line" />
                    <span className="ml-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-lp-muted">
                      <Lock className="h-3 w-3 text-lp-brand" /> secure checkout
                    </span>
                  </div>
                  <div className="px-5 pb-6 pt-5 sm:px-6">
                    <div className="rounded-xl border border-lp-line bg-lp-tint p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wide text-lp-copy">
                          Card details
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-lp-tint px-2.5 py-1 text-[11px] font-semibold text-lp-brand">
                          <ShieldCheck className="h-3 w-3" /> PCI-DSS
                        </span>
                      </div>
                      <div className="mt-3.5 flex items-center gap-2 font-display text-lg font-semibold tracking-[0.2em] text-lp-muted">
                        <span>••••</span>
                        <span>••••</span>
                        <span>••••</span>
                        <span className="text-lp-ink">4242</span>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-dashed border-lp-line pt-3 text-[11px] text-lp-muted">
                        <span>Processed by Razorpay / PayPal</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-lp-copy">
                          <EyeOff className="h-3 w-3" /> Never stored by Clienter
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <ThemeBlock theme={THEMES[2]} />
          </div>
        </div>
      </Band>

      {/* ───────── Security FAQ ───────── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Title as="h2" size="md">
              Security questions, answered
            </Title>
            <p className="mt-4 text-lg text-lp-copy">
              The things people ask most about how we handle their data.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <Faq items={SECURITY_FAQS} variant="cards" />
          </Reveal>
        </div>
      </Band>

      {/* ───────── Responsible disclosure ───────── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Card className="p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lp-brandLit text-white">
                    <Bug className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-semibold tracking-tight text-lp-heading">
                    Responsible disclosure
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-lp-copy">
                    Found a security issue, or have a question about how we handle data? We take it
                    seriously.
                  </p>
                </div>

                <div className="lg:col-span-2 lg:border-l lg:border-lp-line lg:pl-12">
                  <p className="text-[15px] leading-relaxed text-lp-copy">
                    Please report it privately before disclosing publicly, and give us a reasonable
                    chance to fix it. For data and privacy concerns you can also reach our Grievance
                    Officer.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a
                      href={`mailto:${CONTACT.support}`}
                      className="group flex items-center gap-3 rounded-lp-tile border border-lp-line bg-white px-4 py-3.5 transition-colors hover:bg-lp-tint"
                    >
                      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-lp-muted">
                          Security reports
                        </span>
                        <span className="block truncate font-medium text-lp-heading group-hover:text-lp-brand">
                          {CONTACT.support}
                        </span>
                      </span>
                    </a>
                    <a
                      href={`mailto:${LEGAL.grievanceOfficer.email}`}
                      className="group flex items-center gap-3 rounded-lp-tile border border-lp-line bg-white px-4 py-3.5 transition-colors hover:bg-lp-tint"
                    >
                      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-lp-muted">
                          {LEGAL.grievanceOfficer.title}
                        </span>
                        <span className="block truncate font-medium text-lp-heading group-hover:text-lp-brand">
                          {LEGAL.grievanceOfficer.email}
                        </span>
                      </span>
                    </a>
                  </div>
                  <p className="mt-6 text-sm text-lp-muted">
                    Read our{' '}
                    <Link href="/privacy" className="font-medium text-lp-brand hover:text-lp-brandDeep">
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/cookies" className="font-medium text-lp-brand hover:text-lp-brandDeep">
                      Cookie Policy
                    </Link>
                    , or see how it all fits together in{' '}
                    <Link
                      href="/how-it-works"
                      className="inline-flex items-center gap-1 font-medium text-lp-brand hover:text-lp-brandDeep"
                    >
                      how Clienter works <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </Band>

      <CtaSection />
    </PageShell>
  )
}

/** Small labelled pill that sits at the top of each concentric defense layer. */
function LayerTag({
  icon: Icon,
  tone,
  children,
}: {
  icon: LucideIcon
  tone: 'stone' | 'soft' | 'mid' | 'strong'
  children: React.ReactNode
}) {
  const tones: Record<typeof tone, string> = {
    stone: 'bg-white text-lp-muted ring-[rgba(194,65,12,0.14)]',
    soft: 'bg-white text-lp-brandLit ring-[rgba(194,65,12,0.14)]',
    mid: 'bg-white text-lp-brand ring-[rgba(194,65,12,0.14)]',
    strong: 'bg-white text-lp-brand ring-[rgba(194,65,12,0.32)]',
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${tones[tone]}`}
    >
      <Icon className="h-3 w-3" />
      {children}
    </span>
  )
}
