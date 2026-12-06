import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, X, CreditCard, CalendarX, Download, FileText, type LucideIcon } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { Band, Title } from '@/components/landing/lp'
import { Faq } from '@/components/landing/Faq'
import { Reveal } from '@/components/landing/Reveal'
import { CountUp } from '@/components/landing/CountUp'
import { JsonLd } from '@/components/marketing/JsonLd'
import { DataSecurity } from '@/components/marketing/DataSecurity'
import { pageMetadata } from '@/lib/site'
import { signupUrl } from '@/lib/cta'
import { PLAN_PRICE_BY_NAME } from '@/lib/pricing'
import {
  BillingRegionProvider,
  RegionToggle,
  PriceAmount,
  PriceNote,
} from '@/components/marketing/BillingRegion'
import { breadcrumbSchema, pricingProductSchema, faqSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'Pricing — Free Forever, Pro from $19/mo',
  description:
    'Clienter pricing: a free forever plan, Pro from $19/month and Ultra from $39/month (₹399 and ₹799 in India). Every plan includes the whole product.',
  path: '/pricing',
  keywords: [
    'Clienter pricing',
    'client management software pricing',
    'agency management software cost',
    'client portal software price',
  ],
})

type Plan = {
  /** Must match a name in PLAN_PRICES — that is the only place prices live. */
  name: 'Free' | 'Pro' | 'Ultra'
  tagline: string
  /** Who the plan is for, in one plain line. */
  bestFor: string
  /** The numbers — what you can add. Rendered as a grid, not buried in bullets. */
  limits: { value: string; label: string }[]
  /** Heading above the feature list: "Includes" or "Everything in X, plus". */
  featuresHeading: string
  features: string[]
  cta: string
  popular: boolean
}

/**
 * Plan data — limits and gating mirror src/lib/plans.ts in the app
 * (PLAN_LIMITS + PLAN_FEATURES, 2026-09 restructure). The honest shape of the
 * product: EVERY plan has the whole toolset; paid plans lift the numbers and
 * add automation, payroll and white label. Anything not listed as a paid
 * feature is on Free too — see EVERY_PLAN below.
 *
 * PRICES ARE NOT HERE. They come from lib/pricing.ts, which carries both
 * billing currencies (USD via PayPal, INR via Razorpay). The page used to hold
 * rupee prices plus a struck-through "was ₹499 / was ₹1,999" reference price;
 * both are gone — the reference prices were unsubstantiated, and rupees alone
 * gave an international visitor no price they could act on.
 */
const PLANS: Plan[] = [
  {
    name: 'Free',
    tagline: 'For getting started',
    bestFor: 'Best for your first few clients — the whole app, smaller numbers.',
    limits: [
      { value: '3', label: 'clients' },
      { value: '5', label: 'projects' },
      { value: '1', label: 'teammate' },
      { value: '20', label: 'active leads' },
      { value: '100 MB', label: 'file storage' },
      { value: '3', label: 'AI quotes / mo' },
    ],
    featuresHeading: 'Includes',
    features: [
      'Client portal for 1 client — your name and logo',
      'Google Calendar & Meet sync',
      'Invoices, payments & quotations in ~30 currencies',
      'Leads pipeline, documents & e-signatures',
      'Meetings, reminders & task boards',
      'Community support',
    ],
    cta: 'Start free',
    popular: false,
  },
  {
    name: 'Pro',
    tagline: 'For a busy freelancer or a small team',
    bestFor: 'Best when client work is your income and admin starts eating the week.',
    limits: [
      { value: '20', label: 'clients' },
      { value: '40', label: 'projects' },
      { value: '5', label: 'team members' },
      { value: '200', label: 'active leads' },
      { value: '1 GB', label: 'file storage' },
      { value: '25', label: 'AI quotes / mo' },
    ],
    featuresHeading: 'Everything in Free, plus',
    features: [
      'Client portal for every client',
      'No “Powered by Clienter” mark on your portal',
      'Auto-invoicing for monthly retainers',
      'Automatic lead follow-up reminders',
      '25 AI-written quotes & contracts a month',
      'Email support',
    ],
    cta: 'Start Pro →',
    popular: true,
  },
  {
    name: 'Ultra',
    tagline: 'For an agency with a team and its own brand',
    bestFor: 'Best for a studio running many accounts, a real team, and its own brand.',
    limits: [
      { value: 'Unlimited', label: 'clients' },
      { value: 'Unlimited', label: 'projects' },
      { value: 'Unlimited', label: 'team members' },
      { value: 'Unlimited', label: 'active leads' },
      { value: '10 GB', label: 'file storage' },
      { value: '100', label: 'AI quotes / mo' },
    ],
    featuresHeading: 'Everything in Pro, plus',
    features: [
      'Team payroll — monthly salaries & payslips',
      'White label — your brand colour and logo across the app',
      'Client portal on your own domain — we set it up for you',
      'Lead integrations: Meta, Google Ads, IndiaMART & webhooks (region-dependent)',
      '100 AI-written quotes & contracts a month',
      'Priority support',
    ],
    cta: 'Start Ultra →',
    popular: false,
  },
]

/**
 * The floor under all three plans. Stated once, loudly, because the single most
 * useful thing a visitor can learn here is that Free is not a crippled trial —
 * the only paid-only features are the six listed on the Pro and Ultra cards.
 */
const EVERY_PLAN: string[] = [
  'Clients, projects & task boards',
  'Leads pipeline with CSV import & export',
  'Invoices, quotations & PDF export — GST-ready for India',
  'Payments, part-payments & receipts',
  'Expenses, payouts & profit analytics',
  'Documents & e-signatures',
  'Client portal branded with your name & logo',
  'Client messaging & file sharing',
  'Meetings, reminders & Google Calendar sync',
  'Verified client reviews & public review page',
  'Multi-currency invoicing',
  'Android app, and export your data anytime',
]

// Honest reassurances — each is a true product fact, not a fabricated number.
const GUARANTEES: { icon: LucideIcon; label: string }[] = [
  { icon: CreditCard, label: 'No credit card to start' },
  { icon: CalendarX, label: 'Cancel anytime' },
  { icon: Download, label: 'Export your data anytime' },
  { icon: FileText, label: 'Invoices in ~30 currencies' },
]

// Product-fact stats — no usage/traction claims, only truths about the app.
const STATS: { to: number; prefix?: string; suffix?: string; label: string }[] = [
  { to: 0, prefix: '₹', suffix: '', label: 'To start — free forever' },
  { to: 6, prefix: '', suffix: '-in-1', label: 'Tools in one workspace' },
  { to: 5, prefix: '~', suffix: ' min', label: 'To your first invoice' },
]

type CompareRow = {
  label: string
  /** Small clarifier under the label, for anything a number alone can mislead on. */
  hint?: string
  free: string | boolean
  pro: string | boolean
  ultra: string | boolean
}

/**
 * Comparison matrix, grouped so a visitor can find the one line they care
 * about. Gating mirrors PLAN_FEATURES in the app: only auto-invoicing, lead
 * reminders and the unbranded portal (Pro+), plus payroll, white label and
 * lead integrations (Ultra), are paid-only. Everything else is on every plan.
 */
const COMPARE_GROUPS: { group: string; rows: CompareRow[] }[] = [
  {
    group: 'How much you can add',
    rows: [
      { label: 'Clients', free: '3', pro: '20', ultra: 'Unlimited' },
      { label: 'Projects', free: '5', pro: '40', ultra: 'Unlimited' },
      {
        label: 'Active leads',
        hint: 'Only open leads count — won or lost frees the slot',
        free: '20',
        pro: '200',
        ultra: 'Unlimited',
      },
      { label: 'Team members', hint: 'In addition to you', free: '1', pro: '5', ultra: 'Unlimited' },
      {
        label: 'Clients with portal access',
        free: '1 client',
        pro: 'Every client',
        ultra: 'Every client',
      },
      { label: 'AI quotes & contracts', hint: 'Per month', free: '3', pro: '25', ultra: '100' },
      { label: 'File storage', free: '100 MB', pro: '1 GB', ultra: '10 GB' },
    ],
  },
  {
    group: 'Clients & projects',
    rows: [
      { label: 'Clients, projects & task boards', free: true, pro: true, ultra: true },
      { label: 'Documents, quotations & e-signatures', free: true, pro: true, ultra: true },
      { label: 'Client portal with your name & logo', free: true, pro: true, ultra: true },
      { label: 'Client messaging & file sharing', free: true, pro: true, ultra: true },
      { label: 'Verified client reviews & public page', free: true, pro: true, ultra: true },
      {
        label: 'Portal without the “Powered by Clienter” mark',
        free: false,
        pro: true,
        ultra: true,
      },
    ],
  },
  {
    group: 'Getting paid',
    rows: [
      { label: 'GST-ready invoices & PDF export', free: true, pro: true, ultra: true },
      { label: 'Payments, part-payments & receipts', free: true, pro: true, ultra: true },
      { label: 'Expenses, payouts & profit analytics', free: true, pro: true, ultra: true },
      { label: 'Multi-currency invoicing', free: true, pro: true, ultra: true },
      {
        label: 'Auto-invoicing for retainers',
        hint: 'Raises and emails the invoice on its billing day',
        free: false,
        pro: true,
        ultra: true,
      },
      { label: 'Team payroll & payslips', free: false, pro: false, ultra: true },
    ],
  },
  {
    group: 'Leads & scheduling',
    rows: [
      { label: 'Lead pipeline, import & export', free: true, pro: true, ultra: true },
      { label: 'Meetings & meeting reminders', free: true, pro: true, ultra: true },
      { label: 'Google Calendar & Meet sync', free: true, pro: true, ultra: true },
      {
        label: 'Automatic lead follow-up reminders',
        hint: 'Free stores the date; paid plans notify you',
        free: false,
        pro: true,
        ultra: true,
      },
      {
        label: 'Lead integrations',
        hint: 'Meta, Google Ads, IndiaMART & webhooks',
        free: false,
        pro: false,
        ultra: true,
      },
    ],
  },
  {
    group: 'Team & brand',
    rows: [
      { label: 'Teammate logins & permissions', free: true, pro: true, ultra: true },
      {
        label: 'White label',
        hint: 'Your brand colour & logo across the whole app',
        free: false,
        pro: false,
        ultra: true,
      },
      {
        label: 'Your own domain',
        hint: 'Client portal, documents and forms on portal.youragency.com — set up by us, no extra cost',
        free: false,
        pro: false,
        ultra: true,
      },
    ],
  },
  {
    group: 'Support & your data',
    rows: [
      { label: 'Support', free: 'Community', pro: 'Email', ultra: 'Priority' },
      { label: 'Android app', free: true, pro: true, ultra: true },
      { label: 'Export your data anytime', free: true, pro: true, ultra: true },
    ],
  },
]

const PRICING_FAQS = [
  {
    q: 'Is the Free plan really free?',
    a: 'Yes — free forever, no credit card. It is the whole product, not a trial: up to 3 clients, 5 projects, 1 teammate and 20 active leads, plus the client portal for one client, Google Calendar sync, GST invoicing, documents and e-signatures, meetings, task boards and 3 AI-written quotes a month.',
  },
  {
    q: 'What counts as an “active lead”?',
    a: 'Only leads still open in your pipeline. The moment a lead is won, lost, or converted into a client it stops counting and frees its slot — so the cap is about how much you are working at once, not how many enquiries you have ever had.',
  },
  {
    q: 'What happens when I reach a limit?',
    a: 'Everything you already have keeps working — nothing is deleted, hidden or locked. Clienter simply asks you to upgrade before you add the next client, project or lead.',
  },
  {
    q: 'What if I downgrade and I am over the new limit?',
    a: 'You keep every client, project and lead you already have, and you can carry on editing and invoicing them. You just cannot add new ones until you are back under the limit, or upgrade again.',
  },
  {
    q: 'What is an AI quote?',
    a: 'Clienter can write a quote or contract for you from a short brief, in your own pricing style. One generation is counted each time it writes or rewrites a document — chatting with it costs nothing. The allowance resets every month: 3 on Free, 25 on Pro, 100 on Ultra.',
  },
  {
    q: 'Is the client portal branded with my name?',
    a: 'On every plan the portal carries your agency name and logo. On Free it covers one client and shows a small “Powered by Clienter” link in the footer; Pro and Ultra remove that mark and open the portal to every client; Ultra also repaints the app and portal in your own brand colour.',
  },
  {
    q: 'Which currency am I billed in?',
    a: 'Two billing regions, and you are in one of them. In India you are billed in Indian Rupees through Razorpay, which supports UPI, cards, net banking and wallets: ₹399 a month for Pro and ₹799 for Ultra. Everywhere else you are billed in US Dollars through PayPal: $19 a month for Pro and $39 for Ultra. These are two separate price lists, not one converted into the other, so the figure you see is the figure you pay.',
  },
  {
    q: 'How is my billing region decided, and can I change it?',
    a: 'It is set the first time you check out — whichever of the two checkouts you complete, Razorpay in INR or PayPal in USD, becomes your billing region for future renewals. Nothing about your account is locked to a country otherwise: your clients, invoices and currencies are independent of how you pay us. If you need to move between regions, email support@clienter.co.in and we will sort it out before your next renewal.',
  },
  {
    q: 'Which currencies can I invoice my own clients in?',
    a: 'About 30, and you can set a different one per client, independently of the currency you pay Clienter in. Every invoice line item can carry its own custom tax rate, and invoices for India are GST-compliant. There are no country-specific VAT or sales-tax invoice formats beyond that — if your country requires a particular layout, check it against a sample invoice before you rely on it.',
  },
  {
    q: 'Does Clienter collect payments from my clients?',
    a: 'No, and this is worth being clear about. Your clients pay you directly, by bank transfer, UPI, card or however you already work. Clienter issues the invoice, sends the reminders, lets you record the payment and review proof of payment, and keeps the running total of what each client owes. The money never passes through us, so there is no payment fee and no settlement delay.',
  },
  {
    q: 'Can I change or cancel my plan anytime?',
    a: 'Yes — upgrade, downgrade or cancel from your billing settings whenever you like. Cancelling stops future charges and you keep access until the end of the period you have already paid for.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'Plans are billed monthly rather than annually, so the most you are ever exposed to is one month. Cancelling stops all future charges, and we do not refund a charge that has already been taken. The Free plan exists so you can try the whole product before you pay anything. Full terms are in the Refund & Cancellation Policy.',
  },
]

/** One plan's inner content — shared by the popular (ring) and standard lp panel shells. */
function PlanCard({ plan }: { plan: Plan }) {
  const price = PLAN_PRICE_BY_NAME[plan.name]
  return (
    <div className="flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-lp-heading">{plan.name}</h2>
        {plan.popular && (
          <span className="rounded-full bg-lp-brandLit px-3 py-1 text-[11px] font-semibold text-white shadow-lp-pill">
            Most popular
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-lp-muted">{plan.tagline}</p>
      {/* USD leads because most of the audience is outside India, and the real
          INR price sits directly beneath it. Both are in the HTML, so both are
          indexable and neither needs JavaScript to appear. */}
      <div className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-5xl font-semibold tracking-[-0.03em] text-lp-heading">
          <PriceAmount price={price} />
        </span>
        <span className="text-lp-muted">/month</span>
      </div>
      <p className="mt-2 text-[13px] font-medium text-lp-copy">
        <PriceNote price={price} freeText="Free forever — no credit card" />
      </p>

      <p className="mt-4 text-[13px] leading-relaxed text-lp-copy">{plan.bestFor}</p>

      {/* The numbers first, as a grid — what you can actually add, at a glance. */}
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-lp-line py-5">
        {plan.limits.map((limit) => (
          <div key={limit.label}>
            <p className="font-display text-[15px] font-semibold leading-tight tabular-nums text-lp-heading">
              {limit.value}
            </p>
            <p className="text-xs text-lp-muted">{limit.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[13px] font-semibold text-lp-brand">
        {plan.featuresHeading}
      </p>
      <ul className="mt-3.5 flex-1 space-y-3">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3 text-[15px]">
            <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-lp-tint text-lp-brand">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="text-lp-copy">{feat}</span>
          </li>
        ))}
      </ul>
      <Link
        href={signupUrl('pricing', `pricing-${plan.name.toLowerCase()}`)}
        className={`press mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
          plan.popular
            ? 'bg-lp-brand text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] hover:bg-lp-brandDeep'
            : 'bg-lp-heading text-white hover:bg-lp-ink'
        }`}
      >
        {plan.cta}
      </Link>
    </div>
  )
}

function Cell({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-lp-tint text-lp-brand">
        <Check className="h-3.5 w-3.5" />
      </span>
    )
  if (value === false) return <X className="mx-auto h-4 w-4 text-lp-muted/50" />
  return <span className="text-sm font-medium text-lp-ink">{value}</span>
}

export default function PricingPage() {
  return (
    <PageShell>
      <JsonLd
        // softwareApplicationSchema() is NOT repeated here: the root layout
        // already emits it on every page, and two copies of the same node made
        // Rich Results Test report the product twice.
        data={[
          pricingProductSchema(),
          faqSchema(PRICING_FAQS),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Pricing"
        title="Simple, honest"
        highlight="pricing"
        subtitle="Every plan includes the whole product — leads, clients, quotes, e-signed contracts, projects, invoicing and the client portal. Paid plans lift the limits and add automation. Billed in USD worldwide or INR in India, monthly, with no card to start."
      />

      {/* Plan cards */}
      <BillingRegionProvider>
      <Band tone="page" className="mt-14 sm:mt-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex justify-center">
          <RegionToggle />
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100} className="h-full">
              {plan.popular ? (
                <div className="relative h-full overflow-hidden rounded-lp-card border-2 border-lp-brand bg-white shadow-lp-raise lg:-translate-y-3">
                  <PlanCard plan={plan} />
                </div>
              ) : (
                <div className="relative h-full overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
                  <PlanCard plan={plan} />
                </div>
              )}
            </Reveal>
          ))}
        </div>
        {/* The "🚀 Launch pricing is limited time. Lock in your rate today."
            line that used to sit here is gone along with the struck reference
            prices: a permanently-displayed limited-time offer is a false
            urgency claim, and nothing substantiates a former ₹499/₹1,999. */}
        <p className="mt-8 text-center text-sm text-lp-copy">
          Billed monthly, cancel anytime. <strong className="font-semibold text-lp-ink">Outside
          India</strong> you pay in USD through PayPal; <strong className="font-semibold text-lp-ink">in
          India</strong> you pay in INR through Razorpay (UPI, cards, net banking, wallets). Your
          billing region is set the first time you check out.
        </p>
        <p className="mt-2 text-center text-sm text-lp-muted">
          Start on the Free plan — upgrade whenever you outgrow it, no card required.
        </p>
        <p className="mt-2 text-center text-xs text-lp-muted">
          By signing up you agree to our{' '}
          <Link href="/terms" className="font-semibold text-lp-copy hover:text-lp-brand">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="font-semibold text-lp-copy hover:text-lp-brand">
            Privacy Notice
          </Link>
          .
        </p>

        {/* Honest reassurance chips */}
        <Reveal className="mt-10">
          <ul className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {GUARANTEES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-white px-4 py-2 text-sm font-medium text-lp-copy shadow-lp-pill"
              >
                <Icon className="h-4 w-4 text-lp-brandLit" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      </Band>
      </BillingRegionProvider>

      {/* What every plan includes — the point most pricing pages bury. */}
      <Band tone="page" id="included" className="mt-16 sm:mt-20">
        <Reveal className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
            <div className="border-b border-lp-line bg-lp-tint px-6 py-5 text-center sm:px-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-lp-heading sm:text-2xl">
                Every plan includes the whole product
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-lp-copy">
                Free is not a stripped-down trial. You get the same tools on every plan — paid plans
                raise the limits and add automation, payroll and white label.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
              {EVERY_PLAN.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-snug text-lp-copy"
                >
                  <Check className="mt-[3px] h-3.5 w-3.5 flex-none text-lp-brandLit" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Band>

      {/* Product-fact stat band */}
      <Band tone="tint" className="py-16 sm:py-24">
        <Reveal className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="border-lp-line px-6 py-8 text-center [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-t-0"
              >
                <div className="font-display text-4xl font-semibold tracking-[-0.02em] text-lp-brand sm:text-5xl">
                  <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-lp-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </Band>

      {/* Comparison table */}
      <Band tone="page" id="compare" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Title size="lg">
            Compare every plan
          </Title>
          <p className="mx-auto mt-4 max-w-xl text-lg text-lp-copy">
            Line by line, so there are no surprises after you sign up.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <thead>
                  <tr className="text-sm">
                    <th className="sticky top-16 z-10 bg-white/95 px-4 py-5 font-semibold text-lp-heading backdrop-blur sm:px-8">
                      Feature
                    </th>
                    <th className="sticky top-16 z-10 bg-white/95 px-4 py-5 text-center font-semibold text-lp-ink backdrop-blur">
                      Free
                    </th>
                    <th className="sticky top-16 z-10 bg-lp-tint px-4 py-5 text-center backdrop-blur">
                      <span className="font-display text-base font-semibold text-lp-brand">Pro</span>
                      <span className="mt-1 block text-[11px] font-semibold text-lp-brand">
                        Most popular
                      </span>
                    </th>
                    <th className="sticky top-16 z-10 bg-white/95 px-4 py-5 text-center font-semibold text-lp-ink backdrop-blur">
                      Ultra
                    </th>
                  </tr>
                </thead>
                {COMPARE_GROUPS.map(({ group, rows }) => (
                  <tbody
                    key={group}
                    className="divide-y divide-lp-line border-t border-lp-line"
                  >
                    <tr>
                      <th
                        colSpan={4}
                        className="bg-lp-tint px-4 py-3 text-left text-[13px] font-semibold text-lp-brand sm:px-8"
                      >
                        {group}
                      </th>
                    </tr>
                    {rows.map((row) => (
                      <tr key={row.label} className="text-sm transition-colors hover:bg-lp-tint/50">
                        <td className="px-4 py-4 sm:px-8">
                          <span className="font-medium text-lp-ink">{row.label}</span>
                          {row.hint && (
                            <span className="mt-0.5 block text-xs text-lp-muted">{row.hint}</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Cell value={row.free} />
                        </td>
                        <td className="bg-lp-tint/50 px-4 py-4 text-center">
                          <Cell value={row.pro} />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Cell value={row.ultra} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </Reveal>
      </div>
      </Band>

      {/* Data privacy / security */}
      <DataSecurity className="pb-16 sm:pb-24" />

      {/* Pricing FAQ */}
      <Band tone="page" className="mx-auto max-w-3xl pb-16 sm:pb-24">
        <Title size="lg" className="text-center">
          Pricing questions
        </Title>
        <div className="mt-10">
          <Faq items={PRICING_FAQS} variant="cards" />
        </div>
      </Band>

      <section className="px-4 pb-20 text-center sm:px-6 sm:pb-28">
        <Reveal>
          <Link
            href={signupUrl('pricing', 'pricing-footer')}
            className="press inline-flex items-center justify-center rounded-full bg-lp-brand px-8 py-4 text-base font-semibold text-white shadow-[0_14px_34px_-16px_rgba(194,65,12,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-lp-brandDeep"
          >
            Start free
          </Link>
        </Reveal>
      </section>
    </PageShell>
  )
}
