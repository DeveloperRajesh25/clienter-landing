import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Home } from 'lucide-react'
import { SiteHeader } from '@/components/marketing/SiteHeader'

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-lp-page font-sans text-lp-heading antialiased">
      <SiteHeader />

      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        {/* Big 404 */}
        <p className="font-display text-8xl font-semibold tracking-tight text-lp-tint2 sm:text-[10rem]">
          404
        </p>

        <div className="-mt-6 sm:-mt-10">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.022em] text-lp-heading sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-lp-copy">
            The page you&apos;re looking for doesn&apos;t exist or was moved.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-lp-brand px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-lp-brandDeep active:scale-95"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/features"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            Explore features
          </Link>
        </div>
      </main>
    </div>
  )
}
