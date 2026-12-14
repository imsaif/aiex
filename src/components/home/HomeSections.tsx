'use client';

/**
 * Everything on the homepage below the hero and the airline showcase
 * (2026-12-08). Replaced SocialProof, which still sold the screenshot audit
 * under a skills hero and promised an "AI mentor" whose routes were removed
 * in PR #179.
 *
 * Order: the "which screen would you ship?" game, three pattern demo cards,
 * a short audit explainer (kept, trimmed, because the page ranks for audit
 * searches and the FAQ structured data in app/page.tsx describes the audit),
 * large tiles onward, and a closing button that opens the same skills dialog
 * as the hero.
 */

import Link from 'next/link';
import { ShipRound } from './ShipRound';
import { ClosingCta } from './ClosingCta';
import { CanvasCursors } from './CanvasCursors';
import { ExploreTiles } from './ExploreTiles';
import type { NewsHeadline } from '@/lib/newsletter/headlines';
import { AuditConsole } from './AuditConsole';
import { PATTERN_COUNT } from '@/data/pattern-count';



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

export function HomeSections({ onStart, headlines = [] }: { onStart: () => void; headlines?: NewsHeadline[] }) {
  return (
    <div className="relative overflow-x-clip border-t border-border-primary bg-background-console bg-dot-pattern">
      <CanvasCursors />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-4 py-16 sm:px-6 md:gap-32 md:py-24">
        <div id="which-would-you-ship" className="scroll-mt-24">
          <ShipRound />
        </div>

        <section
          data-cursor-stop
          aria-labelledby="audit-heading"
          className="relative grid items-center gap-roomy py-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12 lg:py-16"
        >
          {/* Its own full-width white band, so the audit reads as a separate
              offer from the learning sections around it. */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 border-y border-border-primary bg-surface-primary"
          />
          <div className="relative flex flex-col gap-snug">
            <h2 id="audit-heading" className="type-h2" style={{ color: 'var(--text-hero)' }}>
              What is an AI<span style={{ marginLeft: '-0.04em' }}>UX</span> audit?
            </h2>
            <p className="type-body text-text-secondary">
              A check of your AI interface against {PATTERN_COUNT} patterns. Free, no signup, and screenshots are never stored.
            </p>
            <Link
              href="/audit"
              data-cursor-gather
              className="group mt-tight inline-flex items-center gap-tight self-start text-base font-semibold text-text-primary"
            >
              Audit a screenshot
              <Arrow />
            </Link>
          </div>
          <div className="relative">
            <AuditConsole />
          </div>
        </section>

        <ExploreTiles headlines={headlines} />

        <ClosingCta onStart={onStart} />
      </div>
    </div>
  );
}
