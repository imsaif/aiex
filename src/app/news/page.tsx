import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LearnShell from '@/components/learn/LearnShell';
import LearnSidebar from '@/components/learn/LearnSidebar';
import { getNewsletters, getAllTags } from '@/data/newsletters';
import { prisma } from '@/lib/prisma';
import { productsForIssue, computeReadMinutes } from '@/lib/newsletter/products';
import NewsClient from './news-client';
import { siteConfig } from '@/config/seo';
import type { Newsletter } from '@/types';

export const metadata: Metadata = {
  title: 'AI UX News | Daily Updates on ChatGPT, Claude, Cursor & AI Design',
  description:
    'Track what\'s happening in AI products daily. UX-focused updates on ChatGPT, Claude, Gemini, Cursor and more — filtered for what designers need to know.',
  openGraph: {
    title: 'AI UX News | Daily Updates on ChatGPT, Claude, Cursor & AI Design',
    description:
      'Track what\'s happening in AI products daily. UX-focused updates on ChatGPT, Claude, Gemini, Cursor and more.',
    type: 'website',
    images: [{ url: '/api/og/page?slug=news', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: `${siteConfig.url}/news`,
    // Feed autodiscovery. Without this the RSS route exists but nothing points
    // at it, so readers and crawlers can only find it if told the URL by hand.
    types: {
      'application/rss+xml': [{ url: '/news/rss.xml', title: 'AI UX News' }],
    },
  },
};

// ISR with a long TTL + on-demand revalidatePath('/news') in publish/route.ts.
// Bumped 60s → 3600s on 2026-05-23: a 60s TTL meant ISR regen fired every minute
// on any active page, which kept the Neon compute permanently awake and blew the
// 100 CU-hr free tier within the month. Publishing via the admin route still
// triggers immediate revalidation, so editorial updates don't wait the full hour.
export const revalidate = 3600;

async function getPublishedDrafts(): Promise<Newsletter[]> {
  try {
    // Project only the columns the list view renders. `structuredData`
    // (~6KB JSON per row) and `sources`/`createdAt`/`updatedAt` aren't
    // used on /news — without an explicit `select`, Prisma streams them all
    // and the page took 800-1700ms cold. Cap at 60 rows since older
    // newsletters drop off the list anyway and the user can drill into a
    // specific slug if needed.
    //
    // `content` is deliberately NOT selected: the list only ever needed it to
    // count words for "N min read" and to spot empty quiet-day entries, but it
    // is the single heaviest column here (~18KB/row, ~1MB across these 60 rows
    // — three times the structuredData it was avoiding). Both facts are now
    // precomputed into `readMinutes` at write time. Re-adding `content` here
    // would undo the largest saving on this query.
    const drafts = await prisma.newsletterDraft.findMany({
      where: { status: 'published' },
      select: {
        id: true,
        title: true,
        slug: true,
        summary: true,
        publishDate: true,
        type: true,
        products: true,
        readMinutes: true,
      },
      orderBy: { publishDate: 'desc' },
      take: 60,
    });

    return drafts.map((draft) => ({
      id: draft.id,
      title: draft.title,
      slug: draft.slug,
      summary: draft.summary,
      publishedAt: draft.publishDate.toISOString().split('T')[0],
      published: true,
      tags: [], // Auto-generated newsletters don't have curated tags
      type: (draft.type as 'daily' | 'weekly') || 'daily',
      products: draft.products ?? [],
      // Rows predating the backfill have null; treat as 0 so they render inline
      // rather than claiming a bogus reading time.
      readMinutes: draft.readMinutes ?? 0,
    }));
  } catch (error) {
    // Do NOT swallow + return []. ISR (`revalidate = 60`) caches whatever this
    // function returns; on transient Prisma/Neon failures the empty array
    // becomes the cached page, leaving /news showing only the two static
    // fallback newsletters until the next successful revalidation. Re-throwing
    // makes Next.js keep serving the last-known-good prerender instead of
    // overwriting it with degraded content. See CLAUDE.md → Known Issues →
    // "News page silently falls back to static newsletters" for the incident
    // history.
    console.error('[News] CRITICAL: Failed to fetch published drafts. Re-throwing so ISR keeps the last-good cache.', error);
    throw error;
  }
}

// Total stories ever published, for the /news hero. One scalar computed in
// Postgres, so the list query still never ships structuredData. A failure just
// hides the tile (null); it must not take the page down.
async function getTotalStories(): Promise<number | null> {
  try {
    const rows = await prisma.$queryRaw<Array<{ total: bigint | null }>>`
      SELECT SUM(jsonb_array_length("structuredData"->'items'))::bigint AS total
      FROM "NewsletterDraft"
      WHERE status = 'published' AND jsonb_typeof("structuredData"->'items') = 'array'`;
    const total = rows[0]?.total;
    return total == null ? null : Number(total);
  } catch (error) {
    console.error('[News] Story count failed; hiding the tile.', error);
    return null;
  }
}

export default async function NewsPage() {
  // Get newsletters from static file
  const staticNewsletters = getNewsletters();

  // Get published drafts from database
  const [dbNewsletters, totalStories] = await Promise.all([getPublishedDrafts(), getTotalStories()]);

  // Invariant: the cron has been publishing 1+ newsletter/day for months, so a
  // successful query returning ZERO rows means something is wrong — schema
  // drift, wrong DATABASE_URL, a connection pool that returned an empty result
  // without throwing, etc. Render-with-just-static (the 2 Dec 2025 fallback
  // items) is a footgun: it looks superficially fine but hides the failure.
  // Throw here so ISR keeps the last-known-good prerender and the error
  // surfaces in Vercel logs. Skip the assertion only in true local dev
  // (no Vercel env set) so a missing local DATABASE_URL doesn't block work.
  if (dbNewsletters.length === 0 && process.env.VERCEL_ENV) {
    throw new Error(
      '[News] CRITICAL: getPublishedDrafts() returned 0 rows in a Vercel env. ' +
      'Aborting render so ISR keeps the last-good cache. Check Prisma/Neon connectivity, ' +
      'schema, and DATABASE_URL. See CLAUDE.md → Known Issues → /news static-fallback.'
    );
  }

  // Merge and deduplicate (prefer static file if slug exists in both)
  const staticSlugs = new Set(staticNewsletters.map((n) => n.slug));
  const uniqueDbNewsletters = dbNewsletters.filter((n) => !staticSlugs.has(n.slug));

  // The two static fallback newsletters live in a TS file, not the DB, so they
  // have no precomputed columns — tag them here from the fields they do have.
  // DB rows already carry `products`/`readMinutes` and must not be recomputed:
  // theirs were derived from structuredData, which isn't available on this page.
  const staticTagged = staticNewsletters.map((n) => ({
    ...n,
    products: productsForIssue(n.title, n.summary, undefined),
    readMinutes: computeReadMinutes(n.content),
  }));

  // Combine and sort by date (newest first)
  const allNewsletters = [...staticTagged, ...uniqueDbNewsletters]
    .sort((a, b) => {
      const dateA = new Date(a.publishedAt);
      const dateB = new Date(b.publishedAt);
      return dateB.getTime() - dateA.getTime();
    });

  const tags = getAllTags();

  const newsPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AI UX News',
    description: 'Daily AI product updates for designers',
    url: 'https://www.aiuxdesign.guide/news',
    publisher: {
      '@type': 'Organization',
      name: 'AI UX Design Guide',
      url: 'https://www.aiuxdesign.guide',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsPageSchema) }}
      />
      {/* Inside the console (2026-10-28), like every other section. URLs,
          titles, metadata and JSON-LD are unchanged; only the frame moved. */}
      <Navbar inConsole />
      <LearnShell sidebar={<LearnSidebar active="none" />}>
        <NewsClient initialNewsletters={allNewsletters} availableTags={tags} totalStories={totalStories} />
      </LearnShell>
      <Footer />
    </>
  );
}
