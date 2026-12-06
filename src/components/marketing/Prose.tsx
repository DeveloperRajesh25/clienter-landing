/**
 * Readable long-form text container for legal/policy pages, on the `lp` system.
 * Applies consistent typography to headings, paragraphs, lists, and links
 * without needing the Tailwind typography plugin. Warm ink/copy tones, weight-600
 * headings, brand links — no cold grays.
 */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        mx-auto max-w-3xl px-5 sm:px-6 lg:px-8
        [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-lp-heading
        [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-lp-heading
        [&_p]:mt-4 [&_p]:leading-[1.7] [&_p]:text-lp-copy
        [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-lp-copy
        [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:text-lp-copy
        [&_li]:leading-[1.7]
        [&_a]:font-medium [&_a]:text-lp-brand [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-lp-brandDeep
        [&_strong]:font-semibold [&_strong]:text-lp-heading
        [&_code]:rounded [&_code]:bg-lp-tint [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-lp-ink
        [&_.table-wrap]:mt-6 [&_.table-wrap]:overflow-x-auto [&_.table-wrap]:rounded-xl [&_.table-wrap]:border [&_.table-wrap]:border-lp-line
        [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm
        [&_thead]:bg-lp-tint
        [&_th]:border-b [&_th]:border-lp-line [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-lp-heading [&_th]:align-top
        [&_td]:border-b [&_td]:border-lp-line [&_td]:px-4 [&_td]:py-3 [&_td]:text-lp-copy [&_td]:align-top
        [&_tbody_tr:last-child_td]:border-b-0
      "
    >
      {children}
    </div>
  )
}
