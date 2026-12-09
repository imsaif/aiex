import { prisma } from '@/lib/prisma';

export interface NewsHeadline {
  product?: string;
  title: string;
}

type StoryItem = { product?: unknown; headline?: unknown; title?: unknown };

/**
 * Story headlines from the latest published issues, for the homepage news
 * ticker (2026-12-09). Stories carry `headline` (older rows `title`). Three issues fill the loop; only
 * `structuredData` is read, never `content` (see the /news query for why).
 * Any failure returns [] so the ticker simply hides: the homepage must never
 * fail because the newsletter table did.
 */
export async function getLatestHeadlines(limit = 12): Promise<NewsHeadline[]> {
  try {
    const issues = await prisma.newsletterDraft.findMany({
      where: { status: 'published' },
      select: { structuredData: true },
      orderBy: { publishDate: 'desc' },
      take: 3,
    });
    const out: NewsHeadline[] = [];
    const seen = new Set<string>();
    for (const issue of issues) {
      const data = issue.structuredData as { items?: unknown } | null;
      const items = Array.isArray(data?.items) ? (data.items as StoryItem[]) : [];
      for (const item of items) {
        const raw = typeof item?.headline === 'string' ? item.headline : typeof item?.title === 'string' ? item.title : '';
        const title = raw.trim();
        if (!title || seen.has(title)) continue;
        seen.add(title);
        const product = typeof item?.product === 'string' && item.product.trim() ? item.product.trim() : undefined;
        out.push({ product, title });
        if (out.length >= limit) return out;
      }
    }
    return out;
  } catch (error) {
    console.error('[Home] Could not load news headlines for the ticker', error);
    return [];
  }
}
