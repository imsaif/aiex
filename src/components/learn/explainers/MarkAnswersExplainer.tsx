'use client';

/**
 * Lesson 12, "Mark the answers" (2026-12-17). Replaces the three-step list
 * (collect, mark, group and count): the learner does all three. Five gym
 * answers, one at a time, marked against one written standard. A wrong mark
 * gives a hint and stays; the right one explains why and moves on. After the
 * fifth, the notes are grouped and counted and the biggest group is the one
 * to fix first. Same layout as lessons 8 to 11: chat left at a fixed height,
 * marks and a card right, card stretched so the columns end level.
 *
 * The wording lives in guides.ts; the chat is drawn here.
 */

import { useState } from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

import type { MarkAnswersExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

/** The number of a rule in the standard, shown on its fail mark and in the card. */
function RuleNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-pill border border-current text-sm font-semibold"
    >
      {n}
    </span>
  );
}

type Result = { kind: 'wrong' | 'right'; pick: string } | null;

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

  // Every answer ends up marked right, so the groups are the verdicts themselves.
  const tally = section.notes
    .map((note) => ({ note, count: ANSWERS.filter((a) => a.verdict === note.id).length }))
    .sort((a, b) => b.count - a.count);

  const verdictShown = result?.kind === 'right' || done;
  const passed = answer.verdict === 'pass';

  return (
    <ExplainerShell wide quiet instruction={section.instruction} title={section.title} status={`${marked} of ${n} marked`}>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Marks, then the card; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="flex flex-col gap-tight">
              {['pass', ...section.notes.map((x) => x.id)].map((id, i) => {
                const chosen = result?.pick === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={chosen}
                    disabled={locked}
                    onClick={() => mark(id)}
                    className={`${PILL_BUTTON} ${chosen ? PILL_ON : PILL_OFF} justify-start whitespace-nowrap disabled:cursor-default disabled:opacity-60 ${
                      index === 0 && !result && i === 0 ? 'explainer-nudge' : ''
                    }`}
                  >
                    {id === 'pass' ? <CheckIcon aria-hidden="true" className="h-4 w-4 flex-none" /> : <RuleNumber n={i} />}
                    {nameOf(id)}
                  </button>
                );
              })}
            </div>

            {/* Always on screen and stretched to the chat's height, so nothing jumps. */}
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
                            className={`rounded-pill bg-status-error/15 px-tight text-sm font-semibold text-text-primary ${i === 0 ? '' : 'invisible'}`}
                            aria-hidden={i !== 0}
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
                    <ol className="m-0 flex list-none flex-col gap-tight p-0">
                      {section.card.rules.map((r, i) => (
                        <li key={r} className="flex items-start gap-tight text-base leading-relaxed text-text-primary">
                          <RuleNumber n={i + 1} />
                          {r}
                        </li>
                      ))}
                    </ol>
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

          <div className="flex min-w-0 flex-col gap-snug md:flex-[3]">
            <ProductWindow product="Gym help">
              <div data-testid="mark-screen" className="pointer-events-none flex h-[17rem] flex-col gap-snug p-default">
                <span className="self-center text-sm text-demo-muted">
                  Answer {index + 1} of {n}
                </span>
                <div key={answer.id} className="explainer-fade flex flex-col gap-snug">
                  <div className="max-w-[85%] self-end rounded-card bg-demo-sent px-snug py-tight text-base leading-relaxed text-demo-text">
                    {answer.ask}
                  </div>
                  <div className="max-w-[85%] self-start rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text">
                    {answer.reply}
                  </div>
                  {/* The mark, once it's right. Its space is always kept so the chat never shifts. */}
                  <span
                    className={`flex items-center gap-1 self-start rounded-pill px-tight py-0.5 text-sm font-semibold text-text-primary ${
                      passed ? 'bg-status-success/15' : 'bg-status-error/15'
                    } ${verdictShown ? 'explainer-fade' : 'invisible'}`}
                  >
                    {passed ? <CheckIcon className="h-4 w-4" /> : <XMarkIcon className="h-4 w-4" />}
                    {passed ? section.passLabel : `Fail: ${nameOf(answer.verdict)}`}
                  </span>
                </div>
              </div>
            </ProductWindow>

            {/* What is actually true: every mark is a lookup here, not a guess. */}
            <div className="flex flex-col gap-tight rounded-card border border-border-secondary bg-surface-secondary p-default">
              <span className="font-bold text-text-primary">{section.factsTitle}</span>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-default gap-y-1 p-0 sm:grid-cols-2">
                {section.facts.map((f) => (
                  <li key={f} className="text-base leading-relaxed text-text-primary">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
