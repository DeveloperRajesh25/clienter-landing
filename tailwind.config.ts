import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'ui-sans-serif', 'sans-serif'],
        // Editorial accent serif for single highlighted words in headlines.
        'serif-display': ['var(--font-serif-display)', 'Georgia', 'ui-serif', 'serif'],
      },
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },

        // ── Semantic design tokens ──────────────────────────────────
        // A warm-neutral foundation so the orange reads as an accent.
        // Change the whole app's mood from here.
        canvas: '#FAFAF8', // app background — soft warm off-white (not clinical #fff)
        surface: '#FFFFFF', // cards/panels lift gently off the canvas
        ink: {
          DEFAULT: '#1C1917', // primary text — warm near-black (stone-900)
          muted: '#78716C', // secondary text (stone-500)
          faint: '#A8A29E', // tertiary / muted (stone-400)
        },
        line: {
          DEFAULT: '#E7E5E4', // borders (stone-200)
          soft: 'rgba(231, 229, 228, 0.6)', // barely-there edges
        },

        // ── Landing editorial palette ───────────────────────────────
        // Warm, art-directed surfaces for the marketing homepage. Light
        // sections sit on bone/cream; dark sections use espresso (a warm
        // near-black, never a cold slate) so the orange stays the only
        // saturated thing on screen.
        bone: '#FFF8F2', // the canvas the landing page already sits on
        cream: '#FAEFE2', // warmer paper — alternating light band
        espresso: {
          DEFAULT: '#17100B', // dark section base — warm near-black
          soft: '#231710', // elevated surface on dark
          line: '#3B291D', // hairline border on dark
          text: '#EFE4D8', // warm bone body text on dark
          muted: '#A08A76', // secondary text on dark
        },
        // ── The "lp" landing system ─────────────────────────────────
        // One flat, calm, high-radius system for the homepage: a brand-tinted
        // near-white page, blocks of saturated brand inset from the viewport
        // edge, and cards whose only edge is a 12%-brand hairline. Ink is a
        // warm near-black; body copy is a warm gray, never a cold stone.
        //
        // The hero/CTA stops are deliberately DEEPER than orange-500: white
        // body copy on orange-500 is 2.80:1 and fails WCAG AA. Everything from
        // `brand` to `brandDeep` clears 4.5:1 for normal-size white text.
        lp: {
          page: '#FDFAF6', // the canvas — warm near-white, barely there
          tint: '#FFF2E7', // palest brand wash — the alternating light block
          tint2: '#FFE8D7', // one step warmer, for nested tiles
          brand: '#C2410C', // the saturated block colour (white = 5.18:1)
          brandDeep: '#8F3410', // top of the hero gradient (white = 7.88:1)
          brandLit: '#F97316', // the lit accent — icons, dots, rules on light
          line: 'rgba(194,65,12,0.14)', // the only card edge there is
          lineStrong: 'rgba(194,65,12,0.32)',
          tile: '#F3EAE2', // hairline inside light tiles
          heading: '#1A1210', // display type — warm near-black
          ink: '#241A15',
          copy: '#6E6058', // body copy — warm gray
          muted: '#9A8C82', // captions, meta
        },

        // Supporting warm tone — the bridge between orange and the neutrals.
        terracotta: {
          300: '#EFA184',
          400: '#E2794A',
          500: '#CE5C36',
          600: '#AE4626',
        },
      },
      fontSize: {
        // ── lp display scale ──────────────────────────────────────
        // Measured off the reference this page is art-directed against:
        // weight 600 (never 800), with tracking that tightens as the size
        // grows. The weight is the whole trick — heavy display type is what
        // made the old page read as shouty rather than designed.
        'lp-xl': ['4.75rem', { lineHeight: '1.07', letterSpacing: '-0.032em' }],
        'lp-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.028em' }],
        'lp-md': ['2.75rem', { lineHeight: '1.12', letterSpacing: '-0.026em' }],
        'lp-sm': ['2.125rem', { lineHeight: '1.16', letterSpacing: '-0.022em' }],
        // Editorial display scale — deliberate hierarchy with optical tracking
        // that tightens as size grows. Used for section headlines below the
        // hero (the hero keeps its own bespoke sizing).
        'display-sm': ['2.5rem', { lineHeight: '1.08', letterSpacing: '-0.022em' }],
        display: ['3.25rem', { lineHeight: '1.04', letterSpacing: '-0.027em' }],
        'display-lg': ['4.25rem', { lineHeight: '1', letterSpacing: '-0.032em' }],
        'display-xl': ['6rem', { lineHeight: '0.94', letterSpacing: '-0.038em' }],
      },
      maxWidth: {
        // A comfortable ~62-character measure for editorial body copy.
        measure: '34rem',
      },
      borderRadius: {
        // The structural signature: every major section is one block with a
        // 40px radius, inset from the viewport edge rather than bleeding to it.
        lp: '2.5rem',
        'lp-card': '1.75rem',
        'lp-tile': '1.25rem',
      },
      boxShadow: {
        // ── lp elevation ──────────────────────────────────────────
        // Cards are defined by a hairline and one very soft, very wide
        // brand-tinted pool of shadow — plus a 1px white inset along the
        // top edge, which is what makes a flat card read as lit.
        'lp-card':
          'inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 2px rgba(67,36,16,0.04), 0 24px 48px -28px rgba(194,65,12,0.28)',
        'lp-panel':
          'inset 0 1px 0 rgba(255,255,255,0.9), 0 14px 30px -18px rgba(194,65,12,0.30)',
        'lp-pill': '0 1px 2px rgba(67,36,16,0.05), 0 8px 24px -10px rgba(67,36,16,0.14)',
        'lp-raise': '0 2px 4px rgba(67,36,16,0.04), 0 34px 70px -24px rgba(194,65,12,0.38)',
        // Soft, warm, barely-there shadows — premium, never harsh.
        soft: '0 1px 2px 0 rgba(28,25,23,0.04), 0 1px 3px 0 rgba(28,25,23,0.05)',
        'soft-md': '0 2px 8px -2px rgba(28,25,23,0.06), 0 6px 20px -4px rgba(28,25,23,0.06)',
        'soft-lg': '0 10px 40px -8px rgba(28,25,23,0.12)',
        // Upward shadow for the fixed mobile bottom nav.
        up: '0 -1px 3px rgba(28,25,23,0.04)',

        // ── Landing elevation scale ──────────────────────────────
        // Warm-tinted and layered (a tight contact shadow + a wide ambient
        // one) so panels feel lit rather than cut out. Never neutral gray.
        'lift-1': '0 1px 2px rgba(67,36,16,0.05), 0 3px 8px -2px rgba(67,36,16,0.05)',
        'lift-2': '0 2px 4px rgba(67,36,16,0.05), 0 10px 24px -6px rgba(67,36,16,0.09)',
        'lift-3': '0 4px 8px rgba(67,36,16,0.05), 0 22px 48px -12px rgba(67,36,16,0.14)',
        'lift-4': '0 8px 16px rgba(67,36,16,0.06), 0 40px 80px -20px rgba(67,36,16,0.20)',
        // Brand glow for the accented surfaces (popular plan, primary CTAs).
        ember: '0 18px 48px -16px rgba(234,88,12,0.45)',
        'ember-lg': '0 30px 80px -24px rgba(234,88,12,0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-22px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(24px, -32px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 18px) scale(0.94)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        // Mobile bottom-sheet / drawer slide-up.
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        // Quick fade for overlays/backdrops.
        'fade-in-fast': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        // A slow light sweep across a surface — used once, on the popular
        // plan, so it reads as a highlight rather than decoration.
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        // Warm ambient drift for the large background glows (parallax's
        // slower cousin — no scroll dependency).
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(0,-18px,0) scale(1.05)' },
        },
        // Tide-like drift for the section wave dividers — a double-width
        // wave tile scrolls one full pattern-width for a seamless, gentle
        // rolling motion (not a fast marquee).
        'wave-x': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'wave-x-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        blob: 'blob 14s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'gradient-pan': 'gradient-pan 6s ease infinite',
        'fade-in': 'fade-in 0.6s ease-out both',
        'slide-up': 'slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in-fast': 'fade-in-fast 0.2s ease-out both',
        sheen: 'sheen 5.5s ease-in-out infinite',
        drift: 'drift 16s ease-in-out infinite',
        'wave-x': 'wave-x 16s linear infinite',
        'wave-x-reverse': 'wave-x-reverse 20s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
