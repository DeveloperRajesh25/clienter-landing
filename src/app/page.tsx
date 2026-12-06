import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import type { Metadata } from 'next'
import {
  FileText,
  Check,
  ArrowRight,
  Play,
  Sparkles,
  ShieldCheck,
  Lock,
  Download,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  Sheet,
  MessageCircle,
  StickyNote,
  Mail,
  CalendarDays,
  Wallet,
  Clock,
  HelpCircle,
  Quote,
  type LucideIcon,
} from 'lucide-react'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { SiteHeader } from '@/components/marketing/SiteHeader'
import { SiteFooter } from '@/components/marketing/SiteFooter'
import { DashboardShowcase } from '@/components/landing/DashboardShowcase'
import { Reveal } from '@/components/landing/Reveal'
import { Marquee } from '@/components/landing/Marquee'
import { Faq } from '@/components/landing/Faq'
import { PricingSection } from '@/components/landing/PricingSection'
import { Band, ExpandBand, Eyebrow, Title, Accent, Lede, Card, HeroStage, StackConverge } from '@/components/landing/lp'
import { JsonLd } from '@/components/marketing/JsonLd'
import { DataSecurity } from '@/components/marketing/DataSecurity'
import { VerifiedReviews } from '@/components/marketing/VerifiedReviews'
import { pageMetadata, APP_URL, FOUNDER, SOCIALS } from '@/lib/site'
import { faqSchema } from '@/lib/structured-data'
import { HOME_FAQS } from '@/lib/faq-data'

/* ══════════════════════════════════════════════════════════════════════════
   THE HOMEPAGE

   One design language, three rules:

   1. Structure is BLOCKS, not dividers. Every section is a single rounded
      block inset from the viewport edge (`<Band>`), so the canvas showing
      through on all four sides is the only separator the page needs. The
      wave-SVG section edges this page used to carry are gone — they existed
      only to hide the seam where two full-bleed bands met, and there are no
      seams any more.

   2. Display type is weight 600, never 800. That single number is most of
      the difference between "designed" and "shouty": at 76px an extrabold
      face closes up its counters and the line reads as a solid block. One
      word per headline is set in Instrument Serif italic (`<Accent>`), and
      it only works because it is rare.

   3. One saturated colour. Orange carries the hero, the CTA and nothing
      else; everything between them is warm near-white, warm near-black and
      a single warm gray for body copy. Gradient-filled text, tracked
      uppercase micro-labels and tilted/scattered cards have all been
      removed — they were the page's three loudest "generated" tells.

   Metadata, the FAQ schema, the H1 (sr-only prefix included) and every
   `signupUrl()` attribution argument are unchanged. The only new copy on the
   page is the two lines heading the "replaces your stack" strip, which
   previously had no heading of its own.
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The Nova Studio journey — the `#features` section. Split out of the main
 * bundle because it's the only thing on the page that needs framer-motion, and
 * it sits well below the fold. SSR is deliberately left on: the ten chapters of
 * story copy are the section's real content and belong in the HTML.
 */
const ClientJourney = dynamic(
  () => import('@/components/landing/journey/ClientJourney').then((m) => m.ClientJourney),
  { loading: () => <div className="h-[60vh]" /> }
)

export const metadata: Metadata = {
  ...pageMetadata({
    // 58 characters. Agencies first, because they are the primary ICP and the
    // page previously read as freelancer-only.
    title: 'Client Management Software for Agencies & Freelancers',
    description:
      'One workspace for leads, quotes, e-signed contracts, projects, a client portal, invoices and payment tracking. For agencies and freelancers. Start free.',
    path: '/',
    keywords: [
      'client management software',
      'agency management software',
      'CRM for freelancers',
      'client portal software',
      'invoice and payment tracking',
      'all-in-one agency software',
    ],
  }),
}

// The scattered stack Clienter replaces — generic categories, no brand names.
const REPLACES = [
  { icon: Sheet, label: 'Spreadsheets' },
  { icon: FileText, label: 'Word invoices' },
  { icon: MessageCircle, label: 'WhatsApp threads' },
  { icon: StickyNote, label: 'Sticky notes' },
  { icon: Mail, label: 'Email chains' },
  { icon: CalendarDays, label: 'Calendar apps' },
  { icon: Wallet, label: 'Payment trackers' },
  { icon: Clock, label: 'Reminder alarms' },
]

const TRUST = [
  { icon: Lock, label: 'Encrypted in transit' },
  { icon: ShieldCheck, label: 'Per-account data isolation' },
  { icon: Download, label: 'Export anytime, no lock-in' },
  { icon: Check, label: 'No card required to start' },
]

const FOUNDER_SOCIALS = [
  { href: SOCIALS.instagram, label: 'Instagram', Icon: Instagram },
  { href: SOCIALS.youtube, label: 'YouTube', Icon: Youtube },
  { href: SOCIALS.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: SOCIALS.twitter, label: 'X', Icon: Twitter },
]

/** A sliding pill for the "replaces your stack" strip. */
function ToolChip({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(194,65,12,0.12)] bg-white px-4 py-2.5 text-sm font-medium text-lp-copy shadow-lp-pill">
      <Icon className="h-4 w-4 text-lp-brandLit" />
      {label}
    </span>
  )
}

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-lp-page font-sans text-lp-ink antialiased selection:bg-orange-500/20 selection:text-orange-900">
      <JsonLd data={faqSchema(HOME_FAQS)} />

      {/* `onBrand` keeps the three header islands translucent-white while the
          orange hero block is still behind them, then lets them resolve to
          solid white on scroll. */}
      <SiteHeader onBrand />

      <main>
        {/* ───────── Hero ─────────
            One saturated block, inset from the viewport edge like every other
            section. The gradient runs deep at the crown — where all the copy
            sits, so white text clears WCAG AA — and opens up toward the foot,
            where the product screenshot lands, so the frame emerges out of the
            colour instead of being pasted onto it. */}
        <HeroStage>
          <div className="relative z-[2] flex flex-col items-center px-5 pt-40 text-center sm:px-8 sm:pt-48">
            <Reveal>
              <Link
                href="/agencies"
                className="group inline-flex items-center gap-2 rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm transition-colors duration-200 hover:bg-white/25"
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-lp-brand">
                  <Sparkles className="h-3 w-3" />
                  New
                </span>
                Introducing the Marketplace: find verified agencies
                <ArrowRight className="h-3.5 w-3.5 -translate-x-0.5 transition-transform duration-200 group-hover:translate-x-0" />
              </Link>
            </Reveal>

            <Reveal delay={80}>
              {/* Short on purpose: it has to say what Clienter is in one glance —
                  the CRM and operating system an agency runs its business on.
                  The sub-line below carries the detail (lifecycle, currencies,
                  GST). Earlier long H1 variants are discussed in
                  docs/seo-changelog.md. */}
              <Title as="h1" size="xl" tone="onBrand" className="mt-7 max-w-[20ch]">
                <span className="sr-only">Clienter: </span>
                The CRM &amp; operating system that runs your <Accent>agency</Accent>
              </Title>
            </Reveal>

            <Reveal delay={160}>
              <p className="mx-auto mt-7 max-w-[64ch] text-balance text-[16px] leading-[1.6] text-white sm:text-[18px]">
                One login for leads, quotes, e-signed contracts, projects, your client portal,
                invoices and payment tracking. Built for agencies and established freelancers, in
                about 30 currencies, with GST-compliant invoicing in India.
              </p>
            </Reveal>

            <Reveal delay={230}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {/* Primary on a saturated block is white-on-ink: the one
                    element that isn't the block colour is the one to press. */}
                <a
                  href={signupUrl('home', 'home-hero')}
                  className="press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-lp-heading shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#a93d0a] sm:w-auto"
                >
                  {PRIMARY_CTA}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <Link
                  href="/how-it-works"
                  className="press group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white/10 px-7 py-4 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25">
                    <Play className="h-3 w-3 translate-x-[0.5px] fill-current" />
                  </span>
                  See how it works
                </Link>
              </div>
            </Reveal>

            {/* Plain CSS fade-in rather than <Reveal>'s IntersectionObserver, so
                this paints immediately instead of waiting on a scroll check. */}
            <div
              className="animate-fade-in mt-11 flex max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-[13px] font-medium text-white"
              style={{ animationDelay: '300ms' }}
            >
              {TRUST.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-white/80" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* The product, inside the block. A pixel-faithful replica of the
              real app dashboard that starts tilted back into the page and rises
              to face the viewer as you scroll, so the first beat of the page is
              the product resolving into focus rather than a flat screenshot. */}
          <div className="relative z-[2] mt-14 px-4 pb-4 sm:mt-20 sm:px-8 sm:pb-8">
            <DashboardShowcase />
          </div>
        </HeroStage>

        {/* ───────── The stack it replaces ─────────
            One quiet strip on the bare canvas. It used to be two tilted
            marquees on a saturated band; at that size the tilt read as a
            glitch, and the band fought the hero directly above it. */}
        <Band tone="page" className="py-16 sm:py-24">
          <Reveal className="text-center">
            <Title size="sm" className="mx-auto max-w-[24ch]">
              Everything you are juggling <Accent>today</Accent>.
            </Title>
            <Lede className="mx-auto mt-4 max-w-[52ch] text-center">
              Clienter replaces the lot, and the copy-pasting between them.
            </Lede>
          </Reveal>
          <div className="mask-fade-edges mt-10">
            <Marquee speed={44}>
              {REPLACES.map((t) => (
                <ToolChip key={t.label} icon={t.icon} label={t.label} />
              ))}
            </Marquee>
          </div>
        </Band>

        {/* ───────── The problem, and what changes ─────────
            Shown, not told. The scattered apps a freelancer juggles today sit
            on the left, thread through one Clienter hub, and come out as the six
            things it manages. The old two-ledger "old way / Clienter way" copy
            is gone; the live diagram is the argument. Owner asked for this
            6 Dec: visual-first, logos from /public, mouse-reactive. */}
        <ExpandBand id="problem" className="py-4">
          <div className="px-6 py-16 sm:px-12 sm:py-24">
            <StackConverge />
          </div>
        </ExpandBand>

        {/* ───────── One client, end to end (the Nova Studio journey) ─────────
            Code-split because it ships framer-motion; SSR stays on so the ten
            chapters of copy are in the HTML for crawlers. */}
        <ClientJourney />

        {/* ───────── Verified Client Reviews (flagship trust feature) ───────── */}
        <VerifiedReviews />

        {/* ───────── Pricing (self-contained: plan data lives with it) ───────── */}
        <PricingSection />

        {/* ───────── Data privacy / security ───────── */}
        <DataSecurity variant="editorial" className="py-8 sm:py-10" />

        {/* ───────── Founder ───────── */}
        <Band tone="page" className="py-16 sm:py-24">
          <Reveal>
            <Card className="px-7 py-12 sm:px-14 sm:py-16">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-8">
                  <Eyebrow icon={Quote}>From the founder</Eyebrow>
                  <blockquote className="mt-7">
                    <p className="font-display text-[1.5rem] font-semibold leading-[1.3] tracking-[-0.022em] text-lp-heading sm:text-[2.125rem] sm:leading-[1.24]">
                      I’m building Clienter for the same people I make content for: freelancers and
                      agency owners who want to grow without{' '}
                      <Accent>drowning in tools</Accent>. This is the app I wished I had.
                    </p>
                  </blockquote>
                </div>

                <div className="lg:col-span-4">
                  <div className="flex items-start gap-5 lg:h-full lg:flex-col lg:justify-center lg:border-l lg:border-lp-tile lg:pl-10">
                    <Image
                      src={FOUNDER.photo}
                      alt={FOUNDER.name}
                      width={144}
                      height={144}
                      className="h-20 w-20 flex-none rounded-full object-cover ring-1 ring-[rgba(194,65,12,0.18)] sm:h-24 sm:w-24"
                    />
                    <div>
                      <p className="font-display text-lg font-semibold tracking-[-0.02em] text-lp-heading">
                        {FOUNDER.name}
                      </p>
                      <p className="mt-0.5 text-sm text-lp-copy">{FOUNDER.role}</p>

                      <div className="mt-4 flex items-center gap-1">
                        {FOUNDER_SOCIALS.map(({ href, label, Icon }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${FOUNDER.name} on ${label}`}
                            className="focus-ember flex h-8 w-8 items-center justify-center rounded-full text-lp-muted transition-colors duration-200 hover:bg-lp-tint hover:text-lp-brand"
                          >
                            <Icon className="h-[15px] w-[15px]" />
                          </a>
                        ))}
                      </div>

                      <Link
                        href="/about"
                        className="focus-ember group mt-5 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-lp-brand transition-colors hover:text-lp-brandDeep"
                      >
                        Read the full story
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </Band>

        {/* ───────── FAQ ─────────
            Split head on the left, questions as their own cards on the right.
            A centered head over a full-width accordion made the section read
            as a footnote; this gives it a column of its own. */}
        <Band tone="tint" id="faq">
          <div className="grid gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow icon={HelpCircle}>FAQ</Eyebrow>
              </Reveal>
              <Reveal variant="mask" delay={90}>
                <Title size="lg" className="mt-6">
                  Frequently <Accent>asked</Accent> questions
                </Title>
              </Reveal>
              <Reveal delay={170}>
                <Lede className="mt-5">
                  Everything you need to know before you get started.
                </Lede>
              </Reveal>
              <Reveal delay={240}>
                <Link
                  href="/faq"
                  className="focus-ember group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-lp-heading shadow-lp-pill ring-1 ring-inset ring-[rgba(194,65,12,0.12)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  See all FAQs
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>

            <Reveal delay={120} className="lg:col-span-7">
              <Faq variant="cards" />
            </Reveal>
          </div>
        </Band>

        {/* ───────── Final CTA ─────────
            The page closes on the colour it opened with, so the two ends
            bookend everything between them. */}
        <Band tone="brandFlat" className="py-4 sm:py-6">
          <span aria-hidden className="lp-dots-on-brand" />
          <div className="relative z-[2] flex flex-col items-center px-6 py-20 text-center sm:px-12 sm:py-28">
            <Reveal>
              <Eyebrow tone="onBrand" icon={ShieldCheck}>
                Free plan, no credit card
              </Eyebrow>
            </Reveal>
            <Reveal variant="mask" delay={100}>
              <Title size="lg" tone="onBrand" className="mt-7 max-w-[18ch]">
                Start running your business the <Accent>calm</Accent> way
              </Title>
            </Reveal>
            <Reveal delay={190}>
              <Lede tone="onBrand" className="mt-6 text-center">
                Create your free account and set up your first client in minutes. No credit card
                required.
              </Lede>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={signupUrl('home', 'home-closing')}
                  className="press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-lp-heading shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#a93d0a] sm:w-auto"
                >
                  {PRIMARY_CTA}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`${APP_URL}/login`}
                  className="press inline-flex w-full items-center justify-center rounded-full bg-white/10 px-8 py-4 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
                >
                  Sign in
                </a>
              </div>
            </Reveal>
            <Reveal delay={310}>
              <p className="mt-6 text-[13px] text-white">
                By signing up you agree to our{' '}
                <Link href="/terms" className="font-semibold text-white underline-offset-2 hover:underline">
                  Terms
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="font-semibold text-white underline-offset-2 hover:underline">
                  Privacy Notice
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </Band>

        <div className="h-16 sm:h-24" />
      </main>

      <SiteFooter />
    </div>
  )
}
