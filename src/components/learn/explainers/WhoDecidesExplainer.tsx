'use client';

/**
 * Lesson 11, "Who decides" (2026-12-17). Replaces two tables: the three
 * levels of control and the three checks before it acts alone. One request
 * ("cancel my classes next week") answered at each level. At "It acts alone"
 * the three checks appear in the chat as real interface, numbered to match
 * the card: what it can touch, what it costs, and Undo.
 *
 * The wording lives in guides.ts; the chat is drawn here.
 */

import { useState, type ReactNode } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';

import type { WhoDecidesExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type LevelId = WhoDecidesExplainerSection['levels'][number]['id'];
type CheckId = WhoDecidesExplainerSection['checks'][number]['id'];

const ASK = 'I’m away next week. Cancel my classes.';
const CLASSES = ['Monday, cycling at 6 pm', 'Wednesday, strength at 7 pm', 'Friday, yoga at 7 am'];
const CHECK_NUMBER: Record<CheckId, number> = { scope: 1, stakes: 2, undo: 3 };

/** A numbered marker tying something in the chat to a check in the card. */
function CheckTag({ id }: { id: CheckId }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-pill bg-demo-brand text-sm font-bold text-demo-on-brand"
    >
      {CHECK_NUMBER[id]}
    </span>
  );
}

/** Looks like a button in the product, but this is a picture of one: no click. */
function Inert({ solid = false, children }: { solid?: boolean; children: ReactNode }) {
  return (
    <span
      className={`pointer-events-none inline-flex items-center gap-1 rounded-pill px-snug py-1 text-sm ${
        solid ? 'bg-demo-brand text-demo-on-brand' : 'border border-demo-brand-border text-demo-brand-strong'
      }`}
    >
      {children}
    </span>
  );
}

function Reply({ level }: { level: LevelId }) {
  if (level === 'people') {
    return (
      <>
        <span>You have 3 classes next week. Which should I cancel?</span>
        <ul className="m-0 flex list-none flex-col gap-tight p-0">
          {CLASSES.map((c) => (
            <li key={c} className="flex items-center justify-between gap-snug rounded-input bg-demo-surface px-snug py-tight">
              <span>{c}</span>
              <Inert>Cancel</Inert>
            </li>
          ))}
        </ul>
      </>
    );
  }
  if (level === 'drafts') {
    return (
      <>
        <span>I’ll cancel these 3 classes:</span>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {CLASSES.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <span className="flex flex-wrap gap-tight">
          <Inert solid>Cancel all 3</Inert>
          <Inert>Change</Inert>
        </span>
      </>
    );
  }
  return (
    <>
      <span>Done. I cancelled your 3 classes next week.</span>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-demo-muted">
        {CLASSES.map((c) => (
          <li key={c} className="line-through">
            {c}
          </li>
        ))}
      </ul>
      <span data-check="stakes" className="flex items-center gap-tight text-sm">
        <CheckTag id="stakes" />
        No fee: cancelled more than 24 hours ahead.
      </span>
      <span data-check="undo" className="flex items-center gap-tight">
        <CheckTag id="undo" />
        <Inert>Undo</Inert>
      </span>
    </>
  );
}

export function WhoDecidesExplainer({ section }: { section: WhoDecidesExplainerSection }) {
  const LEVELS = section.levels;
  const [level, setLevel] = useState<LevelId | null>(null);
  const [seen, setSeen] = useState<LevelId[]>([]);

  const pick = (id: LevelId) => {
    setLevel(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };
  const reset = () => {
    setLevel(null);
    setSeen([]);
  };

  const current = LEVELS.find((l) => l.id === level);
  const alone = level === 'acts';

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${seen.length} of ${LEVELS.length} seen`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Choices, then the rule; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="flex flex-col gap-tight">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={level === l.id}
                  onClick={() => pick(l.id)}
                  className={`${PILL_BUTTON} ${level === l.id ? PILL_ON : PILL_OFF} justify-between whitespace-nowrap ${!level && l.id === 'people' ? 'explainer-nudge' : ''}`}
                >
                  {l.name}
                  <CheckIcon aria-hidden="true" className={`ml-1 inline h-4 w-4 flex-none ${seen.includes(l.id) ? '' : 'invisible'}`} />
                </button>
              ))}
            </div>

            {/* Always on screen and stretched to the chat's height, so the two columns end level. */}
            <div
              data-testid="decide-card"
              className="flex min-h-[12rem] flex-1 flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div aria-live="polite" className="flex min-w-0 flex-col gap-tight">
                {!current ? (
                  <>
                    <span className="font-bold text-text-primary">What to look for</span>
                    <p className="m-0 text-base leading-relaxed text-text-primary">{section.card.idle}</p>
                  </>
                ) : (
                  <div key={current.id} className="explainer-fade flex flex-col gap-snug">
                    <div className="flex flex-col gap-tight">
                      <span className="font-bold text-text-primary">{current.name}</span>
                      <p className="m-0 text-base leading-relaxed text-text-primary">{current.rule}</p>
                    </div>
                    {alone && (
                      <div className="flex flex-col gap-tight border-t border-border-secondary pt-snug">
                        <span className="font-bold text-text-primary">{section.card.checksTitle}</span>
                        <ol className="m-0 flex list-none flex-col gap-tight p-0">
                          {section.checks.map((c) => (
                            <li key={c.id} className="flex items-start gap-tight text-base leading-relaxed text-text-primary">
                              <CheckTag id={c.id} />
                              <span>
                                <span className="font-semibold">{c.name}.</span> {c.rule}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-auto pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col md:flex-[3]">
            <ProductWindow product="Gym help">
              <div className="flex h-[30rem] flex-col gap-default p-default">
                {alone && (
                  <span data-check="scope" className="explainer-fade flex items-center gap-tight self-center text-sm text-demo-muted">
                    <CheckTag id="scope" />
                    Can change: only your bookings
                  </span>
                )}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-card bg-demo-sent px-snug py-tight text-base leading-relaxed text-demo-text">
                    {ASK}
                  </div>
                </div>
                {level ? (
                  <div
                    key={level}
                    data-testid="decide-reply"
                    className="explainer-fade flex max-w-[85%] flex-col gap-snug self-start rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text"
                  >
                    <Reply level={level} />
                  </div>
                ) : (
                  <p className="m-0 self-center text-sm text-demo-muted">Pick who decides to see the reply.</p>
                )}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
