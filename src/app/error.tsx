'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Home, RotateCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-lp-page px-4 text-center font-sans text-lp-heading antialiased">
      <p className="font-display text-2xl font-semibold tracking-[-0.022em] text-lp-heading sm:text-3xl">
        Something went wrong
      </p>
      <p className="max-w-sm text-sm text-lp-copy">
        That&apos;s on us. Try again, or head back home — nothing on your end was lost.
      </p>

      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-lp-brand px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-lp-brandDeep active:scale-95"
        >
          <RotateCcw className="h-4 w-4" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-lp-heading ring-1 ring-inset ring-[rgba(194,65,12,0.14)] transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <Home className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </div>
  )
}
