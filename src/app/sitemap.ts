import { MetadataRoute } from 'next';
import { patterns } from '@/data/patterns';
import categories from '@/data/categories';
import { guides } from '@/data/guides';
import { getAllLessonParams } from '@/lib/guides/lesson-urls';
import { courseStudies } from '@/data/course-studies';
import { siteConfig } from '@/config/seo';
import { getNewsletters } from '@/data/newsletters';
import { EVENTS } from '@/data/events';
import { prisma } from '@/lib/prisma';

async function getPublishedNewsSlugs(): Promise<Array<{ slug: string; publishDate: Date }>> {
  try {
    const drafts = await prisma.newsletterDraft.findMany({
      // Quiet-day entries are published but have no body. Their detail page
      // calls notFound(), so advertising them here hands Search Console a 404
      // on a URL we submitted. `readMinutes > 0` is the same signal /news uses
      // to render them inline without a link (see news-client.tsx).
      where: { status: 'published', readMinutes: { gt: 0 } },
      select: { slug: true, publishDate: true },
      orderBy: { publishDate: 'desc' },
      // Was 200, which was silently truncating: the site passed 200 published
      // posts, so the oldest ones dropped out of the sitemap entirely. The
      // sitemap spec allows 50,000 URLs and this query selects two small
      // columns, so the cap only needs to be well clear of the daily cadence.
      take: 5000,
    });
    return drafts;
  } catch {
    // Sitemap must still build if DB is unreachable; static newsletters cover the gap.
    return [];
  }
}

// Regenerate hourly. Without this the sitemap is prerendered once at build and
// served from cache indefinitely, so a daily /news post could sit ~16h before
// appearing in the sitemap (observed 2026-09-11). One DB query per hour is well
// inside the Neon budget that forced /news off its 60s TTL.
// Publishing also fires revalidatePath('/sitemap.xml') for immediate pickup.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Static pages with fixed priority and change frequency
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/skills`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    // /privacy and /terms removed — noindexed thin utility pages, frees crawl budget
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      // Patterns index — top of the patterns URL tree
      url: `${baseUrl}/patterns`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      // Guides index
      url: `${baseUrl}/guides`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/prompts`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/toolkit`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/agent-readability-audit-kit`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      // Done-for-you audit service (commercial landing page)
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      // Paid 1:1 session (commercial landing page). /call/booked is deliberately
      // absent — it sits behind payment and is marked noindex.
      url: `${baseUrl}/call`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    // Paid events. Each /events/<slug>/booked is absent for the same reason as
    // /call/booked: it sits behind payment and is marked noindex.
    ...EVENTS.map((e) => ({
      url: `${baseUrl}/events/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/handbook`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/accessibility-checklist-for-ai-designs`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ai-evals-checklist`,
      lastModified: new Date('2026-10-29'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/agentic-ux-checklist`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // /search excluded — blocked in robots.txt
    // /audit excluded — carries robots: { index: false } as a funnel entry point
    // /prompts/[slug] excluded — one URL per pattern slug, near-duplicate of the
    //   pattern page; adding 38 thin URLs works against the open
    //   "discovered - not indexed" backlog (see .claude/rules/seo.md)
    // /aiuxdesign.gist.design removed — static file, not an indexable page
  ];

  // Per-pattern lastModified — prefer dateModified, fall back to datePublished.
  // Previously every pattern URL got `new Date()` on each build, producing a
  // bogus daily freshness signal Google may discount on a young domain.
  const patternLastModified = (pattern: typeof patterns[number]): Date => {
    const raw = pattern.dateModified || pattern.datePublished;
    if (!raw) return new Date(0); // epoch — flags missing date so it's noticeable in audits
    const d = new Date(raw);
    return isNaN(d.getTime()) ? new Date(0) : d;
  };

  // Category lastModified is the most-recent dateModified across its patterns,
  // so categories age with their content rather than always reading "today".
  // pattern.category is the human-readable title; categories[i].title matches.
  const categoryLastModified = (categoryTitle: string): Date => {
    const dates = patterns
      .filter((p) => p.category === categoryTitle)
      .map(patternLastModified)
      .filter((d) => d.getTime() > 0);
    if (dates.length === 0) return new Date();
    return new Date(Math.max(...dates.map((d) => d.getTime())));
  };

  // Pattern category index pages - 8 categories at /patterns/category/[slug]
  const patternCategoryPages: MetadataRoute.Sitemap = categories.map(
    (category) => ({
      url: `${baseUrl}/patterns/category/${category.slug}`,
      lastModified: categoryLastModified(category.title),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })
  );

  // Pattern pages - 38 AI design patterns
  const patternPages: MetadataRoute.Sitemap = patterns.map((pattern) => ({
    url: `${baseUrl}/patterns/${pattern.slug}`,
    lastModified: patternLastModified(pattern),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // Guide course overview pages (5 courses)
  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.lastUpdatedDate || guide.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Individual lesson pages — one URL per lesson across all courses (~66 pages)
  // Each lesson is indexable long-form content; this is where the guides SEO
  // traffic actually lives. Priority matches course overviews since lessons are
  // the primary entry points for tutorial search queries.
  const lessonPages: MetadataRoute.Sitemap = getAllLessonParams().map(
    ({ course, lesson }) => {
      const guide = guides.find((g) => g.slug === course);
      return {
        url: `${baseUrl}/guides/${course}/${lesson}`,
        lastModified: new Date(guide?.lastUpdatedDate || guide?.publishedDate || new Date()),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      };
    }
  );

  // Course companion studies (src/data/course-studies.ts): one article per
  // course, at /guides/<course>/<slug>, not part of the lesson list.
  const studyPages: MetadataRoute.Sitemap = courseStudies.map((s) => ({
    url: `${baseUrl}/guides/${s.courseSlug}/${s.slug}`,
    lastModified: new Date(s.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // News article pages — merge DB-published drafts with static newsletters,
  // mirroring /news/page.tsx (static slug wins on collision).
  const staticNews = getNewsletters();
  const staticNewsSlugs = new Set(staticNews.map((n) => n.slug));
  const dbNews = await getPublishedNewsSlugs();

  const newsPages: MetadataRoute.Sitemap = [
    ...staticNews.map((n) => ({
      url: `${baseUrl}/news/${n.slug}`,
      lastModified: new Date(n.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...dbNews
      .filter((d) => !staticNewsSlugs.has(d.slug))
      .map((d) => ({
        url: `${baseUrl}/news/${d.slug}`,
        lastModified: d.publishDate,
        changeFrequency: 'yearly' as const,
        priority: 0.6,
      })),
  ];

  return [
    ...staticPages,
    ...patternCategoryPages,
    ...patternPages,
    ...guidePages,
    ...lessonPages,
    ...studyPages,
    ...newsPages,
  ];
}
