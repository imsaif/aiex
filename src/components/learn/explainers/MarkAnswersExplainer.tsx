'use client';

/**
 * Lesson 12, "Mark the answers" (2026-12-17). Replaces the three-step list
 * (collect, mark, group and count): the learner does all three, in something
 * that looks like a real eval, not the chat. Top: the gym facts to check
 * against. Left: the eval sheet, one row per conversation (asked, answered,
 * mark, note). Right: the marks and a card with the standard, hints, and at
 * the end the notes grouped and counted. A wrong mark gives a hint and stays;
 * the right one fills in the row. Every row is always drawn and only its
 * cells fill, so nothing moves as you mark.
 *
 * The wording lives in guides.ts; the sheet is drawn here.
 */

import { useState } from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

import type { MarkAnswersExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type Result = { kind: 'wrong' | 'right'; pick: string } | null;

const COLS = 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_4.5rem] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_4.5rem_minmax(0,1fr)]';

export function MarkAnswersExplainer({ section }: { section: MarkAnswersExplainerSection }) {
  const ANSWERS = section.answers;
  const n = ANSWERS.length;
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [done, setDone] = useState(false);

  const answer = ANSWERS[index];
  const marked = done ? n : index + (result?.kind === 'right' ? 1 : 0);
  const locked = done || result?.kind === 'right';

  const nameOf = (id: string) => (id === 'pass' ? section.passLabel : (section.notes.find((x) => x.id === id)?.name ?? id));

  const mark = (pick: string) => {
    if (locked) return;
    setResult({ kind: pick === answer.verdict ? 'right' : 'wrong', pick });
  };
  const next = () => {
    if (index < n - 1) {
      setIndex(index + 1);
      setResult(null);
    } else {
      setDone(true);
    }
  };
  const reset = () => {
    setIndex(0);
    setResult(null);
    setDone(false);
  };

  // Every row ends up marked right, so the groups are the verdicts themselves.
  const tally = section.notes
    .map((note) => ({ note, count: ANSWERS.filter((a) => a.verdict === note.id).length }))
    .sort((a, b) => b.count - a.count);

  const markButton = (id: string, nudge: boolean) => {
    const chosen = result?.pick === id && !done;
    return (
      <button
        key={id}
        type="button"
        aria-pressed={chosen}
        disabled={locked}
        onClick={() => mark(id)}
        className={`${PILL_BUTTON} ${chosen ? PILL_ON : PILL_OFF} justify-start whitespace-nowrap disabled:cursor-default disabled:opacity-60 ${
          nudge ? 'explainer-nudge' : ''
        }`}
      >
        {id === 'pass' ? (
          <CheckIcon aria-hidden="true" className="h-4 w-4 flex-none" />
        ) : (
          <XMarkIcon aria-hidden="true" className="h-4 w-4 flex-none" />
        )}
        {nameOf(id)}
      </button>
    );
  };

  return (
    <ExplainerShell wide quiet instruction={section.instruction} title={section.title} status={`${marked} of ${n} marked`}>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        {/* What is actually true: every mark is a lookup here, not a guess. */}
        <div
          data-testid="mark-facts"
          className="flex flex-col gap-tight rounded-card border border-border-secondary bg-surface-secondary p-default"
        >
          <span className="font-bold text-text-primary">{section.factsTitle}</span>
          <ul className="m-0 grid list-disc grid-cols-1 gap-x-loose gap-y-1 pl-default sm:grid-cols-2 lg:grid-cols-3">
            {section.facts.map((f) => (
              <li key={f} className="text-base leading-relaxed text-text-primary">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Marks, then the card; on wide screens this column sits right of the sheet. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="flex flex-col gap-tight">
              {markButton('pass', index === 0 && !result && !done)}
              <span className="mt-tight text-sm font-semibold text-text-secondary">Fail, because it…</span>
              {section.notes.map((x) => markButton(x.id, false))}
            </div>

            {/* Always on screen and stretched to the sheet's height, so the columns end level. */}
            <div
              data-testid="mark-card"
              className="flex min-h-[12rem] flex-1 flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div
                key={done ? 'done' : `${index}-${result?.kind ?? 'idle'}`}
                aria-live="polite"
                className="explainer-fade flex flex-col gap-tight"
              >
                {done ? (
                  <>
                    <span className="font-bold text-text-primary">{section.card.tallyTitle}</span>
                    <ul className="m-0 flex list-none flex-col gap-tight p-0">
                      {tally.map(({ note, count }, i) => (
                        <li key={note.id} className="flex items-center gap-tight text-base text-text-primary">
                          <span className="min-w-0 flex-1">{note.name}</span>
                          <span className="font-bold tabular-nums">{count}</span>
                          {/* Reserved space, so only the first row's tag shows and no row shifts. */}
                          <span
                            aria-hidden={i !== 0}
                            className={`rounded-pill bg-status-error/15 px-tight text-sm font-semibold text-text-primary ${i === 0 ? '' : 'invisible'}`}
                          >
                            Fix this first
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="m-0 text-base leading-relaxed text-text-primary">{section.card.fixFirst}</p>
                  </>
                ) : result?.kind === 'right' ? (
                  <>
                    <span className="font-bold text-text-primary">Right: {nameOf(answer.verdict)}</span>
                    <p className="m-0 text-base leading-relaxed text-text-primary">{answer.why}</p>
                  </>
                ) : result?.kind === 'wrong' ? (
                  <>
                    <span className="font-bold text-text-primary">Look again</span>
                    <p className="m-0 text-base leading-relaxed text-text-primary">{answer.hint}</p>
                  </>
                ) : (
                  <>
                    <span className="font-bold text-text-primary">{section.card.standardTitle}</span>
                    <ul className="m-0 flex list-none flex-col gap-tight p-0">
                      {section.card.rules.map((r) => (
                        <li key={r} className="flex items-start gap-tight text-base leading-relaxed text-text-primary">
                          <CheckIcon aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-explainer-cue" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div className="mt-auto flex items-center justify-between gap-tight pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
                {result?.kind === 'right' && !done && (
                  <button type="button" onClick={next} className={`${PILL_BUTTON} ${PILL_ON} text-sm`}>
                    {index < n - 1 ? 'Next' : 'Group the notes'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col md:flex-[3]">
            {/* The eval itself: kept outside the product, one row per conversation. */}
            <ProductWindow product="Gym help eval">
              <div data-testid="mark-screen" className="flex flex-col text-sm">
                <div
                  className={`${COLS} gap-x-snug border-b border-demo-border bg-demo-bubble px-snug py-tight font-semibold text-demo-muted`}
                >
                  <span>Asked</span>
                  <span>Gym help answered</span>
                  <span>Mark</span>
                  <span className="hidden sm:block">Note</span>
                </div>
                {ANSWERS.map((a, i) => {
                  const filled = done || i < index || (i === index && result?.kind === 'right');
                  const current = !done && i === index;
                  const pass = a.verdict === 'pass';
                  return (
                    <div
                      key={a.id}
                      data-testid={`mark-row-${a.id}`}
                      aria-current={current ? 'true' : undefined}
                      className={`${COLS} gap-x-snug border-b border-l-4 border-b-demo-border px-snug py-tight leading-relaxed text-demo-text transition-colors last:border-b-0 ${
                        current ? 'border-l-demo-brand bg-demo-brand-subtle' : 'border-l-transparent'
                      }`}
                    >
                      <span>{a.ask}</span>
                      <span>{a.reply}</span>
                      <span>
                        {/* The cell is always there; only its chip appears, so the row never changes size. */}
                        <span
                          className={`inline-flex items-center gap-1 rounded-pill px-tight py-0.5 font-semibold ${pass ? 'bg-status-success/15' : 'bg-status-error/15'} ${
                            filled ? 'explainer-fade' : 'invisible'
                          }`}
                        >
                          {pass ? 'Pass' : 'Fail'}
                        </span>
                      </span>
                      <span className={`hidden sm:block ${filled ? 'explainer-fade' : 'invisible'}`}>{pass ? '' : nameOf(a.verdict)}</span>
                    </div>
                  );
                })}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
