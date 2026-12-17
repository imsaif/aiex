/**
 * Building Conversational UI, practice first (2026-12-14): each lesson keeps
 * to about 300 words of essentials. Counts every section except code, live
 * previews, bites and further reading. Titles are pinned because lesson URLs and
 * the round registry come from them.
 */
import { getGuideBySlug } from '@/data/guides';

const TITLES = [
  'What Is Conversational UI? (And What It Isn\'t)',
  'Anatomy of a Chat Interface',
  'Building Message Bubbles in React',
  'Typing Indicators & Streaming Responses',
  'Suggested Prompts & Conversation Starters',
  'Managing Conversation Context',
  'Error Handling & Fallback Design',
  'Voice Interface Design Patterns',
  'Accessibility in Conversational UI',
  'Putting It All Together - Architecture Checklist',
  'Agentic Conversational UI - When AI Takes Actions',
  'Next Step: Check Your Chat\'s Answers With Evals',
];

// Bites (explainer) are left out too (2026-12-16): their text is labels and chat lines you tap, not reading.
const SKIP = new Set(['code', 'code-preview', 'further-reading', 'explainer']);
const SKIP_KEYS = new Set(['type', 'icon', 'code', 'calloutType', 'language']);

function words(v: unknown): number {
  if (typeof v === 'string') return v.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(v)) return v.reduce((n: number, x) => n + words(x), 0);
  if (v && typeof v === 'object')
    return Object.entries(v).reduce((n, [k, x]) => (SKIP_KEYS.has(k) ? n : n + words(x)), 0);
  return 0;
}

const lessons = getGuideBySlug('conversational-ui-guide')!.lessons!;
const essentials = (i: number) =>
  words((lessons[i].sections as Array<{ type: string }>).filter((s) => !SKIP.has(s.type)));

describe('Conversational UI lessons stay short', () => {
  it('keeps the 12 titles', () => {
    expect(lessons.map((l) => l.title)).toEqual(TITLES);
  });

  // Each block is switched on by the task that rewrites those lessons.
  const LIMITS: Array<[number, number]> = [
    [1, 400], [2, 400], [3, 400], [4, 400], [5, 400], [6, 400],
    [7, 400], [8, 400], [9, 400], [10, 400], [11, 550],
  ];
  const ON = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  for (const [n, max] of LIMITS) {
    (ON.has(n) ? it : it.skip)(`lesson ${n} is at most ${max} words`, () => {
      expect(essentials(n - 1)).toBeLessThanOrEqual(max);
    });
  }

  it('keeps lesson 12 at its reviewed length', () => {
    expect(essentials(11)).toBe(LESSON_12_WORDS);
  });
});

// 415 until 2026-12-17: the three-step list became the Mark the answers bite (335), then
// "Your eval lives outside the app" was added so nobody thinks the eval is part of the product, then the
// lesson was trimmed to a four-step loop and two short callouts (473 -> 353, asked for in review), and the study callout now names our own AI UX Audit (357), plus a line pointing to the AI Evals course (376).
const LESSON_12_WORDS = 376;
