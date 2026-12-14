'use client';

/**
 * One "Which screen would you ship?" round at the end of a lesson, before
 * Previous / Up next (2026-12-14). Two screens differ in the one thing the
 * lesson taught; the reader picks, sees why, and can try again.
 *
 * Deliberately quieter than the homepage game: one round, no score, no Skip
 * (scrolling past is the skip, and Up next sits right below), and no flying
 * cursors. Rounds hold JSX, so this looks the round up itself rather than
 * taking it as a prop from the server page.
 *
 * Records `ship_round_picked` with the course and lesson; `attempt` counts
 * picks on this page view so "right first time" can be read from attempt 1.
 */

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { ShipPair } from '@/components/ship/ShipPair';
import { trackAuditEvent } from '@/lib/audit/analytics';
import { getLessonRound } from './lesson-rounds';

export function LessonShipRound({ course, lesson }: { course: string; lesson: string }) {
  const round = getLessonRound(course, lesson);
  const headingId = useId();
  const [pick, setPick] = useState<0 | 1 | null>(null);
  const attempts = useRef(0);
  const section = useRef<HTMLElement>(null);
  const tryRef = useRef<HTMLButtonElement>(null);

  // The picked card becomes disabled, which would drop keyboard focus to the
  // page; move it to Try again so the reader keeps their place.
  useEffect(() => {
    if (pick !== null) tryRef.current?.focus({ preventScroll: true });
  }, [pick]);

  if (!round) return null;

  const choose = (i: 0 | 1) => {
    if (pick !== null) return;
    setPick(i);
    attempts.current += 1;
    trackAuditEvent('ship_round_picked', {
      surface: 'lesson',
      round: round.id,
      course,
      lesson,
      correct: i === round.good,
      attempt: attempts.current,
    });
  };

  const tryAgain = () => {
    setPick(null);
    // The buttons were disabled; put focus back at the top of the round.
    section.current?.focus({ preventScroll: true });
  };

  const revealed = pick !== null;

  return (
    <section
      ref={section}
      id="try-it"
      tabIndex={-1}
      aria-labelledby={headingId}
      className="mb-12 scroll-mt-24 rounded-modal border border-border-primary bg-surface-primary p-default shadow-card focus:outline-none sm:p-loose"
    >
      <p className="type-eyebrow mb-tight text-text-secondary">Try it</p>
      <h2 id={headingId} className="type-h3 mb-tight text-text-primary">
        Which screen would you ship?
      </h2>
      <p className="type-body mb-loose text-text-secondary">{round.setup}</p>

      <ShipPair round={round} pick={pick} onPick={choose} notesBelow />

      <div aria-live="polite" className="mt-loose flex min-h-[2.75rem] flex-wrap items-center gap-snug">
        {revealed ? (
          <>
            <span className="text-sm font-semibold text-text-primary">
              {pick === round.good ? 'Good call.' : 'That one has a problem.'}
            </span>
            <Link
              href={`/patterns/${round.pattern.slug}`}
              className="text-sm font-semibold text-text-primary underline decoration-border-primary underline-offset-4 transition-colors hover:decoration-text-primary"
            >
              The pattern: {round.pattern.name}
            </Link>
            <button
              ref={tryRef}
              type="button"
              onClick={tryAgain}
              className="rounded-pill border border-border-primary px-default py-tight text-sm font-semibold text-text-secondary transition-colors duration-200 ease-out hover:border-text-primary hover:text-text-primary motion-reduce:transition-none"
            >
              Try again
            </button>
          </>
        ) : (
          <span className="text-sm text-text-secondary">Pick A or B</span>
        )}
      </div>
    </section>
  );
}
