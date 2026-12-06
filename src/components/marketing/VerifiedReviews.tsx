import Link from 'next/link'
import {
  Star,
  BadgeCheck,
  ShieldCheck,
  Code2,
  Sparkles,
  ArrowRight,
  Lock,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/landing/Reveal'
import { Parallax } from '@/components/landing/Parallax'
import { Band, Eyebrow, Title, Accent, Lede, Card } from '@/components/landing/lp'

/**
 * Verified Client Reviews — the flagship trust feature. A Trustpilot-style
 * system that turns completed projects into credible, verified reviews the
 * freelancer can show off (public page + embeddable badge).
 *
 * Art direction: one tinted block, like every other section — the review page
 * is the hero object here, not an illustration beside a list. The four points
 * below it are four cards rather than a hairline index, so they match the
 * cards the rest of the page is built from.
 *
 * Note: no ratings/counts are hard-coded as real traction — the mock visual is
 * clearly illustrative, and the copy frames reviews as "coming from real
 * clients" until volume builds, per the launch messaging.
 */
const HOW: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Sparkles,
    title: 'Collected automatically',
    desc: 'Mark a project “completed” and your client is invited to review it, right inside the portal they already use. No links to chase, no extra logins.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuinely verified',
    desc: 'Every review is tied to a real client on a real completed project. You can’t edit or delete them, which is exactly what makes them credible.',
  },
  {
    icon: BadgeCheck,
    title: 'A public page, on us',
    desc: 'Get an auto-generated review page at your own agency slug: your logo, your average rating, every verified review. Free on every plan.',
  },
  {
    icon: Code2,
    title: 'An embeddable badge',
    desc: 'Drop one line of code on your own website to show a live, auto-updating star rating. Your reviews, working for you everywhere.',
  },
]

/**
 * Small illustrated reviewer portraits — flat vector people rather than a
 * coloured disc with an initial in it. Two faces, drawn distinct so the mock
 * reads as real clients, not placeholder avatars.
 */
function ReviewerAvatar({
  variant,
  className = 'h-7 w-7 flex-none rounded-full ring-1 ring-black/5',
}: {
  variant: 'ananya' | 'vikram' | 'studio'
  className?: string
}) {
  if (variant === 'studio') {
    // The agency's own owner — a larger portrait used as the studio's picture
    // in the public page header, in place of a monogram tile.
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden>
        <defs>
          <linearGradient id="va-s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFEAD6" />
            <stop offset="1" stopColor="#FFCDA0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" fill="url(#va-s)" />
        {/* shoulders — brand-orange top */}
        <path d="M8 40c1.5-6.5 5.8-9.5 12-9.5S30.5 33.5 32 40z" fill="#C2410C" />
        <path d="M17.6 30h4.8v4.4l-2.4 1.8-2.4-1.8z" fill="#FFF3E9" />
        {/* neck + face */}
        <rect x="17.3" y="21.6" width="5.4" height="6.4" rx="2.7" fill="#E7AE80" />
        <circle cx="20" cy="18" r="7" fill="#F3BD8E" />
        {/* hair */}
        <path d="M12.8 17c0-4.8 3-8 7.2-8s7.2 3.2 7.2 8c-1.3-2.6-3.6-3.8-7.2-3.8S14.1 14.4 12.8 17z" fill="#2A1C14" />
        <circle cx="17.5" cy="18.2" r="0.95" fill="#3A2A20" />
        <circle cx="22.5" cy="18.2" r="0.95" fill="#3A2A20" />
      </svg>
    )
  }
  if (variant === 'ananya') {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden>
        <defs>
          <linearGradient id="va-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE9D6" />
            <stop offset="1" stopColor="#FFD2B0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" fill="url(#va-a)" />
        {/* hair back */}
        <path d="M8 30c0-9 4-16 12-16s12 7 12 16v2H8z" fill="#3B2A24" />
        {/* shoulders */}
        <path d="M9 40c1.5-6 5.5-9 11-9s9.5 3 11 9z" fill="#E06A4E" />
        {/* neck + face */}
        <rect x="17.5" y="22" width="5" height="6" rx="2.5" fill="#F2B892" />
        <circle cx="20" cy="18.5" r="6.5" fill="#F8C9A6" />
        {/* hair front */}
        <path d="M13.5 18c0-5 3-8.5 6.5-8.5S26.5 13 26.5 18c-1-3-3-4.5-6.5-4.5S14.5 15 13.5 18z" fill="#3B2A24" />
        <circle cx="17.6" cy="18.5" r="0.9" fill="#4A3730" />
        <circle cx="22.4" cy="18.5" r="0.9" fill="#4A3730" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="va-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCEBF2" />
          <stop offset="1" stopColor="#C3DCEA" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" fill="url(#va-v)" />
      {/* shoulders */}
      <path d="M9 40c1.5-6 5.5-9 11-9s9.5 3 11 9z" fill="#3E6C8E" />
      <path d="M18 30h4v4l-2 1.5L18 34z" fill="#F2F5F7" />
      {/* neck + face */}
      <rect x="17.5" y="22" width="5" height="6" rx="2.5" fill="#D9A277" />
      <circle cx="20" cy="18.5" r="6.5" fill="#E4B089" />
      {/* hair */}
      <path d="M13.5 17c0-4.5 2.8-7.5 6.5-7.5S26.5 12.5 26.5 17c-1.2-2.2-3.2-3.2-6.5-3.2S14.7 14.8 13.5 17z" fill="#241A14" />
      <circle cx="17.6" cy="18.6" r="0.9" fill="#3A2A20" />
      <circle cx="22.4" cy="18.6" r="0.9" fill="#3A2A20" />
    </svg>
  )
}

/** Illustrative mock of the public, verified review page. */
function ReviewCard({
  name,
  avatar,
  stars,
  text,
  date,
}: {
  name: string
  avatar: 'ananya' | 'vikram'
  stars: number
  text: string
  date: string
}) {
  return (
    <div className="rounded-xl border border-stone-200/80 bg-white p-3.5 shadow-lift-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ReviewerAvatar variant={avatar} />
          <span className="text-sm font-semibold text-gray-800">{name}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
          <BadgeCheck className="h-3 w-3" /> Verified
        </span>
      </div>
      <div className="mt-2.5 flex gap-0.5 text-orange-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-3.5 w-3.5 ${i < stars ? 'fill-current' : 'text-stone-200'}`} />
        ))}
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-gray-600">{text}</p>
      <p className="mt-2 text-[11px] text-stone-400">{date}</p>
    </div>
  )
}

function ReviewPageMock() {
  return (
    <div className="relative">
      {/* Warm bloom, drifting slower than the page so the object sits in space. */}
      <Parallax
        speed={30}
        className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_60%_60%_at_50%_45%,rgba(249,115,22,0.20),transparent_70%)] blur-2xl"
      >
        <span />
      </Parallax>

      {/* A second sheet peeking out behind — the page has depth, it's a real
          artefact rather than a flat screenshot. */}
      <div
        aria-hidden
        className="absolute inset-x-8 -top-3 h-20 rotate-[-2deg] rounded-2xl border border-stone-200/70 bg-white/60 shadow-lift-1"
      />

      <Parallax speed={-18} className="relative">
        <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-lift-4">
          <div className="flex items-center gap-1.5 border-b border-stone-100 bg-stone-50/60 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
            <span className="ml-2 truncate text-[11px] font-medium text-gray-400">
              clienter.co.in/your-studio
            </span>
          </div>

          <div className="p-5 sm:p-6">
            {/* Agency header */}
            <div className="flex items-center gap-3">
              <ReviewerAvatar
                variant="studio"
                className="h-11 w-11 flex-none rounded-xl shadow-ember ring-1 ring-black/5"
              />
              <div>
                <div className="font-display text-base font-bold text-gray-900">Your Studio</div>
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5 text-orange-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-700">4.9</span>
                  <span className="text-xs text-stone-400">· verified reviews</span>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="mt-4 space-y-2.5">
              <ReviewCard
                name="Ananya R."
                avatar="ananya"
                stars={5}
                text="Delivered ahead of schedule and kept us in the loop the whole way. Would hire again in a heartbeat."
                date="Verified Project · Jun 2026"
              />
              <ReviewCard
                name="Vikram T."
                avatar="vikram"
                stars={5}
                text="Professional from the first call to the final invoice. Exactly what a growing brand needs."
                date="Verified Project · May 2026"
              />
            </div>

            <p className="mt-3 text-center text-[10px] text-stone-400">Powered by Clienter</p>
          </div>
        </div>
      </Parallax>
    </div>
  )
}

export function VerifiedReviews({ className = '' }: { className?: string }) {
  return (
    <Band tone="tint" className={className}>
      <div className="px-6 py-16 sm:px-12 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow icon={BadgeCheck}>New · Built-in trust</Eyebrow>
            </Reveal>
            <Reveal variant="mask" delay={90}>
              <Title size="lg" className="mt-6">
                Turn finished projects into <Accent>verified reviews</Accent>
              </Title>
            </Reveal>
            <Reveal delay={180}>
              <Lede className="mt-5">
                Social proof is the hardest thing for a freelancer to build, so Clienter builds it
                for you. Real reviews, from real clients, on real completed projects.
              </Lede>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex gap-3 rounded-lp-tile bg-white/70 p-4 text-sm leading-relaxed text-lp-copy ring-1 ring-inset ring-[rgba(194,65,12,0.10)]">
                <Lock className="mt-0.5 h-4 w-4 flex-none text-lp-brandLit" />
                <span>
                  Free on every plan, including Free, because the more agencies embed their badge,
                  the more people discover Clienter.
                </span>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <Link
                href="/features#verified-client-reviews"
                className="focus-ember press group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-lp-heading shadow-lp-pill ring-1 ring-inset ring-[rgba(194,65,12,0.12)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                See how verified reviews work
                <ArrowRight className="h-3.5 w-3.5 text-lp-brand transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-7">
            <ReviewPageMock />
          </Reveal>
        </div>

        {/* The four points, as four cards — the same object the rest of the
            page is built from, rather than a second system. */}
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-6">
          {HOW.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100}>
              <Card className="h-full p-6" dots={false}>
                <span className="flex h-11 w-11 items-center justify-center rounded-lp-tile bg-lp-tint text-lp-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-5 font-display text-[17px] font-semibold tracking-[-0.015em] text-lp-heading">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-lp-copy">{desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Band>
  )
}
