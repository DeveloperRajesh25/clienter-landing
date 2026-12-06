'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/landing/Reveal'
import { Eyebrow } from './Eyebrow'
import { Title, Accent, Lede } from './Heading'
import { Layers } from 'lucide-react'

/* ══════════════════════════════════════════════════════════════════════════
   STACK → CLIENTER   (the #problem section)

   Shows, rather than tells, what Clienter does: the scattered apps a freelancer
   juggles today sit on the left, thread through a single Clienter hub, and come
   out the right as the six things the hub actually manages. The copy that used
   to carry this (two "old way / new way" ledgers) is gone; the diagram is the
   argument.

   How it holds together:
   - One coordinate system. The SVG `viewBox` and the absolutely-positioned
     tiles share the box 1:1 (the stage is aspect-locked to the viewBox ratio,
     and `preserveAspectRatio` scales x and y equally), so a path that ends at
     (x, y) meets the tile centered at that same (x, y). Nothing drifts apart.
   - Motion lives on the compositor. Pointer position is written to CSS custom
     properties on the stage (a few px of parallax on the
     whole node+line layer together; the old cursor-following glow is gone) — React never
     re-renders on mousemove. Traveling pulses are a CSS `stroke-dashoffset`
     animation. All of it is cut under `prefers-reduced-motion` in globals.css.
   - Hover means something. Hovering a tool lights only the paths and modules it
     actually feeds (WhatsApp → Leads + Clients; Excel → Invoices + Payments),
     so the relationship reads, it isn't decoration.

   One saturated colour rule still holds: the logos bring their own brand
   colours, but every line, pulse and glow here is orange.
   ══════════════════════════════════════════════════════════════════════════ */

// ── The scattered stack, left column ────────────────────────────────────────
// `feeds` lists which modules (by id) each tool maps to, so a hover can light
// the right half of the diagram.
type Tool = {
  id: string
  name: string
  src: string
  // position in viewBox units
  x: number
  y: number
  feeds: string[]
}

const TOOLS: Tool[] = [
  { id: 'whatsapp', name: 'WhatsApp', src: '/WhatsApp.svg.webp', x: 150, y: 62, feeds: ['leads', 'clients'] },
  { id: 'gmail', name: 'Gmail', src: '/mail logo.png', x: 92, y: 158, feeds: ['leads', 'invoices'] },
  { id: 'sheets', name: 'Google Sheets', src: '/google sheets logo.webp', x: 60, y: 258, feeds: ['clients', 'projects'] },
  { id: 'excel', name: 'Excel', src: '/Microsoft_Office_Excel_(2019–2025).svg.webp', x: 58, y: 360, feeds: ['invoices', 'payments'] },
  { id: 'calendar', name: 'Google Calendar', src: '/Google_Calendar_icon_(2020).svg.webp', x: 72, y: 460, feeds: ['projects'] },
  { id: 'notion', name: 'Notion', src: '/Notion_app_logo.png', x: 128, y: 552, feeds: ['projects', 'portal'] },
  { id: 'phone', name: 'Phone calls', src: '/pngtree-phone-icon-in-circle-shape-png-image_18386322.webp', x: 236, y: 580, feeds: ['leads', 'clients'] },
]

// ── What Clienter manages, right column ─────────────────────────────────────
type Module = { id: string; label: string; y: number }

const MODULES: Module[] = [
  { id: 'leads', label: 'Leads', y: 96 },
  { id: 'clients', label: 'Clients', y: 182 },
  { id: 'projects', label: 'Projects', y: 268 },
  { id: 'invoices', label: 'Invoices', y: 354 },
  { id: 'payments', label: 'Payments', y: 440 },
  { id: 'portal', label: 'Client portal', y: 526 },
]

// Shared geometry (viewBox units).
const VB = { w: 1000, h: 620 }
const HUB = { x: 520, y: 310 } // hub centre
const HUB_IN = { x: 432, y: 310 } // where tool paths land (hub left edge)
const HUB_OUT = { x: 608, y: 310 } // where module paths leave (hub right edge)
const MOD_X = 828 // where module paths end (chip left edge)

/** A smooth horizontal S-curve between two points. */
function curve(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.55
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
}

const pct = (v: number, total: number) => `${(v / total) * 100}%`

export function StackConverge() {
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()
  const [active, setActive] = useState<string | null>(null)

  // Pointer → CSS vars (warm pool + a little parallax), rAF-throttled, desktop
  // + fine-pointer + motion-allowed only. Never triggers a React render.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const okMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || !okMotion) return

    const onMove = (e: PointerEvent) => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = undefined
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        // parallax: a few px, centred, applied to the whole node+line layer
        el.style.setProperty('--px', `${((x - 0.5) * 16).toFixed(2)}px`)
        el.style.setProperty('--py', `${((y - 0.5) * 12).toFixed(2)}px`)
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const isToolOn = (t: Tool) => active === t.id || (active != null && t.feeds.includes(active))
  const isModOn = (m: Module) =>
    active === m.id || (active != null && TOOLS.some((t) => t.id === active && t.feeds.includes(m.id)))
  const isToolPathOn = (t: Tool) => active === t.id || (active != null && t.feeds.includes(active))
  const isModPathOn = (m: Module) =>
    active === m.id || (active != null && TOOLS.some((t) => t.id === active && t.feeds.includes(m.id)))

  return (
    <div>
      {/* Heading — minimised. The diagram does the explaining. */}
      <div className="mx-auto max-w-[1040px] text-center">
        <Reveal>
          <Eyebrow icon={Layers}>One app instead of ten tabs</Eyebrow>
        </Reveal>
        <Reveal variant="mask" delay={90}>
          <Title size="lg" className="mt-4">
            Ten apps in. <Accent>One</Accent> Clienter out.
          </Title>
        </Reveal>
        <Reveal delay={170}>
          <Lede className="mx-auto mt-3 !max-w-[78ch] text-center">
            Every scattered tool you juggle today, threaded into one workspace that runs leads,
            clients, projects, invoices, payments and your client portal.
          </Lede>
        </Reveal>
      </div>

      {/* ── Desktop / tablet: the live diagram ───────────────────────────── */}
      <Reveal delay={120}>
        <div
          ref={stageRef}
          className="sc-stage relative mx-auto mt-8 hidden w-full max-w-[1020px] lg:block"
          style={{ aspectRatio: `${VB.w} / ${VB.h}` }}
          onMouseLeave={() => setActive(null)}
        >
          {/* node + line layer: everything that must move together lives here */}
          <div className="sc-layer absolute inset-0">
            {/* connectors */}
            <svg
              aria-hidden
              viewBox={`0 0 ${VB.w} ${VB.h}`}
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="sc-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#C2410C" stopOpacity="0.55" />
                </linearGradient>
              </defs>

              {/* tools → hub */}
              {TOOLS.map((t, i) => {
                const d = curve(t.x, t.y, HUB_IN.x, HUB_IN.y)
                const on = isToolPathOn(t)
                return (
                  <g key={`tp-${t.id}`} className={on ? 'sc-path--on' : active ? 'sc-path--dim' : ''}>
                    <path d={d} className="sc-wire" />
                    <path d={d} className="sc-pulse" style={{ animationDelay: `${i * 0.34}s` }} />
                  </g>
                )
              })}

              {/* hub → modules */}
              {MODULES.map((m, i) => {
                const d = curve(HUB_OUT.x, HUB_OUT.y, MOD_X, m.y)
                const on = isModPathOn(m)
                return (
                  <g key={`mp-${m.id}`} className={on ? 'sc-path--on' : active ? 'sc-path--dim' : ''}>
                    <path d={d} className="sc-wire" />
                    <path
                      d={d}
                      className="sc-pulse sc-pulse--out"
                      style={{ animationDelay: `${i * 0.37 + 0.18}s` }}
                    />
                  </g>
                )
              })}
            </svg>

            {/* tool tiles */}
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-label={t.name}
                onMouseEnter={() => setActive(t.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(t.id)}
                onBlur={() => setActive(null)}
                className={`sc-tool ${isToolOn(t) ? 'sc-tool--on' : active ? 'sc-tool--dim' : ''}`}
                style={{ left: pct(t.x, VB.w), top: pct(t.y, VB.h) }}
              >
                <Image src={t.src} alt="" width={40} height={40} className="sc-tool-img" />
              </button>
            ))}

            {/* the hub */}
            <div
              className="sc-hub"
              style={{ left: pct(HUB.x, VB.w), top: pct(HUB.y, VB.h) }}
            >
              <span aria-hidden className="sc-hub-ring" />
              <span aria-hidden className="sc-hub-ring sc-hub-ring--2" />
              <div className="sc-hub-core">
                <Image src="/logo.png" alt="Clienter" width={46} height={46} className="h-auto w-[46px]" />
                <span className="sc-hub-name">Clienter</span>
              </div>
            </div>

            {/* module chips */}
            {MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                onMouseEnter={() => setActive(m.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(m.id)}
                onBlur={() => setActive(null)}
                className={`sc-mod ${isModOn(m) ? 'sc-mod--on' : active ? 'sc-mod--dim' : ''}`}
                style={{ left: pct(MOD_X + 6, VB.w), top: pct(m.y, VB.h) }}
              >
                <span className="sc-mod-dot" aria-hidden />
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── Mobile: a clean, stacked version (no SVG spaghetti) ───────────── */}
      <div className="mx-auto mt-12 max-w-[360px] lg:hidden">
        <p className="text-center text-[14px] font-semibold text-lp-copy">
          The apps you juggle today
        </p>
        <div className="mt-5 grid grid-cols-4 gap-3">
          {TOOLS.map((t) => (
            <div
              key={t.id}
              className="flex aspect-square items-center justify-center rounded-2xl border border-lp-line bg-white p-2.5 shadow-lp-pill"
            >
              <Image src={t.src} alt={t.name} width={34} height={34} className="h-8 w-8 object-contain" />
            </div>
          ))}
          <div className="flex aspect-square items-center justify-center rounded-2xl border border-dashed border-lp-lineStrong bg-lp-tint2 text-[12px] font-semibold text-lp-brand">
            + more
          </div>
        </div>

        {/* connector */}
        <div className="relative mx-auto my-6 flex h-14 w-px justify-center bg-gradient-to-b from-lp-lineStrong to-transparent">
          <span className="sc-chevron absolute -bottom-1 h-3 w-3 rotate-45 border-b-2 border-r-2 border-lp-brandLit" />
        </div>

        {/* hub — white, matching the desktop hub so the orange logo stays legible */}
        <div className="mx-auto flex w-max items-center gap-3 rounded-full border border-lp-line bg-white px-6 py-3.5 text-lp-heading shadow-lp-raise">
          <Image src="/logo.png" alt="Clienter" width={28} height={28} className="h-7 w-7" />
          <span className="font-display text-lg font-semibold">Clienter</span>
        </div>

        <div className="relative mx-auto my-6 h-10 w-px bg-gradient-to-b from-lp-lineStrong to-transparent" />

        <p className="text-center text-[14px] font-semibold text-lp-copy">
          All managed in one place
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {MODULES.map((m) => (
            <span
              key={m.id}
              className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-white px-4 py-2.5 text-[14px] font-semibold text-lp-ink shadow-lp-pill"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lp-brandLit" />
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
