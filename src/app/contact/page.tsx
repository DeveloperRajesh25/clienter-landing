import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Mail,
  Phone,
  Instagram,
  MessageSquare,
  Clock,
  UserCheck,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
} from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { ContactForm } from '@/components/marketing/ContactForm'
import { CtaSection } from '@/components/marketing/CtaSection'
import { JsonLd } from '@/components/marketing/JsonLd'
import { Band, Title, Accent, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { Marquee } from '@/components/landing/Marquee'
import { pageMetadata, CONTACT, SOCIALS } from '@/lib/site'
import { breadcrumbSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with the Clienter team. Questions about features, pricing, or a partnership? Send us a message and we’ll reply within one business day.',
  path: '/contact',
  keywords: ['contact Clienter', 'Clienter support', 'freelancer software support'],
})

// Direct channels rendered as a clean list (icon + label + value), not heavy
// identical cards. General + support share one inbox, so we describe intent
// rather than pretending they're separate desks.
const CHANNELS = [
  {
    icon: Mail,
    label: 'Email us',
    desc: 'Product, pricing, or partnership questions.',
    value: CONTACT.general,
    href: `mailto:${CONTACT.general}`,
  },
  {
    icon: Phone,
    label: 'Call us',
    desc: 'Prefer talking it through? Give us a ring.',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s+/g, '')}`,
  },
  {
    icon: Instagram,
    label: 'DM on Instagram',
    desc: 'Active and responsive — say hi.',
    value: '@talagana.rajesh',
    href: SOCIALS.instagram,
  },
]

// Short, honest reassurances — support is human and fast, and there's no bot
// ticket-maze in front of it.
const REASSURANCES = [
  { icon: UserCheck, title: 'A real human replies', desc: 'No ticket bots, no canned scripts.' },
  { icon: Clock, title: 'Within 1 business day', desc: 'Usually much sooner than that.' },
  { icon: ShieldCheck, title: 'Founder-led support', desc: 'You reach the team that builds it.' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: SOCIALS.instagram },
  { label: 'YouTube', href: SOCIALS.youtube },
  { label: 'LinkedIn', href: SOCIALS.linkedin },
  { label: 'X (Twitter)', href: SOCIALS.twitter },
]

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <PageHero
        eyebrow={
          <>
            <MessageSquare className="h-4 w-4" /> We’d love to hear from you
          </>
        }
        title="Get in"
        highlight="touch"
        subtitle="Whether you have a question, an idea, or want a live walkthrough — we’re here and we reply fast."
      />

      {/* ───────── Contact split: channels + form ───────── */}
      <Band tone="page" className="mt-14 py-16 sm:py-24">
       <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left — clean channel list + response promise + socials */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <span className="text-[13px] font-semibold text-lp-brand">
              Reach us directly
            </span>
            <Title as="h2" size="sm" className="mt-3">
              A few ways to <Accent>say hello</Accent>
            </Title>
            <p className="mt-3 text-[15px] leading-relaxed text-lp-copy">
              Prefer email or a DM? Pick whatever’s easiest — it all lands with the same small team.
            </p>
          </Reveal>

          {/* Channel list — icon + label + value on hairline dividers, no card chrome */}
          <Reveal delay={80} className="mt-8">
            <ul className="divide-y divide-lp-line border-y border-lp-line">
              {CHANNELS.map(({ icon: Icon, label, desc, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group flex items-center gap-4 py-4 transition-colors"
                  >
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-lp-line bg-white text-lp-brand shadow-lp-pill transition-colors group-hover:bg-lp-tint group-hover:text-lp-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="font-display text-[15px] font-semibold text-lp-heading">{label}</p>
                        <ArrowUpRight className="h-3.5 w-3.5 text-lp-muted/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lp-brand" />
                      </div>
                      <p className="mt-0.5 truncate text-sm text-lp-muted">{desc}</p>
                    </div>
                    <span className="hidden truncate text-sm font-semibold text-lp-brand sm:block">
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Response-time promise — highlighted element, not just body text */}
          <Reveal delay={140} className="mt-6">
            <Card className="p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-lp-brandLit text-white">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-lp-heading">
                    We reply within 1 business day
                  </p>
                  <p className="mt-0.5 text-sm text-lp-copy">
                    Real humans, no ticket queue — usually much sooner.
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Socials — tidy sliding strip */}
          <Reveal delay={200} className="mt-8">
            <p className="text-[13px] font-semibold text-lp-brand">
              Follow along
            </p>
            <div className="mt-3">
              <Marquee speed={26}>
                {[...SOCIAL_LINKS, ...SOCIAL_LINKS].map((s, i) => (
                  <a
                    key={`${s.label}-${i}`}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-lp-line bg-white px-4 py-2 text-sm font-medium text-lp-copy shadow-lp-pill transition-colors hover:text-lp-brand"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-lp-brandLit" />
                    {s.label}
                  </a>
                ))}
              </Marquee>
            </div>
          </Reveal>
        </div>

        {/* Right — framed form panel */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-lp-card border border-lp-line bg-white shadow-lp-card">
              {/* Panel header bar */}
              <div className="flex items-center gap-3 border-b border-lp-line px-6 py-5 sm:px-8">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-lp-brandLit text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold text-lp-heading">
                    Send us a message
                  </h2>
                  <p className="text-sm text-lp-muted">
                    Fill this in and we’ll get back within one business day.
                  </p>
                </div>
              </div>
              <div className="px-6 py-6 sm:px-8 sm:py-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
       </div>
      </Band>

      {/* ───────── Reassurances + "before you email" helper ───────── */}
      <Band tone="tint" className="pb-16 sm:pb-24">
       <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
        {/* Light icon row — no card chrome, top hairline */}
        <div className="grid gap-x-10 gap-y-8 border-t border-lp-line pt-12 sm:grid-cols-3">
          {REASSURANCES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100} className="flex gap-3.5">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-lp-tint text-lp-brand">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-lp-heading">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-lp-copy">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Before you email — nudge to the FAQ */}
        <Reveal delay={120} className="mt-12">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-lp-brandLit text-white">
                  <HelpCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-lp-heading">Before you email us</h3>
                  <p className="mt-1 max-w-md text-[15px] leading-relaxed text-lp-copy">
                    Lots of questions about features, pricing, and getting started are already answered
                    — you might find yours in seconds.
                  </p>
                </div>
              </div>
              <Link
                href="/faq"
                className="press group inline-flex flex-none items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Browse the FAQ
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Card>
        </Reveal>
       </div>
      </Band>

      <CtaSection />
    </PageShell>
  )
}
