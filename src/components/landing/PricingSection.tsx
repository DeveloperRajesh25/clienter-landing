import Link from 'next/link'
import { ArrowRight, Check, Crown, Tag } from 'lucide-react'
import { signupUrl } from '@/lib/cta'
import { PLAN_PRICE_BY_NAME } from '@/lib/pricing'
import {
  BillingRegionProvider,
  RegionToggle,
  PriceAmount,
  PriceNote,
} from '@/components/marketing/BillingRegion'
import { Reveal } from './Reveal'
import { Band, Eyebrow, Title, Accent, Lede } from './lp'

/**
 * Pricing — three cards, with the recommended plan rendered as a block of
 * the brand colour.
 *
 * This replaced a single hairline-divided "rate card" plate. The plate was a
 * nice object but it made the three plans read as one table to compare field
 * by field, which is the slowest possible way to choose. Three separate cards
 * with one of them coloured in answers the only question most visitors have —
 * *which one should I pick* — before they read a single feature.
 *
 * Plan limits mirror the /pricing page so the two never drift. PRICES come from
 * lib/pricing.ts and are shown in BOTH billing currencies — USD (PayPal, rest of
 * world) leading, with the real rupee price (Razorpay, India) beneath. They are
 * two separate price lists, not a conversion.
 */
type Plan = {
  /** Must match a name in PLAN_PRICES — that is where the price comes from. */
  name: 'Free' | 'Pro' | 'Ultra'
  tagline: string
  /** Heading above the list: "Includes" or "Everything in X, plus" — so the
   *  stacking between tiers is explicit rather than implied by repetition. */
  featuresHeading: string
  features: string[]
  cta: string
  popular: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    tagline: 'For getting started',
    featuresHeading: 'Includes',
    features: [
      '3 clients, 5 projects, 20 active leads',
      '1 teammate',
      'Client portal for 1 client',
      'Google Calendar & Meet sync',
      '3 AI quotes & contracts / month',
    ],
    cta: 'Start free',
    popular: false,
  },
  {
    name: 'Pro',
    tagline: 'For a busy freelancer or a small team',
    featuresHeading: 'Everything in Free, plus',
    features: [
      '20 clients, 40 projects, 200 active leads',
      'Up to 5 team members',
      'Client portal for every client, unbranded',
      'Auto-invoicing & automatic lead reminders',
      '25 AI quotes & contracts / month',
    ],
    cta: 'Start Pro',
    popular: true,
  },
  {
    name: 'Ultra',
    tagline: 'For an agency with a team and its own brand',
    featuresHeading: 'Everything in Pro, plus',
    features: [
      'Unlimited clients, projects, leads & team',
      'Team payroll & payslips',
      'White label: your brand across the app',
      'Client portal on your own domain',
      'Lead integrations: Meta, Google Ads & webhooks',
      '100 AI quotes / month & priority support',
    ],
    cta: 'Start Ultra',
    popular: false,
  },
]

// The floor every plan shares — stated once, along the base of the section,
// instead of repeating identical bullets in all three columns. These are the
// tools you get on Free too; the cards above only differ in limits and the
// handful of paid extras.
const INCLUDED = [
  'Clients, projects & tasks',
  'Invoices in ~30 currencies',
  'Leads & e-signed contracts',
  'Client portal',
  'Meetings & Calendar',
  'Android app',
]

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const price = PLAN_PRICE_BY_NAME[plan.name]
  const hot = plan.popular

  return (
    <Reveal delay={index * 110} className={hot ? 'lg:-my-5' : ''}>
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-lp-card px-7 py-9 sm:px-8 sm:py-10 ${
          hot
            ? 'bg-lp-brand text-white shadow-lp-raise'
            : 'border border-[rgba(194,65,12,0.12)] bg-white text-lp-ink shadow-lp-card'
        }`}
      >
        {hot && <span aria-hidden className="lp-dots-on-brand" />}

        <div className="relative z-[2] flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-display text-xl font-semibold tracking-[-0.02em] ${
                hot ? 'text-white' : 'text-lp-heading'
              }`}
            >
              {plan.name}
            </h3>
            {hot && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-inset ring-white/25">
                <Crown className="h-3 w-3" />
                Most popular
              </span>
            )}
          </div>

          {/* Fixed height so the three prices sit on one baseline across the
              row — peers should read as peers. */}
          <div className="mt-7 flex min-h-[5rem] flex-col justify-end">
            <div className="flex items-baseline gap-2">
              <span
                className={`font-display text-[3rem] font-semibold leading-none tracking-[-0.04em] tabular-nums ${
                  hot ? 'text-white' : 'text-lp-heading'
                }`}
              >
                <PriceAmount price={price} />
              </span>
              <span className={`text-sm font-medium ${hot ? 'text-white' : 'text-lp-muted'}`}>
                /month
              </span>
            </div>

            {/* The second billing region, stated rather than converted: this is
                the real Razorpay price, not an exchange-rate calculation. */}
            <div className="mt-3.5 flex h-4 items-center text-[12px] leading-none">
              <PriceNote
                price={price}
                freeText="Free forever"
                className={`font-medium ${hot ? 'text-white' : 'text-lp-copy'}`}
              />
            </div>
          </div>

          <p className={`mt-5 text-sm ${hot ? 'text-white' : 'text-lp-copy'}`}>{plan.tagline}</p>

          <a
            href={signupUrl('home', `home-pricing-${plan.name.toLowerCase()}`)}
            className={`press group/cta mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
              hot
                ? 'bg-white text-lp-heading shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-lp-brand'
                : 'focus-ember bg-lp-heading text-white hover:bg-lp-ink'
            }`}
          >
            {plan.cta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
          </a>

          <div
            aria-hidden
            className={`mt-8 h-px ${hot ? 'bg-white/20' : 'bg-lp-tile'}`}
          />

          <p
            className={`mt-7 text-[13px] font-semibold ${hot ? 'text-white' : 'text-lp-muted'}`}
          >
            {plan.featuresHeading}
          </p>

          <ul className="mt-4 flex-1 space-y-3.5">
            {plan.features.map((feat) => (
              <li
                key={feat}
                className={`flex items-start gap-3 text-[15px] leading-snug ${
                  hot ? 'text-white' : 'text-lp-copy'
                }`}
              >
                <Check
                  className={`mt-[3px] h-3.5 w-3.5 flex-none ${hot ? 'text-white' : 'text-lp-brandLit'}`}
                  strokeWidth={3}
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}

export function PricingSection() {
  return (
    <Band tone="page" id="pricing" className="py-16 sm:py-24">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <Eyebrow icon={Tag}>Pricing</Eyebrow>
        </Reveal>
        <Reveal variant="mask" delay={90}>
          <Title size="lg" className="mt-6 max-w-[16ch]">
            Simple, <Accent>honest</Accent> pricing
          </Title>
        </Reveal>
        <Reveal delay={170}>
          <Lede className="mt-5 text-center">
            Start free. Upgrade only when you’re ready. No hidden fees, ever.
          </Lede>
        </Reveal>
      </div>

      <BillingRegionProvider>
        <div className="mt-9 flex justify-center">
          <RegionToggle />
        </div>

        {/* The recommended card is pulled taller than its neighbours rather
            than wider, so the three stay on one grid. */}
        <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </BillingRegionProvider>

      {/* The shared floor, said once along the base. */}
      <Reveal className="mt-12 lg:mt-16">
        <div className="flex flex-col items-center gap-3 border-y border-lp-line py-5 lg:flex-row lg:justify-between lg:gap-8">
          <span className="whitespace-nowrap text-[13px] font-semibold text-lp-heading">Every plan includes</span>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:flex-nowrap lg:gap-x-5">
            {INCLUDED.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] text-lp-copy">
                <Check aria-hidden className="h-3.5 w-3.5 flex-none text-lp-brandLit" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-9 flex flex-col items-center gap-4 text-center">
        <p className="text-[13px] text-lp-muted">
          Billed monthly, in USD worldwide, or INR in India.
        </p>
        <Link
          href="/pricing"
          className="focus-ember group inline-flex items-center gap-2 rounded-full text-sm font-semibold text-lp-brand transition-colors hover:text-lp-brandDeep"
        >
          Compare plans in detail
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </Band>
  )
}
