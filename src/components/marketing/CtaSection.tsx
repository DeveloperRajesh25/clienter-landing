import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { signupUrl, PRIMARY_CTA, type CtaMedium } from '@/lib/cta'

/**
 * Reusable closing call-to-action, on the `lp` design system — the same
 * saturated brand block the homepage closes with (deep gradient so white copy
 * clears WCAG AA), inset from the viewport edge. Replaces the old dark
 * gray-900 panel with animated blobs.
 *
 * `medium` and `campaign` set the UTMs on the signup link. They default to the
 * generic page-bottom case so no caller breaks, but every page that knows its
 * own type and slug should pass them.
 */
export function CtaSection({
  title = 'One workspace for every client, from first enquiry to final payment',
  subtitle = 'Create your free account and set up your first client in minutes. No credit card required.',
  badge = 'Free forever plan, no credit card',
  medium = 'footer',
  campaign = 'page-bottom',
}: {
  title?: string
  subtitle?: string
  badge?: string
  medium?: CtaMedium
  campaign?: string
}) {
  return (
    <section className="px-3 py-16 sm:px-5 sm:py-24">
      <div className="relative mx-auto w-full max-w-[1400px] overflow-clip rounded-[1.75rem] lp-ground-flat text-white sm:rounded-lp">
        <span aria-hidden className="lp-dots-on-brand" />
        <div className="relative z-[2] flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-1.5 pl-3 pr-4 text-[13px] font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" /> {badge}
          </span>

          <h2 className="mt-7 max-w-[20ch] text-balance font-display text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-lp-sm lg:text-lp-md">
            {title}
          </h2>

          <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-white sm:text-[19px]">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={signupUrl(medium, campaign)}
              className="press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-lp-heading shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#a93d0a] sm:w-auto"
            >
              {PRIMARY_CTA}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/pricing"
              className="press inline-flex w-full items-center justify-center rounded-full bg-white/10 px-8 py-4 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              See pricing
            </Link>
          </div>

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
        </div>
      </div>
    </section>
  )
}
