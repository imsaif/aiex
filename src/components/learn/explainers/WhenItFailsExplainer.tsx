'use client';

/**
 * Lesson 7, "Four ways it fails" (2026-12-16). Replaces the table of four.
 * Pick a failure and see the same moment in two gym chats: how most chats
 * handle it, and how it looks done well. A card above the pills gives the
 * lesson's rule. Same layout as lesson 6, so the two read alike.
 *
 * The wording lives in guides.ts; the chat script is drawn here.
 */

import { useState, type ReactNode } from 'react';
import {
  ArrowPathIcon,
  CheckIcon,
  ExclamationCircleIcon,
  HandThumbDownIcon,
  HandThumbUpIcon,
  PencilIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import type { WhenItFailsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type FailId = WhenItFailsExplainerSection['failures'][number]['id'];
type Side = 'bad' | 'good';

const PLACEHOLDER = 'Message Gym help…';

/** What the person asked, and what each chat shows back. */
const SCRIPT: Record<FailId, { ask: string; bad: string; good: string }> = {
  understand: {
    ask: 'When’s my class today?',
    bad: 'Sorry, I didn’t get that.',
    good: 'You have two today. Do you mean yoga at 9 am or cycling at 6 pm?',
  },
  cant: {
    ask: 'Add my cycling class to my calendar.',
    bad: 'I can’t do that.',
    good: 'I can’t reach your calendar, but I can email you the booking so you can add it.',
  },
  broke: {
    ask: 'Book me into yoga on Friday.',
    bad: 'Something went wrong.',
    good: 'That didn’t send. Your message is still in the box below.',
  },
  wrong: {
    ask: 'When does the pool close tonight?',
    bad: 'The pool closes at 10 pm.',
    good: 'The pool closes at 10 pm.',
  },
};

/** Looks like a choice in the product, but this is a picture of one: no click. */
function Inert({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none inline-flex items-center gap-1 rounded-pill border border-demo-brand-border px-snug py-1 text-sm text-demo-brand-strong">
      {children}
    </span>
  );
}

function Chat({ side, label, failure }: { side: Side; label: string; failure: FailId | null }) {
  const good = side === 'good';
  const script = failure ? SCRIPT[failure] : null;
  const kept = good && failure === 'broke' && script ? script.ask : null;
  const sentFailed = failure === 'broke';

  return (
    <div data-testid={`fail-${side}`} className="flex min-w-0 flex-col gap-tight">
      <p className="m-0 flex items-center gap-tight text-base font-bold text-text-primary">
        {/* Same marks as the practice screens: green tick for done well, red cross for most chats. */}
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 flex-none items-center justify-center rounded-pill text-text-primary ${good ? 'bg-status-success/15' : 'bg-status-error/15'}`}
        >
          {good ? <CheckIcon className="h-3 w-3" strokeWidth={3} /> : <XMarkIcon className="h-3 w-3" strokeWidth={3} />}
        </span>
        {label}
      </p>
      <div className={`rounded-card ring-2 ${good ? 'ring-status-success' : 'ring-status-error'}`}>
        <ProductWindow product="Gym help">
          <div className="flex min-h-[18rem] flex-col gap-default p-snug">
            {script && (
              <div key={failure} className="explainer-fade flex flex-col">
                {/* What they asked. When sending failed, done well greys it and says so. */}
                <div className="flex items-center justify-end gap-tight">
                  {good && failure === 'wrong' && (
                    <span className="pointer-events-none inline-flex items-center gap-1 text-sm text-demo-muted">
                      <PencilIcon aria-hidden="true" className="h-4 w-4" />
                      Edit
                    </span>
                  )}
                  <div
                    className={`max-w-[85%] rounded-card bg-demo-sent px-snug py-tight text-base leading-relaxed text-demo-text ${
                      sentFailed && good ? 'opacity-60' : ''
                    }`}
                  >
                    {script.ask}
                  </div>
                </div>

                <div className="mt-default flex flex-col items-start gap-tight">
                  <div
                    data-testid="fail-reply"
                    className={`flex max-w-[85%] flex-col gap-tight rounded-card px-snug py-tight text-base leading-relaxed text-demo-text ${
                      good && sentFailed ? 'border border-demo-border bg-demo-surface' : 'bg-demo-bubble'
                    }`}
                  >
                    <span className="flex items-start gap-tight">
                      {good && sentFailed && (
                        <ExclamationCircleIcon aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-demo-muted" />
                      )}
                      {script[side]}
                    </span>
                    {good && sentFailed && (
                      <span className="flex">
                        <Inert>
                          <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
                          Try again
                        </Inert>
                      </span>
                    )}
                    {good && failure === 'understand' && (
                      <span className="flex flex-wrap gap-tight">
                        <Inert>Yoga</Inert>
                        <Inert>Cycling</Inert>
                      </span>
                    )}
                    {good && failure === 'cant' && (
                      <span className="flex">
                        <Inert>Email it to me</Inert>
                      </span>
                    )}
                    {good && failure === 'wrong' && (
                      <span className="pointer-events-none flex items-center gap-snug text-sm text-demo-muted">
                        <span className="inline-flex items-center gap-1">
                          <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
                          Try again
                        </span>
                        <HandThumbUpIcon role="img" aria-label="Good answer" className="h-4 w-4" />
                        <HandThumbDownIcon role="img" aria-label="Bad answer" className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                  {failure === 'wrong' && (
                    // A note outside the chat, so learners can see the confident answer is false.
                    <span data-testid="fail-truth" className="flex items-center gap-1 text-sm text-text-primary">
                      <ExclamationCircleIcon aria-hidden="true" className="h-4 w-4 flex-none text-status-error" />
                      Wrong: the pool actually closes at 9 pm.
                    </span>
                  )}
                </div>
              </div>
            )}

            <div
              data-testid="fail-input"
              aria-hidden="true"
              className={`pointer-events-none mt-auto rounded-pill border border-demo-border px-snug py-tight text-base ${
                kept ? 'text-demo-text' : 'text-demo-muted'
              }`}
            >
              {kept ?? PLACEHOLDER}
            </div>
          </div>
        </ProductWindow>
      </div>
    </div>
  );
}

export function WhenItFailsExplainer({ section }: { section: WhenItFailsExplainerSection }) {
  const FAILS = section.failures;
  const [failure, setFailure] = useState<FailId | null>(null);
  const [seen, setSeen] = useState<FailId[]>([]);

  const pick = (id: FailId) => {
    setFailure(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };
  const reset = () => {
    setFailure(null);
    setSeen([]);
  };

  const current = FAILS.find((f) => f.id === failure);

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${seen.length} of ${FAILS.length} seen`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        {/* The card above the pills: what to look for, then the rule. Reset sits here, in reach. */}
        <div
          data-testid="fail-card"
          className="flex flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default"
        >
          <div className="flex items-start justify-between gap-snug">
            <div aria-live="polite" className="flex min-w-0 flex-col gap-tight">
              {!current ? (
                <>
                  <span className="font-bold text-text-primary">What to look for</span>
                  <p className="m-0 text-base leading-relaxed text-text-primary">{section.card.idle}</p>
                </>
              ) : (
                <div key={current.id} className="explainer-fade flex flex-col gap-tight">
                  <span className="font-bold text-text-primary">{current.name}</span>
                  <p className="m-0 text-base leading-relaxed text-text-primary">{current.rule}</p>
                </div>
              )}
            </div>
            <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} flex-none text-sm`}>
              Reset
            </button>
          </div>
        </div>

        <div role="group" aria-label={section.pickLabel} className="flex flex-wrap gap-tight">
          {FAILS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={failure === f.id}
              onClick={() => pick(f.id)}
              className={`${PILL_BUTTON} ${failure === f.id ? PILL_ON : PILL_OFF} ${!failure && f.id === 'understand' ? 'explainer-nudge' : ''}`}
            >
              {f.name}
              {seen.includes(f.id) && failure !== f.id && <CheckIcon aria-hidden="true" className="ml-1 inline h-4 w-4" />}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-loose md:grid-cols-2 md:items-stretch">
          <Chat side="bad" label={section.compare.bad} failure={failure} />
          <Chat side="good" label={section.compare.good} failure={failure} />
        </div>
      </div>
    </ExplainerShell>
  );
}
