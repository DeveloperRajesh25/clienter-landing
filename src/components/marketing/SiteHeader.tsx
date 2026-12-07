'use client'

import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Users,
  Filter,
  KanbanSquare,
  ReceiptText,
  PanelsTopLeft,
  BadgeCheck,
  Clock,
  FileText,
  Smartphone,
  Percent,
  Calculator,
  LayoutTemplate,
  Grid3x3,
  Webhook,
  ListChecks,
  UsersRound,
  Sparkles,
  FileSignature,
  LayoutDashboard,
} from 'lucide-react'
import { NAV_LINKS, APP_URL } from '@/lib/site'
import { signupUrl, PRIMARY_CTA } from '@/lib/cta'
import { SpotlightButton } from '@/components/landing/SpotlightButton'

/**
 * Icon per dropdown item, keyed by href. Kept in the client component (not in
 * the shared site config) so the icon components aren't pulled into every module
 * that imports NAV_LINKS.
 */
const NAV_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  '/features/client-management': Users,
  '/features/crm-lead-pipeline': Filter,
  '/features/lead-integrations': Webhook,
  '/features/project-management': KanbanSquare,
  '/features/task-management': ListChecks,
  '/features/team-management': UsersRound,
  '/features/quotations': Sparkles,
  '/features/contracts': FileSignature,
  '/features/invoicing': ReceiptText,
  '/features/dashboard': LayoutDashboard,
  '/features/client-portal': PanelsTopLeft,
  '/features/verified-reviews': BadgeCheck,
  '/features': Grid3x3,
  '/time-converter': Clock,
  '/invoice': FileText,
  '/tools/gst-calculator': Percent,
  '/tools/freelance-rate-calculator': Calculator,
  '/templates': LayoutTemplate,
  '/tools': Grid3x3,
}

/**
 * Global site header: three floating islands — brand, navigation, account —
 * rather than one wide capsule.
 *
 * Splitting the bar in three lets the page canvas show through between the
 * pills, which is the same idea as the inset section blocks below it:
 * structure made of shapes sitting on a canvas, never of full-width bands
 * meeting at seams. All three islands are permanent, so the header never
 * materialises on scroll and nothing shifts under the cursor.
 *
 * `onBrand` is for a page whose first section is a saturated colour block
 * (the homepage hero). While that page is still at the top the islands turn
 * to translucent white so they read as glass lying on the colour; the moment
 * it scrolls they resolve to solid white. Every other page leaves the prop
 * off and gets the solid treatment the whole way down.
 */
const APP_BANNER_DISMISSED_KEY = 'clienter-app-banner-dismissed'

export function SiteHeader({ onBrand = false }: { onBrand?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [showAppBanner, setShowAppBanner] = useState(false)

  useEffect(() => {
    // Over the brand hero the header holds its glass state until the visitor
    // is about halfway through the hero, not on the first nudge of scroll.
    const onScroll = () =>
      setScrolled(window.scrollY > (onBrand ? window.innerHeight * 0.5 : 12))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onBrand])

  useEffect(() => {
    if (localStorage.getItem(APP_BANNER_DISMISSED_KEY) !== '1') {
      setShowAppBanner(true)
    }
  }, [])

  const dismissAppBanner = () => {
    setShowAppBanner(false)
    localStorage.setItem(APP_BANNER_DISMISSED_KEY, '1')
  }

  const condensed = scrolled || menuOpen
  // Glass-on-colour only while the hero block is still behind the header.
  const overBrand = onBrand && !condensed

  // One shared recipe for all three islands, so they stay a set. Off the
  // brand hero the islands read as frosted glass — translucent white with a
  // strong blur and a touch of saturation — rather than a solid white bar, so
  // the page keeps showing faintly through them as it scrolls underneath.
  const island = `rounded-full border backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow,color] duration-300 ${
    overBrand
      ? 'border-white/25 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
      : 'border-white/60 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_-10px_rgba(67,36,16,0.18)]'
  }`
  const navItem = `rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
    overBrand ? 'text-white/85 hover:bg-white/15 hover:text-white' : 'text-lp-copy hover:bg-lp-tint hover:text-lp-heading'
  }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 sm:px-6 ${
        // On the brand hero the islands float a little lower, so a band of the
        // orange block shows above them — the way NextKin's nav sits inset
        // inside its coloured hero rather than pinned to the very top edge.
        onBrand ? 'pt-8 sm:pt-11' : 'pt-4 sm:pt-5'
      }`}
    >
      {showAppBanner && (
        <div className="fixed bottom-5 right-5 z-[60] hidden w-[320px] sm:block">
          <Link
            href="/download"
            className="group flex items-center gap-3 rounded-2xl border border-line/80 bg-white/95 p-3.5 pr-10 shadow-[0_18px_50px_-12px_rgba(24,16,8,0.28)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Smartphone className="h-5 w-5" />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-[13px] font-semibold leading-tight text-lp-heading">
                The Clienter mobile app is here
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-lp-brand">
                Download it now
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={dismissAppBanner}
            aria-label="Dismiss"
            className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-stone-100 text-stone-500 transition-colors hover:bg-stone-200 hover:text-gray-800"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      <nav className="mx-auto flex max-w-[1340px] items-center justify-between gap-3">
        <Link
          href="/"
          className={`group flex h-[52px] flex-none items-center gap-2.5 pl-2.5 pr-5 ${island}`}
        >
          <Image
            src="/logo.png"
            alt="Clienter logo"
            width={34}
            height={34}
            priority
            className="h-8 w-8 rounded-[10px] ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-105"
          />
          <span
            className={`font-display text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 ${
              overBrand ? 'text-white' : 'text-lp-heading'
            }`}
          >
            Clienter
          </span>
        </Link>

        <div className={`hidden h-[52px] items-center gap-0.5 px-2 lg:flex ${island}`}>
          {NAV_LINKS.map((l) =>
            l.children ? (
              (() => {
                // Wide two-column grid for the big Solutions menu; a compact
                // single column for smaller menus like Tools. The larger panel
                // is right-anchored so it never runs off the viewport edge.
                const wide = l.children.length > 3
                // The big Solutions menu gets a wider three-column grid so it
                // stays short instead of a tall two-column list.
                const xwide = l.children.length > 8
                return (
                  <div key={l.label} className="group relative">
                    <button className={`flex items-center gap-1 ${navItem}`}>
                      {l.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 ${
                          overBrand ? 'text-white/60' : 'text-lp-muted'
                        }`}
                      />
                    </button>
                    <div
                      className={`invisible absolute top-full mt-2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                        xwide
                          ? 'left-1/2 w-[min(60rem,calc(100vw-2rem))] -translate-x-1/2 group-hover:translate-x-[-50%]'
                          : wide
                            ? 'left-1/2 w-[42rem] -translate-x-1/2 group-hover:translate-x-[-50%]'
                            : 'left-1/2 w-80 -translate-x-1/2 group-hover:translate-x-[-50%]'
                      }`}
                    >
                      {/* Invisible hover bridge */}
                      <div className="absolute inset-x-0 -top-4 h-4 bg-transparent" />
                      <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white/95 p-2.5 shadow-[0_24px_60px_-15px_rgba(28,25,23,0.22)] backdrop-blur-xl">
                        <div className="px-3 pb-2 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">
                          {l.label}
                        </div>
                        <div
                          className={
                            xwide
                              ? 'grid grid-cols-3 gap-1'
                              : wide
                                ? 'grid grid-cols-2 gap-1'
                                : 'grid grid-cols-1 gap-1'
                          }
                        >
                          {l.children.map((child) => {
                            const Icon = NAV_ICONS[child.href]
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group/card relative flex items-start gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-stone-50"
                              >
                                {Icon && (
                                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white text-stone-500 shadow-sm transition-all duration-150 group-hover/card:border-orange-200 group-hover/card:bg-orange-50 group-hover/card:text-orange-600">
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1 text-sm font-semibold text-gray-900">
                                    {child.label}
                                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-orange-500 opacity-0 transition-all duration-150 group-hover/card:translate-x-0 group-hover/card:opacity-100" />
                                  </div>
                                  {child.description && (
                                    <div className="mt-0.5 text-xs leading-relaxed text-stone-500">
                                      {child.description}
                                    </div>
                                  )}
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()
            ) : (
              <Link key={l.href} href={l.href} className={navItem}>
                {l.label}
              </Link>
            )
          )}
        </div>

        <div className={`hidden h-[52px] flex-none items-center gap-1 pl-2 pr-2 lg:flex ${island}`}>
          <a
            href={`${APP_URL}/login`}
            className={`${navItem} font-semibold`}
          >
            Sign in
          </a>
          {overBrand ? (
            <a
              href={signupUrl('nav', 'header')}
              className="press inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-lp-heading shadow-[0_12px_34px_-12px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              {PRIMARY_CTA}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <SpotlightButton
              href={signupUrl('nav', 'header')}
              className="px-4 py-2.5 text-sm font-semibold"
              dropClassName="h-8 w-8"
            >
              {PRIMARY_CTA}
              <ArrowRight className="h-3.5 w-3.5" />
            </SpotlightButton>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setMenuOpen((o) => !o)
            setOpenGroup(null)
          }}
          className={`inline-flex h-[52px] w-[52px] flex-none items-center justify-center lg:hidden ${island} ${
            overBrand ? 'text-white' : 'text-lp-heading'
          }`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="animate-fade-in mx-auto mt-2.5 max-w-[1340px] rounded-lp-card border border-[rgba(194,65,12,0.12)] bg-white/95 p-3 shadow-lp-card backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((l) =>
              l.children ? (
                <div key={l.label} className="flex flex-col py-1">
                  <button
                    type="button"
                    onClick={() => setOpenGroup((g) => (g === l.label ? null : l.label))}
                    aria-expanded={openGroup === l.label}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-gray-900 transition-colors hover:bg-stone-50"
                  >
                    {l.label}
                    <ChevronDown
                      className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                        openGroup === l.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openGroup === l.label && (
                    <div className="mt-1 flex flex-col pl-4">
                      {l.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMenuOpen(false)}
                          className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-stone-50 hover:text-gray-900"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-stone-50 hover:text-gray-900"
                >
                  {l.label}
                </Link>
              )
            )}
            <div className="mt-2 flex flex-col gap-2 border-t border-stone-100 pt-3">
              <a
                href={`${APP_URL}/login`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-gray-700 hover:bg-stone-50"
              >
                Sign in
              </a>
              <a
                href={signupUrl('nav', 'header-mobile')}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-orange-500 to-orange-600 px-4 py-3 text-base font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_20px_-6px_rgba(249,115,22,0.7)]"
              >
                {PRIMARY_CTA}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
