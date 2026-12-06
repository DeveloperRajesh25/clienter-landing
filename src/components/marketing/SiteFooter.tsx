import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Youtube, Linkedin, Twitter, ArrowUpRight } from 'lucide-react'
import { FOOTER_NAV, SOCIALS, SITE_NAME, FOUNDER, LEGAL } from '@/lib/site'
import { CookiePreferencesButton } from './CookiePreferencesButton'
import { PreferredSourceLink } from './PreferredSourceLink'

const SOCIAL_ICONS = [
  { href: SOCIALS.instagram, label: 'Instagram', Icon: Instagram },
  { href: SOCIALS.youtube, label: 'YouTube', Icon: Youtube },
  { href: SOCIALS.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: SOCIALS.twitter, label: 'X (Twitter)', Icon: Twitter },
]

/**
 * Site-wide marketing footer, built from the homepage "lp" language: one inset
 * rounded block sitting on the page canvas, warm near-white with a single
 * brand-tinted hairline, weight-600 headings and one orange accent — so the
 * foot of every page reads as part of the same design, not a plain legal
 * basement bolted on underneath.
 *
 * Shared by every marketing page (via PageShell) and the landing page. Keeps
 * the `dark` API for dark surfaces, and keeps the DPDP grievance bar, cookie
 * controls, preferred-source link and Product Hunt badge intact.
 */
export function SiteFooter({ dark = false }: { dark?: boolean }) {
  const block = dark
    ? 'border border-white/10 bg-espresso'
    : 'border border-[rgba(194,65,12,0.12)] bg-gradient-to-b from-white to-[#fff4ea] shadow-lp-card'
  const heading = dark ? 'text-white' : 'text-lp-heading'
  const body = dark ? 'text-stone-400' : 'text-lp-copy'
  const muted = dark ? 'text-stone-500' : 'text-lp-muted'
  const rule = dark ? 'border-white/[0.08]' : 'border-[rgba(194,65,12,0.12)]'
  const linkCls = dark
    ? 'text-stone-400 hover:text-orange-400'
    : 'text-lp-copy hover:text-lp-brand'

  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div
        className={`relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-[1.75rem] sm:rounded-lp ${block}`}
      >
        {/* One warm bloom in the upper-left, the only decoration down here. */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl ${
            dark
              ? 'bg-[radial-gradient(circle,rgba(249,115,22,0.16),transparent_65%)]'
              : 'bg-[radial-gradient(circle,rgba(249,115,22,0.12),transparent_65%)]'
          }`}
        />

        <div className="relative px-6 py-14 sm:px-12 sm:py-16">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-6 lg:grid-cols-7">
            {/* Brand column */}
            <div className="col-span-2">
              <Link href="/" className="focus-ember inline-flex items-center gap-2.5 rounded-lg">
                <Image
                  src="/logo.png"
                  alt="Clienter logo"
                  width={34}
                  height={34}
                  className={`h-9 w-9 rounded-xl ${dark ? 'ring-1 ring-white/10' : 'ring-1 ring-black/5'}`}
                />
                <span className={`font-display text-xl font-semibold tracking-[-0.02em] ${heading}`}>
                  {SITE_NAME}
                </span>
              </Link>
              <p className={`mt-5 max-w-xs text-sm leading-relaxed ${body}`}>
                The free, all-in-one business platform for freelancers, agencies and small
                businesses. CRM and leads, projects and tasks, quotes, contracts, invoicing, a
                client portal and team management, all in one login. Every feature free; only the
                usage limits scale.
              </p>
              <div className="mt-6 flex items-center gap-1.5">
                {SOCIAL_ICONS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`focus-ember flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
                      dark
                        ? 'bg-white/5 text-stone-400 hover:bg-orange-500/15 hover:text-orange-400'
                        : 'bg-white text-lp-muted shadow-lp-pill ring-1 ring-inset ring-[rgba(194,65,12,0.1)] hover:text-lp-brand'
                    }`}
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
              </div>
              <div className="mt-6">
                <PreferredSourceLink dark={dark} />
              </div>
              <div className="mt-5">
                <a
                  href="https://www.producthunt.com/products/clienter/launches/clienter?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-clienter"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- external SVG badge; next/image can't optimize remote SVGs without loosening the site's SVG CSP */}
                  <img
                    alt="Clienter - Manage clients, projects, payments, quotations in one place | Product Hunt"
                    width={250}
                    height={54}
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1171179&theme=light&t=1785056301787"
                    className="w-full max-w-[220px]"
                  />
                </a>
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_NAV.map((col) => (
              <div key={col.title}>
                <h4 className={`font-display text-sm font-semibold tracking-[-0.01em] ${heading}`}>
                  {col.title}
                </h4>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`focus-ember group inline-flex items-center gap-1 rounded transition-colors ${linkCls}`}
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Data-protection bar.
              India's DPDP Act requires the contact details of the person who
              answers questions about personal-data processing to be readily
              available, not buried inside one policy page. Because SiteFooter
              renders on every marketing page and on the landing page, publishing
              it here puts the named contact, the Privacy Notice, and the consent
              withdrawal control on every page of the site at once. */}
          <div className={`mt-14 border-t pt-7 ${rule}`}>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className={body}>
                <span className={`font-semibold ${heading}`}>Data protection &amp; grievances:</span>{' '}
                {LEGAL.grievanceOfficer.name}, {LEGAL.grievanceOfficer.title},{' '}
                <a
                  href={`mailto:${LEGAL.grievanceOfficer.email}`}
                  className={`focus-ember rounded font-medium underline underline-offset-2 transition-colors ${
                    dark ? 'hover:text-orange-400' : 'hover:text-lp-brand'
                  }`}
                >
                  {LEGAL.grievanceOfficer.email}
                </a>
              </p>
              <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${body}`}>
                <Link
                  href="/privacy"
                  className={`focus-ember rounded transition-colors ${dark ? 'hover:text-orange-400' : 'hover:text-lp-brand'}`}
                >
                  Privacy Notice
                </Link>
                <Link
                  href="/cookies"
                  className={`focus-ember rounded transition-colors ${dark ? 'hover:text-orange-400' : 'hover:text-lp-brand'}`}
                >
                  Cookies
                </Link>
                <CookiePreferencesButton
                  className={`focus-ember rounded transition-colors ${dark ? 'hover:text-orange-400' : 'hover:text-lp-brand'}`}
                />
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className={`mt-6 flex flex-col items-center justify-between gap-4 border-t pt-7 text-sm sm:flex-row ${rule} ${muted}`}
          >
            <p>© 2026 {SITE_NAME}. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with <span className="text-lp-brandLit">♥</span> by {FOUNDER.name} for
              freelancers everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
