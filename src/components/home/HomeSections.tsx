'use client';

/**
 * Everything on the homepage below the hero and the airline showcase
 * (2026-12-08). Replaced SocialProof, which still sold the screenshot audit
 * under a skills hero and promised an "AI mentor" whose routes were removed
 * in PR #179.
 *
 * Order: the "which reply would you ship?" game, the draft/judge/fix loop,
 * a short audit explainer (kept because the page ranks for audit searches and
 * the FAQ structured data in app/page.tsx describes the audit), quiet links
 * onward, and a closing button that opens the same skills dialog as the hero.
 */

import Link from 'next/link';
import { ShipRound } from './ShipRound';
import { JudgeLoop } from './JudgeLoop';
import { ClosingCta } from './ClosingCta';
import { ToolCursors } from './ToolCursors';
import { PATTERN_COUNT } from '@/data/pattern-count';

const AUDIT_STEPS = [
  'Upload a screenshot of any AI interface.',
  `It is checked against ${PATTERN_COUNT} patterns.`,
  'The patterns it is missing come back as skills.',
];

const ROUTES = [
  { href: '/patterns', title: 'Pattern library', body: `All ${PATTERN_COUNT} patterns, each with a working demo and real examples.` },
  { href: '/guides', title: 'Free courses', body: 'Hands-on paths for Claude Code, Cursor and GitHub Copilot.' },
  { href: '/news', title: 'Newsletter', body: 'AI product design news, and the newsletter that sends it to you.' },
];

function Arrow() {
  return (
    <svg
      aria-hidden
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeSections({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative border-t border-border-primary bg-background-primary">
      <ToolCursors />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-4 py-16 sm:px-6 md:gap-32 md:py-24">
        <ShipRound />

        {/* Tablet and up only: the steps and the drafts need to sit side by
            side, and stacked on a phone the steps scroll away from the panel
            they control. The game above carries the same idea on phones. */}
        <div className="hidden md:block">
          <JudgeLoop />
        </div>

        <section aria-labelledby="audit-heading" className="grid gap-roomy lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col gap-snug">
            <h2 id="audit-heading" className="type-h2" style={{ color: 'var(--text-hero)' }}>
              What is an AI UX audit?
            </h2>
            <p className="type-body text-text-secondary">
              A check of your AI interface against {PATTERN_COUNT} patterns. Free, no signup, and screenshots are never stored.
            </p>
            <Link
              href="/audit"
              className="group mt-tight inline-flex items-center gap-tight self-start text-base font-semibold text-text-primary"
            >
              Audit a screenshot
              <Arrow />
            </Link>
          </div>
          <ol className="hidden flex-col md:flex">
            {AUDIT_STEPS.map((s, i) => (
              <li key={s} className="flex items-baseline gap-default border-t border-border-primary py-default last:border-b">
                <span className="text-sm font-semibold text-text-secondary">{i + 1}</span>
                <span className="type-body text-text-primary">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <nav aria-labelledby="explore-heading" className="flex flex-col gap-loose">
          <h2 id="explore-heading" className="type-h2" style={{ color: 'var(--text-hero)' }}>
            Keep exploring
          </h2>
          <ul className="grid md:grid-cols-3 md:gap-loose">
            {ROUTES.map((r) => (
              <li key={r.href} className="border-t border-border-primary">
                <Link href={r.href} prefetch={false} className="group flex flex-col gap-tight py-default">
                  <span className="flex items-center justify-between gap-snug text-lg font-bold text-text-primary">
                    {r.title}
                    <Arrow />
                  </span>
                  <span className="text-sm leading-snug text-text-secondary">{r.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ClosingCta onStart={onStart} />
      </div>
    </div>
  );
}
