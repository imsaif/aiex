'use client';

/**
 * Lesson 11, "Four moments" (2026-12-17). Replaces the Before / During /
 * Controls / After table. One action the assistant takes for the person
 * (cancelling next week's classes while they're away), shown at each of the
 * four moments it should speak up. Same layout as the lesson 8 voice bite:
 * the screen on the left, the moments and a card with the rule on the right.
 *
 * The wording lives in guides.ts; the screen is drawn here.
 */

import { useState, type ReactNode } from 'react';
import { ArrowRightIcon, ArrowUturnLeftIcon, CheckIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

import type { FourMomentsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type MomentId = FourMomentsExplainerSection['moments'][number]['id'];

const CLASSES = ['Monday, cycling at 6 pm', 'Wednesday, strength at 7 pm', 'Friday, yoga at 7 am'];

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

function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-[90%] flex-col gap-snug self-start rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text">
      {children}
    </div>
  );
}

/** What the chat shows at each moment. */
function Screen({ moment }: { moment: MomentId }) {
  switch (moment) {
    case 'before':
      return (
        <Bubble>
          <span>Your calendar says you’re away next week. Cancel your 3 classes?</span>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
            {CLASSES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <span className="text-sm text-demo-muted">I’ll read your calendar and your bookings, nothing else.</span>
          <span className="flex flex-wrap gap-tight">
            <Inert solid>Cancel all 3</Inert>
            <Inert>Not now</Inert>
          </span>
        </Bubble>
      );
    case 'during':
      return (
        <Bubble>
          <span className="flex items-center gap-tight">
            <span className="inline-flex items-center gap-1 rounded-pill bg-demo-brand-subtle px-tight py-0.5 text-sm font-semibold text-demo-brand-strong">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-pill bg-demo-brand motion-reduce:animate-none" />
              Working
            </span>
            Cancelling your classes…
          </span>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
            {CLASSES.map((c, i) => (
              <li key={c} className={`flex items-center gap-tight ${i > 1 ? 'text-demo-muted' : ''}`}>
                {i < 2 ? (
                  <CheckIcon aria-hidden="true" className="h-4 w-4 flex-none text-demo-brand-strong" />
                ) : (
                  <span aria-hidden="true" className="h-4 w-4 flex-none" />
                )}
                {c}
              </li>
            ))}
          </ul>
          <span className="text-sm text-demo-muted">2 of 3 done</span>
        </Bubble>
      );
    case 'controls':
      return (
        <div className="flex flex-col gap-snug">
          <div className="flex flex-col gap-tight rounded-card border border-demo-brand-border p-snug text-base text-demo-text">
            <span className="font-semibold">What Gym help can do</span>
            <span className="flex items-center justify-between gap-tight text-sm">
              Cancel bookings when you’re away
              <span
                aria-hidden="true"
                className="pointer-events-none flex h-5 w-9 items-center justify-end rounded-pill bg-demo-brand p-0.5"
              >
                <span className="h-4 w-4 rounded-pill bg-demo-surface" />
              </span>
            </span>
            <span className="flex items-center justify-between gap-tight text-sm">
              Book or pay for anything
              <span aria-hidden="true" className="pointer-events-none flex h-5 w-9 items-center rounded-pill bg-demo-border p-0.5">
                <span className="h-4 w-4 rounded-pill bg-demo-surface" />
              </span>
            </span>
            <span className="text-sm text-demo-muted">Reads: your calendar, your bookings</span>
          </div>
          <span className="text-sm text-demo-muted">Opened from the chat, right above the message box.</span>
        </div>
      );
    case 'after':
      return (
        <Bubble>
          <span>Done. I cancelled your 3 classes next week. No fee.</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-demo-brand-strong">
            View details
            <ChevronDownIcon aria-hidden="true" className="h-4 w-4 rotate-180" />
          </span>
          <dl className="m-0 flex flex-col gap-1 border-t border-demo-border pt-tight text-sm">
            <div className="flex gap-tight">
              <dt className="text-demo-muted">Did</dt>
              <dd className="m-0">Cancelled cycling, strength and yoga</dd>
            </div>
            <div className="flex gap-tight">
              <dt className="text-demo-muted">Used</dt>
              <dd className="m-0">Your calendar: away 22 to 26 Dec</dd>
            </div>
          </dl>
          <span className="flex">
            <Inert>
              <ArrowUturnLeftIcon aria-hidden="true" className="h-4 w-4" />
              Undo
            </Inert>
          </span>
        </Bubble>
      );
  }
}

export function FourMomentsExplainer({ section }: { section: FourMomentsExplainerSection }) {
  const MOMENTS = section.moments;
  const [moment, setMoment] = useState<MomentId | null>(null);
  const [seen, setSeen] = useState<MomentId[]>([]);

  const go = (id: MomentId) => {
    setMoment(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };
  const reset = () => {
    setMoment(null);
    setSeen([]);
  };

  const index = moment ? MOMENTS.findIndex((m) => m.id === moment) : -1;
  const current = index >= 0 ? MOMENTS[index] : null;
  const next = MOMENTS[index + 1];

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${seen.length} of ${MOMENTS.length} seen`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Moments, then the rule; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="grid grid-cols-4 gap-tight">
              {MOMENTS.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={moment === m.id}
                  onClick={() => go(m.id)}
                  className={`${PILL_BUTTON} ${moment === m.id ? PILL_ON : PILL_OFF} justify-center whitespace-nowrap px-tight text-sm ${!moment && i === 0 ? 'explainer-nudge' : ''}`}
                >
                  {m.name}
                  {/* Space for the tick is always kept, so a pill never changes size when it gets one. */}
                  <CheckIcon aria-hidden="true" className={`ml-1 inline h-4 w-4 flex-none ${seen.includes(m.id) ? '' : 'invisible'}`} />
                </button>
              ))}
            </div>

            {/* Always on screen, stretched to the chat's height, so stepping never makes the layout jump. */}
            <div
              data-testid="moments-card"
              className="flex min-h-[12rem] flex-1 flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div key={current?.id ?? 'idle'} aria-live="polite" className="explainer-fade flex flex-col gap-tight">
                <span className="font-bold text-text-primary">{current ? `${index + 1}. ${current.name}` : 'What to look for'}</span>
                <p className="m-0 text-base leading-relaxed text-text-primary">{current ? current.rule : section.card.idle}</p>
              </div>
              <div className="mt-auto flex flex-wrap justify-between gap-tight pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
                {(!current || next) && (
                  <button
                    type="button"
                    onClick={() => go(current ? next.id : MOMENTS[0].id)}
                    className={`${PILL_BUTTON} ${PILL_ON} gap-tight text-sm`}
                  >
                    {current ? `Next: ${next.name}` : 'Begin'}
                    <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 md:flex-[3]">
            <ProductWindow product="Gym help">
              <div data-testid="moments-screen" className="flex min-h-[20rem] flex-col p-default">
                {moment ? (
                  <div key={moment} className="explainer-fade flex flex-1 flex-col">
                    <Screen moment={moment} />
                  </div>
                ) : (
                  <p className="m-auto text-sm text-demo-muted">Pick a moment to see the chat.</p>
                )}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
