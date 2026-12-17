'use client';

/**
 * Lesson 2, "The six parts": a find-it task (2026-12-15). The card asks for
 * a part in plain words ("Tap where you'd type your own question"), the
 * reader taps the chat screen, and the part's name and job appear only once
 * they've found it. Replaces the table.
 *
 * Decisions from the prototype review: the question lives in the card beside
 * the screen so there is one place to look; questions describe what a person
 * needs, never the part's name; a wrong tap gets "Not quite." and a hint.
 */

import { useState, type ReactNode } from 'react';
import { CursorArrowRaysIcon } from '@heroicons/react/24/outline';

import type { SixPartsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_ON } from './ExplainerShell';

type PartId = SixPartsExplainerSection['parts'][number]['id'];

const PILL = 'rounded-pill px-snug py-1 text-sm';

const SCREEN: { id: PartId; content: ReactNode }[] = [
  {
    id: 'header',
    content: (
      <>
        <span className="flex flex-1 flex-col">
          <span className="font-bold text-demo-brand">Gym help</span>
          <span className="text-sm text-demo-muted">Your membership</span>
        </span>
        <span className={`${PILL} border border-demo-border text-demo-muted`}>New chat</span>
      </>
    ),
  },
  {
    id: 'sees',
    content: <span className={`${PILL} bg-demo-bubble`}>Looking at: your membership, renews 3 Jan</span>,
  },
  {
    id: 'messages',
    content: (
      <span className="flex flex-1 flex-col gap-tight">
        <span className="self-end rounded-card rounded-br-md bg-demo-outline px-snug py-tight text-demo-on-brand">Can I pause it for a month?</span>
        <span className="max-w-[85%] self-start rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">
          Yes. You can pause for up to 2 months at no charge.
        </span>
      </span>
    ),
  },
  { id: 'status', content: <span className="text-demo-muted">Checking your next payment…</span> },
  {
    id: 'prompts',
    content: (
      <>
        <span className={`${PILL} border border-demo-brand-border text-demo-brand-strong`}>Pause my membership</span>
        <span className={`${PILL} border border-demo-brand-border text-demo-brand-strong`}>Book a class</span>
      </>
    ),
  },
  {
    id: 'input',
    content: (
      <>
        <span className="flex-1 rounded-pill border border-demo-border px-snug py-tight text-demo-muted">Ask about your membership…</span>
        <span className="rounded-pill bg-demo-brand px-snug py-tight font-medium text-demo-on-brand">Send</span>
      </>
    ),
  },
];

export function SixPartsExplainer({ section }: { section: SixPartsExplainerSection }) {
  const QUESTIONS = section.parts;
  const nameOf = (id: PartId) => QUESTIONS.find((p) => p.id === id)?.name ?? id;
  const [q, setQ] = useState(0);
  const [found, setFound] = useState<PartId[]>([]);
  const [tapped, setTapped] = useState<PartId | null>(null);

  const done = q >= QUESTIONS.length;
  const current = QUESTIONS[Math.min(q, QUESTIONS.length - 1)];
  const answered = found.includes(current.id);

  const reset = () => {
    setQ(0);
    setFound([]);
    setTapped(null);
  };

  const tap = (id: PartId) => {
    if (done || answered) return;
    setTapped(id);
    if (id === current.id) setFound((f) => [...f, id]);
  };

  return (
    <ExplainerShell wide title={section.title} onReset={reset}>
      <div className="flex flex-col gap-loose md:flex-row md:items-stretch">
        <div className="flex flex-col overflow-hidden rounded-card border border-demo-border bg-demo-surface text-demo-text md:min-w-0 md:flex-[3]">
          {SCREEN.map(({ id, content }) => {
            const justFound = answered && !done && id === current.id;
            const wrong = !answered && tapped === id;
            return (
              <button
                key={id}
                type="button"
                aria-label={found.includes(id) ? nameOf(id) : undefined}
                onClick={() => tap(id)}
                className={`flex w-full cursor-pointer items-center gap-tight border-b border-demo-border px-snug py-tight text-left text-base transition-[background-color,box-shadow] duration-150 ease-out last:border-b-0 hover:shadow-[inset_0_0_0_2px_var(--demo-brand-border)] focus-visible:outline-offset-[-3px] motion-reduce:transition-none ${
                  justFound
                    ? 'bg-demo-brand-subtle shadow-[inset_0_0_0_2px_var(--demo-brand)]'
                    : wrong
                      ? 'bg-demo-bubble shadow-[inset_0_0_0_2px_var(--demo-muted)]'
                      : found.includes(id)
                        ? 'bg-demo-brand-subtle'
                        : 'bg-demo-surface'
                }`}
              >
                {content}
              </button>
            );
          })}
        </div>

        <div className="flex min-w-0 flex-1 flex-col md:flex-[2] justify-between gap-default rounded-card border border-border-secondary bg-surface-primary p-loose">
          <div aria-live="polite" className="flex flex-col gap-default">
            <p className="m-0 flex items-start gap-tight text-lg font-bold leading-snug text-explainer-cue">
              <CursorArrowRaysIcon aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none text-explainer-cue" />
              {done ? `All ${QUESTIONS.length} found` : current.ask}
            </p>
            {answered && !done && (
              <div key={current.id} className="explainer-fade flex flex-col gap-1 border-t border-border-primary pt-default">
                <p className="m-0 text-sm font-medium text-explainer-cue">Found it</p>
                <p className="m-0 text-xl font-bold text-text-primary">{current.name}</p>
                <p className="m-0 leading-relaxed text-text-secondary">{current.note}</p>
              </div>
            )}
            {!answered && tapped && !done && (
              <div key={`wrong-${tapped}`} className="explainer-fade flex flex-col gap-1 border-t border-border-primary pt-default">
                <p className="m-0 text-lg font-bold text-text-primary">Not quite.</p>
                <p className="m-0 leading-relaxed text-text-secondary">{current.hint}</p>
              </div>
            )}
            {done && (
              <p className="explainer-fade m-0 border-t border-border-primary pt-default leading-relaxed text-text-secondary">
                {section.doneNote}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-snug">
            <p className="m-0 text-sm text-text-secondary">{found.length} of {QUESTIONS.length} found</p>
            <div aria-hidden="true" className="flex gap-1.5">
              {QUESTIONS.map((x, k) => (
                <span
                  key={x.id}
                  className={`h-1 flex-1 rounded-pill transition-colors duration-150 ease-out motion-reduce:transition-none ${
                    k < found.length ? 'bg-demo-brand' : 'bg-demo-border'
                  }`}
                />
              ))}
            </div>
            {(answered || done) && (
              <button
                type="button"
                onClick={() => {
                  if (done) reset();
                  else {
                    setQ(q + 1);
                    setTapped(null);
                  }
                }}
                className={`${PILL_BUTTON} ${PILL_ON} explainer-nudge self-start`}
              >
                {done ? 'Start again' : found.length === QUESTIONS.length ? 'Finish' : 'Next question'}
              </button>
            )}
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
