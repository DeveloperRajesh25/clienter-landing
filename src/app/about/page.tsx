import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  Heart,
  Target,
  Shield,
  Flame,
  Lightbulb,
  Hammer,
  Rocket,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Band, Title, Accent } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { Marquee } from '@/components/landing/Marquee'
import { CountUp } from '@/components/landing/CountUp'
import { JsonLd } from '@/components/marketing/JsonLd'
import { pageMetadata, FOUNDER, SOCIALS, SITE_URL } from '@/lib/site'
import { breadcrumbSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'About Clienter — Built for Indian Freelancers',
  description:
    'Clienter is built by Rajesh Talagana to help agencies and freelancers run client work in one place. The story, the mission and the values behind it.',
  path: '/about',
  keywords: ['about Clienter', 'Rajesh Talagana', 'freelancer software India founder'],
})

// Honest journey beats — no fabricated dates or traction, just the story.
const MILESTONES: { icon: LucideIcon; phase: string; title: string; desc: string }[] = [
  {
    icon: Flame,
    phase: 'The frustration',
    title: 'Too many tools, too little calm',
    desc: 'Clients in WhatsApp, invoices in Word, projects in your head. Nothing connected — and something always slipped through.',
  },
  {
    icon: Lightbulb,
    phase: 'The idea',
    title: 'One place for the whole business',
    desc: 'What if clients, projects, invoices, payments, meetings, and team lived together — designed around how Indian freelancers actually work?',
  },
  {
    icon: Hammer,
    phase: 'Building in the open',
    title: 'Made with the community, not for it',
    desc: 'Built alongside the freelancers and agency owners I make content for — shaped by real feedback, not a boardroom.',
  },
  {
    icon: Rocket,
    phase: 'Live today',
    title: 'The app I wished I had',
    desc: 'Clienter is live and growing. Start free, and go from signup to your first invoice in minutes.',
  },
]

// Varied, non-card values — rendered as numbered editorial rows.
const VALUES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Target,
    title: 'Focused on freelancers',
    desc: 'We don’t try to be everything for everyone. Every feature is shaped by the real, daily workflow of independent freelancers and small agencies — especially in India.',
  },
  {
    icon: Heart,
    title: 'Calm over clutter',
    desc: 'Software should reduce stress, not add to it. Clienter is intentionally clean and fast, so the tool gets out of your way and lets you do the work.',
  },
  {
    icon: Shield,
    title: 'Your data is yours',
    desc: 'No lock-in, no selling your information. Export your clients, projects, and invoices whenever you want. We just want to earn your trust every month.',
  },
]

// Product-fact stats only — true of the product, not an invented user base.
const STATS = [
  { to: 6, prefix: '', suffix: '-in-1', label: 'Tools in one app' },
  { to: 0, prefix: '₹', suffix: '', label: 'To start — free forever' },
  { to: 5, prefix: '~', suffix: ' min', label: 'To your first invoice' },
  { to: 100, prefix: '', suffix: '%', label: 'Your data, always yours' },
]

// Who Clienter is built for — sliding keyword pills.
const AUDIENCE = [
  'Freelancers',
  'Design studios',
  'Marketing agencies',
  'Consultants',
  'Developers',
  'Photographers',
  'Content creators',
  'Solo founders',
  'Small teams',
  'Copywriters',
]

const SOCIAL_LINKS = [
  { href: SOCIALS.instagram, label: 'Instagram', Icon: Instagram },
  { href: SOCIALS.youtube, label: 'YouTube', Icon: Youtube },
  { href: SOCIALS.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: SOCIALS.twitter, label: 'X', Icon: Twitter },
]

/** Sliding pill for the "who it's for" marquee. */
function AudienceChip({ label }: { label: string }) {
  return (
    <span className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-lp-line bg-white px-5 py-2.5 text-sm font-semibold text-lp-copy shadow-lp-pill">
      <span className="h-1.5 w-1.5 rounded-full bg-lp-brandLit" />
      {label}
    </span>
  )
}

export default function AboutPage() {
  // Person schema connecting the founder to the brand — helps Google build the
  // knowledge graph around your name and content.
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: FOUNDER.name,
    jobTitle: 'Founder',
    worksFor: { '@type': 'Organization', name: 'Clienter', url: SITE_URL },
    sameAs: Object.values(SOCIALS),
  }

  return (
    <PageShell>
      <JsonLd
        data={[
          personSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Our story"
        title="Built to help freelancers run their business"
        highlight="without the chaos"
        subtitle="Clienter started with a simple frustration: running a freelance business means juggling too many tools. So we built one calm place for all of it."
      />

      {/* ───────── Story (editorial lead + prose) ───────── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="text-[13px] font-semibold text-lp-brand">Why Clienter exists</p>
            <Title size="md" className="mt-5">
              Freelancing is hard enough. Running it across ten tabs shouldn’t make it feel like{' '}
              <Accent>ten businesses at once</Accent>.
            </Title>
          </Reveal>

          <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            <Reveal className="space-y-5 text-[17px] leading-[1.7] text-lp-copy sm:text-[18px]">
              <p>
                If you freelance, you know the feeling. Client details live in WhatsApp. Project
                notes are in a notebook. Invoices are a Word template you copy every month. Payments
                are tracked in your head. Nothing talks to anything else, and something always
                slips.
              </p>
              <p>
                Clienter exists to end that. It brings your{' '}
                <strong className="font-semibold text-lp-heading">
                  clients, projects, invoices, payments, meetings, and team
                </strong>{' '}
                into one beautiful, fast workspace, designed for how Indian freelancers and small
                agencies actually work, right down to ₹ invoicing and GST.
              </p>
            </Reveal>
            <Reveal delay={120} className="space-y-5 text-[17px] leading-[1.7] text-lp-copy sm:text-[18px]">
              <p>
                The goal isn’t more features. It’s less chaos: a calmer way to run a serious
                business, so you can spend your energy on the work and the clients, not the admin.
              </p>
              <p className="border-l-2 border-lp-lineStrong pl-5 text-[17px] font-medium text-lp-ink">
                One workspace. Every part of your business. Built so the tool gets out of your way
                and lets you do the work.
              </p>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ───────── Journey timeline (vertical rail) ───────── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <Reveal className="text-center">
            <span className="text-[13px] font-semibold text-lp-brand">The journey</span>
            <Title size="md" className="mt-4">
              From a frustration to a product
            </Title>
          </Reveal>

          <ol className="relative mt-14 space-y-10">
            {/* Vertical connector line running through the number nodes */}
            <span
              aria-hidden
              className="absolute left-6 top-3 bottom-3 w-px bg-gradient-to-b from-lp-lineStrong via-lp-line to-transparent sm:left-7"
            />
            {MILESTONES.map((m, i) => {
              const Icon = m.icon
              return (
                <Reveal key={m.phase} as="li" delay={i * 100} className="relative flex gap-5 sm:gap-7">
                  <div className="relative z-10 flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-lp-brandLit text-white shadow-[0_12px_28px_-12px_rgba(249,115,22,0.8)] sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="pt-1">
                    <span className="text-[13px] font-semibold text-lp-brand">{m.phase}</span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-lp-heading">
                      {m.title}
                    </h3>
                    <p className="mt-2 leading-[1.6] text-lp-copy">{m.desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </Band>

      {/* ───────── Founder pull-quote (editorial) ───────── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span
              aria-hidden
              className="block select-none font-serif-display text-[5.5rem] leading-[0.7] text-lp-brandLit/30"
            >
              &rdquo;
            </span>
            <span className="mt-4 block text-[13px] font-semibold text-lp-brand">
              A note from the founder
            </span>
            <blockquote className="mt-6 font-display text-2xl font-semibold leading-[1.35] tracking-[-0.02em] text-lp-heading sm:text-[2rem]">
              I’m building Clienter in the open for the same people I make content for, freelancers
              and agency owners who want to grow without <Accent>drowning in tools</Accent>. This is
              the app I wished I had.
            </blockquote>

            <div className="mt-10 flex flex-col items-center gap-4">
              <Image
                src={FOUNDER.photo}
                alt={FOUNDER.name}
                width={144}
                height={144}
                className="h-20 w-20 rounded-full object-cover shadow-[0_14px_30px_-14px_rgba(194,65,12,0.4)] ring-1 ring-lp-line"
              />
              <div>
                <p className="font-display text-lg font-semibold text-lp-heading">{FOUNDER.name}</p>
                <p className="text-sm text-lp-muted">{FOUNDER.role}</p>
              </div>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${FOUNDER.name} on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-lp-line text-lp-muted transition-colors hover:bg-lp-tint hover:text-lp-brand"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ───────── Honest stat band ───────── */}
      <Band tone="tint" className="py-4">
        <div className="mx-auto grid max-w-5xl grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="relative border-lp-line px-4 py-9 text-center sm:py-11 [&:nth-child(n+3)]:border-t lg:border-l lg:first:border-l-0 lg:[&:nth-child(n+3)]:border-t-0"
            >
              <div className="font-display text-4xl font-semibold tracking-[-0.02em] text-lp-brand sm:text-5xl">
                <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-lp-muted">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ───────── Values (numbered editorial rows) ───────── */}
      <Band tone="page" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal className="max-w-2xl">
            <span className="text-[13px] font-semibold text-lp-brand">What we believe</span>
            <Title size="md" className="mt-4">
              Three principles behind every decision
            </Title>
          </Reveal>

          <div className="mt-12">
            {VALUES.map((v, i) => {
              const Icon = v.icon
              return (
                <Reveal
                  key={v.title}
                  delay={i * 100}
                  className="grid grid-cols-[auto,1fr] items-start gap-x-5 gap-y-2 border-t border-lp-line py-8 sm:grid-cols-[6rem,auto,1fr] sm:gap-x-8 sm:py-10"
                >
                  <span className="font-serif-display text-4xl italic text-lp-brandLit/35 sm:text-5xl">
                    0{i + 1}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lp-brandLit text-white shadow-[0_10px_24px_-12px_rgba(249,115,22,0.7)] sm:mt-1">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <h3 className="font-display text-xl font-semibold text-lp-heading">{v.title}</h3>
                    <p className="mt-2 max-w-xl leading-[1.6] text-lp-copy">{v.desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Band>

      {/* ───────── Who it's for (sliding pills) ───────── */}
      <Band tone="tint" className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-6 text-center sm:px-10">
          <Reveal>
            <span className="text-[13px] font-semibold text-lp-brand">Who it’s for</span>
            <Title size="md" className="mt-4">
              Built for people who run <Accent>the whole thing</Accent> themselves
            </Title>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-12 space-y-4">
          <Marquee speed={44}>
            {AUDIENCE.map((label) => (
              <AudienceChip key={label} label={label} />
            ))}
          </Marquee>
          <Marquee speed={52} reverse>
            {[...AUDIENCE].reverse().map((label) => (
              <AudienceChip key={label} label={label} />
            ))}
          </Marquee>
        </Reveal>

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-semibold text-lp-brand transition-colors hover:text-lp-brandDeep"
          >
            Have a question or idea? Get in touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Band>

      <CtaSection />
    </PageShell>
  )
}
