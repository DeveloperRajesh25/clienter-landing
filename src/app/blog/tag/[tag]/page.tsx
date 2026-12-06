import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Tag } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { JsonLd } from '@/components/marketing/JsonLd'
import { breadcrumbSchema, itemListSchema } from '@/lib/structured-data'
import { buildMetadata } from '@/lib/seo/metadata'
import { BLOG_TAGS, TAG_BY_SLUG, postsWithTag, readingMinutes } from '@/lib/content/blog'

export function generateStaticParams() {
  return BLOG_TAGS.map((t) => ({ tag: t.slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: { params: { tag: string } }): Metadata {
  const tag = TAG_BY_SLUG[params.tag]
  if (!tag) return {}
  return buildMetadata({
    title: `${tag.name} — Clienter Blog`,
    description: `Articles tagged “${tag.name}” — practical guides for freelancers and agencies from Clienter.`,
    path: `/blog/tag/${tag.slug}`,
    // noindex (follow). 11 tag archives and 3 category archives across 5 posts
    // are thin by arithmetic: most list one or two articles and add no text of
    // their own, and Google's helpful-content signal is site-wide, so a pile of
    // near-empty archives drags on the pages that do deserve to rank. They stay
    // crawlable and keep passing link equity to the posts; they are out of the
    // sitemap (see lib/seo/routes.ts). Revisit once a category holds ~8 posts.
    noindex: true,
  })
}

export default function TagPage({ params }: { params: { tag: string } }) {
  const tag = TAG_BY_SLUG[params.tag]
  if (!tag) notFound()
  const posts = postsWithTag(tag.slug)

  return (
    <PageShell>
      <JsonLd
        data={[
          itemListSchema(posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })), tag.name),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: tag.name, path: `/blog/tag/${tag.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={
          <>
            <Tag className="h-4 w-4" /> Tag
          </>
        }
        title={tag.name}
        subtitle={`Everything we've written about ${tag.name.toLowerCase()} for freelancers and agencies.`}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
          { name: tag.name, href: `/blog/tag/${tag.slug}` },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 60}>
                <Link href={`/blog/${p.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col p-5" dots={false}>
                    <span className="text-[13px] font-semibold text-lp-brand">{p.category}</span>
                    <span className="mt-2 flex items-start justify-between gap-2">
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
