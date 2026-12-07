/**
 * The web version of a newsletter issue, built from the stories stored in
 * `structuredData` rather than from the email HTML.
 *
 * The email is designed for inboxes (navy band, framed cards, inline styles
 * locked with !important for beehiiv). Shown inside a site page it repeated
 * the page title, sat as a boxed email inside the page, and overflowed on
 * phones. /news/[slug] now renders these stories in the site's own layout and
 * keeps the email HTML only for issues that predate this data shape.
 *
 * Server-only: it imports the pattern registry for titles.
 *
 * Logos come from the site's single-colour icon set (the one the /news filter
 * chips use), not the email's PNGs, so they flip with the theme. Sources with no
 * logo get a lettered tile, so every story's source row lines up.
 *
 * Mirrors the email's story labelling (route.ts toEmailStories):
 * - practitioner/opinion items are badged with their publication, never the
 *   company they write about (voicePublisherLabel, Jul 2026)
 * - digest-scraped items (TLDR Design) show no date, because the stored date
 *   is the digest's, not the article's (storyDateLabel)
 *
 * Known gap: an edit made in the admin "Edit HTML" box changes the email only.
 * Title and summary edits do reach this page (they are columns on the row).
 */

import { patterns } from '@/data/patterns';
import { VOICE_TIERS, storyTier, storySourceName } from '@/lib/newsletter/sources';

const DIGEST_DATED_SOURCES = new Set(['TLDR Design']);

// Label keyword -> icon in /public/images/logos/simple-icons. Single-colour marks
// only (they are inverted in dark mode); the multi-colour files in that folder
// (cursor, meta, midjourney, v0, ...) are left out because inverting them breaks.
// More specific names come first: Copilot before GitHub, Gemini before Google.
const LOGO_KEYWORDS: Array<[RegExp, string]> = [
  [/\bcopilot\b/, 'githubcopilot'],
  [/\bgithub\b/, 'github'],
  [/\bgemini\b/, 'googlegemini'],
  [/\b(gmail)\b/, 'gmail'],
  [/\bgoogle\b/, 'google'],
  [/\b(openai|chatgpt|gpt-?\d)/, 'openai'],
  [/\b(anthropic|claude)\b/, 'anthropic'],
  [/\bphotoshop\b/, 'adobephotoshop'],
  [/\b(adobe|firefly)\b/, 'adobe'],
  [/\bfigma\b/, 'figma'],
  [/\bapple\b|\bios\s?\d/, 'apple'],
  [/\bmicrosoft\b/, 'microsoft'],
  [/\bamazon\b/, 'amazon'],
  [/\bslack\b/, 'slack'],
  [/\bcanva\b/, 'canva'],
  [/\bvercel\b/, 'vercel'],
  [/\batlassian\b|\bjira\b/, 'atlassian'],
  [/\breddit\b/, 'reddit'],
  [/\breplit\b/, 'replit'],
  [/\bperplexity\b/, 'perplexity'],
  [/\bnotion\b/, 'notion'],
  [/\bloom\b/, 'loom'],
  [/\bhugging\s?face\b/, 'huggingface'],
  [/\bduolingo\b/, 'duolingo'],
  [/\bspotify\b/, 'spotify'],
  [/\bnetflix\b/, 'netflix'],
  [/\bdiscord\b/, 'discord'],
  [/\bgrammarly\b/, 'grammarly'],
  [/\bsignal\b/, 'signal'],
  [/\btesla\b/, 'tesla'],
  [/\bduckduckgo\b/, 'duckduckgo'],
];

function logoFor(label: string): string | null {
  const name = label.toLowerCase();
  const hit = LOGO_KEYWORDS.find(([re]) => re.test(name));
  return hit ? `/images/logos/simple-icons/${hit[1]}.svg` : null;
}

export interface WebStory {
  label: string;
  /** Single-colour logo for the source, or null to show a lettered tile. */
  logo: string | null;
  dateLabel: string;
  headline: string;
  description: string;
  takeaway: string;
  sourceUrl: string;
  pattern: { slug: string; title: string } | null;
}

export interface WebIssue {
  kind: 'daily' | 'weekly';
  stories: WebStory[];
  idea: { title: string; body: string; pattern: { slug: string; title: string } | null } | null;
}

interface StoredItem {
  product?: unknown;
  date?: unknown;
  headline?: unknown;
  description?: unknown;
  designerTakeaway?: unknown;
  sourceUrl?: unknown;
  patternSlug?: unknown;
  sourceName?: unknown;
  sourceTier?: unknown;
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

const PATTERN_TITLES = new Map(patterns.map((p) => [p.slug, p.title]));

function patternRef(slug: unknown): { slug: string; title: string } | null {
  const s = str(slug);
  const title = PATTERN_TITLES.get(s);
  return title ? { slug: s, title } : null;
}

/** Feed UTM tags add nothing for a reader on the site. */
function stripFeedUtm(url: string): string {
  try {
    const u = new URL(url);
    for (const key of Array.from(u.searchParams.keys())) if (key.startsWith('utm_')) u.searchParams.delete(key);
    return u.toString();
  } catch {
    return url;
  }
}

function toStory(item: StoredItem): WebStory | null {
  const headline = str(item.headline);
  const takeaway = str(item.designerTakeaway);
  if (!headline || !takeaway) return null;
  const product = str(item.product);
  const rawUrl = str(item.sourceUrl);
  // Weekly items carry no injected source fields, so both fall back to the
  // article host's feed, exactly as the email's voicePublisherLabel does.
  const sourceName = storySourceName(str(item.sourceName) || undefined, rawUrl) ?? '';
  const tier = storyTier(str(item.sourceTier) || undefined, rawUrl);
  const isVoice = tier !== undefined && VOICE_TIERS.has(tier) && sourceName !== '';
  const label = isVoice ? sourceName : product || sourceName;
  return {
    label,
    // Practitioner posts never get a company logo: it would credit the company
    // they write about (the Jul 2026 misattribution the email also guards).
    logo: isVoice ? null : logoFor(label),
    dateLabel: DIGEST_DATED_SOURCES.has(str(item.sourceName)) ? '' : str(item.date),
    headline,
    description: str(item.description),
    takeaway,
    sourceUrl: stripFeedUtm(rawUrl),
    pattern: patternRef(item.patternSlug),
  };
}

/**
 * The web issue for a stored row, or null when the row predates the
 * story-based shape (it then keeps the email HTML view).
 */
export function toWebIssue(structuredData: unknown, type: string): WebIssue | null {
  if (!structuredData || typeof structuredData !== 'object') return null;
  const data = structuredData as { items?: unknown; takeaway?: unknown };
  if (!Array.isArray(data.items) || data.items.length === 0) return null;
  const stories = (data.items as StoredItem[]).map(toStory);
  if (stories.some((s) => s === null)) return null;

  const t = (data.takeaway ?? {}) as { title?: unknown; body?: unknown; patternSlug?: unknown };
  const idea = str(t.title) && str(t.body)
    ? { title: str(t.title), body: str(t.body), pattern: patternRef(t.patternSlug) }
    : null;

  return { kind: type === 'weekly' ? 'weekly' : 'daily', stories: stories as WebStory[], idea };
}
