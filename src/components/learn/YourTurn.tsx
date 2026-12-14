'use client';

/**
 * "Your turn": the reader applies the lesson to a moment from their own
 * product (2026-12-14). They name the moment, answer a few yes/no
 * questions, and get advice with the pattern behind it. No score.
 *
 * Records `lesson_your_turn_completed {course, lesson, outcome}` the first
 * time every question has an answer on this page view. What the reader
 * types never leaves the page.
 */

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { trackAuditEvent } from '@/lib/audit/analytics';
import { getYourTurn } from './your-turn';

export function YourTurn({ course, lesson }: { course: string; lesson: string }) {
  const data = getYourTurn(course, lesson);
  const id = useId();
  const [moment, setMoment] = useState('');
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => (data ? data.questions.map(() => null) : []));
  const recorded = useRef(false);

  if (!data) return null;

  const done = answers.every((a): a is boolean => a !== null);
  const outcome = done ? data.outcomes.find((o) => o.id === data.decide(answers as boolean[])) : undefined;

  const answer = (q: number, yes: boolean) => {
    const next = answers.map((a, i) => (i === q ? yes : a));
    setAnswers(next);
    if (!recorded.current && next.every((a) => a !== null)) {
      recorded.current = true;
      trackAuditEvent('lesson_your_turn_completed', { course, lesson, outcome: data.decide(next as boolean[]) });
    }
  };

  const reset = () => {
    setMoment('');
    setAnswers(data.questions.map(() => null));
    // The outcome (and this button) unmounts; keep focus in the check.
    document.getElementById(`${id}-m`)?.focus();
  };

  return (
    <section
      aria-labelledby={`${id}-h`}
      className="mb-12 rounded-modal border border-border-primary bg-surface-primary p-default shadow-card sm:p-loose"
    >
      <p className="type-eyebrow mb-tight text-text-secondary">Your turn</p>
      <h2 id={`${id}-h`} className="type-h3 mb-loose text-text-primary">
        Check one of yours
      </h2>

      <label htmlFor={`${id}-m`} className="mb-tight block text-sm font-semibold text-text-primary">
        {data.prompt}
      </label>
      <input
        id={`${id}-m`}
        type="text"
        value={moment}
        onChange={(e) => setMoment(e.target.value)}
        placeholder={data.placeholder}
        maxLength={120}
        className="mb-loose w-full rounded-input border border-border-primary bg-background-primary px-snug py-tight text-base text-text-primary placeholder:text-text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary"
      />

      <ul className="flex flex-col gap-snug">
        {data.questions.map((q, i) => (
          <li key={q} className="flex flex-wrap items-center justify-between gap-snug">
            <span id={`${id}-q${i}`} className="text-base text-text-primary">
              {q}
            </span>
            <span role="group" aria-labelledby={`${id}-q${i}`} className="flex gap-tight">
              {[true, false].map((yes) => (
                <button
                  key={String(yes)}
                  type="button"
                  aria-pressed={answers[i] === yes}
                  onClick={() => answer(i, yes)}
                  className={`min-w-[4rem] rounded-pill border px-default py-tight text-sm font-semibold transition-colors duration-150 ease-out motion-reduce:transition-none ${
                    answers[i] === yes
                      ? 'border-text-primary bg-text-primary text-background-primary'
                      : 'border-border-primary text-text-secondary hover:border-text-primary hover:text-text-primary'
                  }`}
                >
                  {yes ? 'Yes' : 'No'}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>

      {/* Screen readers hear the advice once, without the typed moment, so
          typing after the outcome shows doesn't re-announce it each keystroke. */}
      <p aria-live="polite" className="sr-only">
        {outcome ? `${outcome.title('')} ${outcome.body}` : ''}
      </p>
      <div className="mt-loose">
        {outcome && (
          <div className="rounded-card border border-border-primary bg-background-primary p-default">
            <p className="font-semibold text-text-primary">{outcome.title(moment.trim())}</p>
            <p className="mt-1 text-base text-text-secondary">{outcome.body}</p>
            <div className="mt-snug flex flex-wrap items-center gap-snug">
              <Link
                href={`/patterns/${outcome.pattern.slug}`}
                className="text-sm font-semibold text-text-primary underline decoration-border-primary underline-offset-4 transition-colors hover:decoration-text-primary"
              >
                The pattern: {outcome.pattern.name}
              </Link>
              <button
                type="button"
                onClick={reset}
                className="rounded-pill border border-border-primary px-default py-tight text-sm font-semibold text-text-secondary transition-colors duration-150 ease-out hover:border-text-primary hover:text-text-primary motion-reduce:transition-none"
              >
                Check another
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
