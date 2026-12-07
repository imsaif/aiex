import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LearnShell from '@/components/learn/LearnShell';
import LearnSidebar from '@/components/learn/LearnSidebar';
import { notFound } from 'next/navigation';
import {
  getNewsletterBySlug,
  getNewsletters,
  getAdjacentNewsletters,
} from '@/data/newsletters';
import { prisma } from '@/lib/prisma';
import { computeReadMinutes } from '@/lib/newsletter/products';
import NewsletterDetailClient from './newsletter-detail-client';
import RelatedPatternsForNews from '@/components/PatternIntel/RelatedPatternsForNews';
import type { Newsletter } from '@/types';
import { toWebIssue, type WebIssue } from '@/lib/newsletter/web-issue';
import WebIssueStories from '@/components/news/WebIssueStories';

// The web version of the issue, when the row has stories to build it from.
type NewsletterWithWeb = Newsletter & { webIssue?: WebIssue | null };

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Bumped 3600s → 86400s on 2026-05-23 for compute-cost reduction. Newsletter
// slug content is immutable once published; daily background regen is plenty.
// The publish route calls revalidatePath(`/news/${slug}`) so editorial updates
// don't wait the full 24h.
export const revalidate = 86400; // ISR: revalidate daily
export const dynamicParams = true; // Allow DB-only slugs to render on-demand

async function getNewsletterFromDb(slug: string): Promise<NewsletterWithWeb | undefined> {
  try {
    const draft = await prisma.newsletterDraft.findFirst({
      where: { slug, status: 'published' },
    });

    if (!draft) return undefined;

    return {
      id: draft.id,
      title: draft.title,
      slug: draft.slug,
      summary: draft.summary,
      content: draft.content,
      publishedAt: draft.publishDate.toISOString().split('T')[0],
      published: true,
      // Was: the same two hardcoded tags ('AI Design', 'UX Patterns') on every
      // issue — identical across ~250 issues, rendered as inert spans, absent
      // from the JSON-LD, and wired to no filter. Replaced by this issue's real
      // products, which link back to /news with that filter applied.
      tags: [],
      products: draft.products ?? [],
      readMinutes: draft.readMinutes ?? computeReadMinutes(draft.content),
      type: draft.type === 'weekly' ? 'weekly' : 'daily',
      // Only the derived stories leave the server, never the raw structuredData
      // (it also carries the qa, poll and send records).
      webIssue: toWebIssue(draft.structuredData, draft.type),
    };
  } catch {
    return undefined;
  }
}

export function generateStaticParams() {
  const newsletters = getNewsletters();
  return newsletters.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let newsletter = getNewsletterBySlug(slug);

  // Try database if not in static file
  if (!newsletter) {
    newsletter = await getNewsletterFromDb(slug);
  }

  if (!newsletter) {
    return { title: 'Newsletter Not Found' };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aiuxdesign.guide';
  const ogImageUrl = `${siteUrl}/api/newsletter/og?slug=${newsletter.slug}`;

  return {
    title: `${newsletter.title} | AI UX Newsletter`,
    description: newsletter.summary,
    openGraph: {
      title: newsletter.title,
      description: newsletter.summary,
      type: 'article',
      publishedTime: new Date(newsletter.publishedAt).toISOString(),
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: newsletter.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: newsletter.title,
      description: newsletter.summary,
      images: [ogImageUrl],
    },
    // Self-referencing canonical. News articles are the pages we most want
    // indexed, and they were shipping without one — leaving Google to pick a
    // URL itself whenever a post is reachable via a tracking or query-string
    // variant.
    alternates: { canonical: `${siteUrl}/news/${newsletter.slug}` },
  };
}

export default async function NewsletterPage({ params }: PageProps) {
  const { slug } = await params;
  let newsletter: NewsletterWithWeb | undefined = getNewsletterBySlug(slug);

  // Try database if not in static file
  if (!newsletter) {
    newsletter = await getNewsletterFromDb(slug);
  }

  if (!newsletter) {
    notFound();
  }

  // Redirect to news list if newsletter has no content (quiet day entries)
  if (!newsletter.content || newsletter.content.trim() === '') {
    notFound();
  }

  const { webIssue, ...pageNewsletter } = newsletter;

  // Get adjacent newsletters for navigation (static only for now)
  const { previous, next } = getAdjacentNewsletters(slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: newsletter.title,
    datePublished: new Date(newsletter.publishedAt).toISOString(),
    author: {
      '@type': 'Person',
      name: 'Imran',
      url: 'https://www.aiuxdesign.guide/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AI UX Design Guide',
    },
    description: newsletter.summary || newsletter.title,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.aiuxdesign.guide/news/${newsletter.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Inside the console (2026-10-28). URL, title, metadata and the
          Article JSON-LD are unchanged; only the frame moved. */}
      <Navbar inConsole />
      <LearnShell sidebar={<LearnSidebar active="none" />}>
        {/* Issues with stored stories get the web layout (server-rendered, no
            email HTML shipped to the browser). Older issues keep the email view. */}
        <NewsletterDetailClient
          newsletter={webIssue ? { ...pageNewsletter, content: '' } : pageNewsletter}
          previousNewsletter={previous}
          nextNewsletter={next}
          body={webIssue ? <WebIssueStories issue={webIssue} /> : undefined}
        />
        <RelatedPatternsForNews newsletterId={newsletter.id} />
      </LearnShell>
      <Footer />
    </>
  );
}
