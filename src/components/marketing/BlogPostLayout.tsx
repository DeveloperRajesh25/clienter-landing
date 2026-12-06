import Link from 'next/link'
import { ArrowUpRight, Clock, Calendar, ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/marketing/PageShell'
import { CtaSection } from '@/components/marketing/CtaSection'
import { Faq } from '@/components/landing/Faq'
import { Band, Title, Card } from '@/components/landing/lp'
import { Reveal } from '@/components/landing/Reveal'
import { PreferredSourceLink } from '@/components/marketing/PreferredSourceLink'
import { JsonLd } from '@/components/marketing/JsonLd'
import { BlogContent } from '@/components/marketing/BlogContent'
import { articleSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { FOUNDER } from '@/lib/site'
import type { BlogPost } from '@/lib/content/blog/_type'

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${d} ${months[(m ?? 1) - 1]} ${y}`
}

/** Renders one blog post: hero, TOC, body, FAQ, related posts. */
export function BlogPostLayout({
  post,
  minutes,
  related,
}: {
  post: BlogPost
  minutes: number
  related: BlogPost[]
}) {
  const toc = post.body.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2')

  return (
    <PageShell>
      {post.draft && (
        <div className="border-b border-amber-300/70 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
          <strong className="font-semibold">Draft — not published.</strong> This post is here to be
          reviewed. It is marked noindex, is not in the sitemap, and is not linked from the blog or
          anywhere else on the site.
        </div>
      )}
      <JsonLd
        data={[
          articleSchema({
            headline: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            authorName: post.author,
          }),
          faqSchema(post.faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.category, path: `/blog/category/${post.categorySlug}` },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      {/* Header */}
      <header className="pt-28 sm:pt-36">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-lp-muted">
            <Link href="/blog" className="hover:text-lp-brand">Blog</Link>
            <span className="text-lp-muted/50">/</span>
            <Link href={`/blog/category/${post.categorySlug}`} className="hover:text-lp-brand">{post.category}</Link>
          </nav>
          <Title as="h1" size="md" className="mt-5">
            {post.title}
          </Title>
          <p className="mt-5 text-lg leading-relaxed text-lp-copy">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-lp-muted">
            <span className="font-medium text-lp-ink">{post.author}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-lp-brandLit" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-lp-brandLit" />
              {minutes} min read
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Table of contents */}
        {toc.length > 2 && (
          <nav className="lp-card mb-10 p-5">
            <p className="font-display text-sm font-semibold text-lp-heading">On this page</p>
            <ul className="mt-3 space-y-2">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-[15px] text-lp-copy transition-colors hover:text-lp-brand">
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Intro */}
        <p className="text-xl font-medium leading-relaxed text-lp-ink">{post.intro}</p>

        {/* Body */}
        <div className="mt-8">
          <BlogContent blocks={post.body} />
        </div>

        {/* Inline CTA */}
        <div className="my-12 rounded-lp-card border border-lp-line bg-lp-tint p-7 text-center">
          <h2 className="font-display text-xl font-semibold text-lp-heading">Run your freelance business in one place</h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-lp-copy">
            Clienter brings clients, projects, invoices, and payments together — free to start.
          </p>
          <Link
            href="/pricing"
            className="press mt-5 inline-flex items-center gap-2 rounded-full bg-lp-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lp-brandDeep"
          >
            See pricing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Author box */}
        <div className="lp-card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-lp-brandLit font-display text-lg font-semibold text-white">
            {post.author.charAt(0)}
          </div>
          <div>
            <p className="font-display font-semibold text-lp-heading">{post.author}</p>
            <p className="text-sm text-lp-muted">{FOUNDER.role}</p>
          </div>
        </div>

        {/* FAQ */}
        {post.faqs.length > 0 && (
          <section className="mt-14">
            <Title size="md">Frequently asked questions</Title>
            <div className="mt-6">
              <Faq items={post.faqs} />
            </div>
          </section>
        )}

        {/* Google Preferred Sources — after the reader has finished the article. */}
        <aside className="lp-card mt-14 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-lp-copy">
            <span className="font-semibold text-lp-heading">Found this useful?</span> Pick Clienter as a
            preferred source and Google shows you more of our guides in Top Stories.
          </p>
          <PreferredSourceLink className="shrink-0 self-start sm:self-auto" />
        </aside>

        {/* Related links */}
        {post.related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-sm font-semibold text-lp-heading">Related in Clienter</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {post.related.map((r) => (
                <Link key={r.href} href={r.href} className="group block h-full">
                  <Card className="h-full p-4" dots={false}>
                    <span className="font-display text-sm font-semibold text-lp-heading group-hover:text-lp-brand">{r.label}</span>
                    <span className="mt-1 block text-xs text-lp-copy">{r.desc}</span>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <Band tone="tint" className="py-16 sm:py-24">
          <div className="px-6 sm:px-10 lg:px-16">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Title size="md">Keep reading</Title>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70}>
                  <Link href={`/blog/${p.slug}`} className="group block h-full">
                    <Card className="h-full p-5">
                      <span className="inline-flex w-fit items-center rounded-full bg-lp-tint px-2.5 py-0.5 text-[11px] font-semibold text-lp-brand ring-1 ring-inset ring-[rgba(194,65,12,0.12)]">
                        {p.category}
                      </span>
                      <span className="mt-3 flex items-start justify-between gap-2">
                        <span className="font-display text-base font-semibold leading-snug text-lp-heading">{p.title}</span>
                        <ArrowUpRight className="h-4 w-4 flex-none text-lp-muted/60 transition-colors group-hover:text-lp-brand" />
                      </span>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Band>
      )}

      <CtaSection
        title="Put this into practice in one workspace"
        subtitle="Create your free Clienter account and bring leads, quotes, projects and invoices together."
        medium="blog"
        campaign={`blog-${post.slug}`}
      />
    </PageShell>
  )
}
