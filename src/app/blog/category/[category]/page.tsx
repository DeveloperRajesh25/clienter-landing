import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, FolderOpen } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, itemListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/seo/metadata'
import {
  BLOG_CATEGORIES,
  CATEGORY_BY_SLUG,
  postsInCategory,
  readingMinutes,
  isIndexableCategory,
} from '@/lib/content/blog'

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const category = CATEGORY_BY_SLUG[params.category]
  if (!category) return {}
  return buildMetadata({
    title: `${category.name} — Clienter Blog`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
    // Indexable only once the archive is substantial. A category listing one or
    // two articles and no copy of its own is thin by arithmetic, and Google's
    // helpful-content signal is site-wide, so a pile of near-empty archives
    // drags on the pages that do deserve to rank. Thin ones stay crawlable and
    // keep passing link equity to the posts, they are simply noindex and out of
    // the sitemap. The threshold here and the one in lib/seo/routes.ts must
    // match — see INDEXABLE_CATEGORY_MIN_POSTS, which is the single source.
    noindex: !isIndexableCategory(category.slug),
  })
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = CATEGORY_BY_SLUG[params.category]
  if (!category) notFound()
  const posts = postsInCategory(category.slug)

  return (
    <PageShell>
      <JsonLd
        data={[
          itemListSchema(posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })), category.name),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: category.name, path: `/blog/category/${category.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <FolderOpen className="h-4 w-4" /> Category
          </>
        }
        title={category.name}
        subtitle={category.description}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
          { name: category.name, href: `/blog/category/${category.slug}` },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 60}>
                <Link href={`/blog/${p.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col p-5" dots={false}>
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-display text-base font-semibold leading-snug text-lp-heading">{p.title}</span>
                      <ArrowUpRight className="h-4 w-4 flex-none text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-lp-copy">{p.description}</span>
                    <span className="mt-3 text-xs text-lp-muted">{readingMinutes(p)} min read</span>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Run your freelance business without the chaos" subtitle="Start free with Clienter today." />
    </PageShell>
  )
}
