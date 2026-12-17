'use client';

/**
 * Lesson 10, "Launch check" (2026-12-17). Replaces the eight-item "Before
 * launch" list. One finished Gym help chat on the left; the checklist and a
 * card on the right. Ticking an item lights up where it lives on the screen
 * and shows its rule. Same layout as lessons 8, 9 and 11: chat at 3, helper
 * column at 2, card stretched to the chat's height. Nothing in the chat
 * appears or disappears, only the highlight moves, so the layout never jumps.
 *
 * The wording lives in guides.ts; the chat is drawn here.
 */

import { useState } from 'react';
import { ArrowPathIcon, ArrowDownIcon, CheckIcon, DocumentDuplicateIcon, HandThumbDownIcon } from '@heroicons/react/24/outline';

import type { LaunchCheckExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, ProductWindow } from './ExplainerShell';

type ItemId = LaunchCheckExplainerSection['items'][number]['id'];

/** The highlight that shows where an item lives. */
function lit(on: boolean) {
  return on ? 'ring-2 ring-status-success ring-offset-2 ring-offset-demo-surface' : '';
}

function LaunchScreen({ on }: { on: ItemId | null }) {
  const is = (id: ItemId) => on === id;

  return (
    <div aria-hidden="true" className="pointer-events-none flex h-[30rem] flex-col gap-snug p-default text-base">
      <p className={`m-0 self-start rounded-input px-tight py-1 text-sm text-demo-muted ${lit(is('sees'))}`}>
        Gym help, an assistant. Uses your bookings and calendar.
      </p>

      <div className="max-w-[85%] self-end rounded-card bg-demo-sent px-snug py-tight text-demo-text">Move my yoga class to Friday.</div>

      <div className="flex max-w-[85%] flex-col gap-1 self-start">
        <div className={`rounded-card bg-demo-bubble px-snug py-tight text-demo-text ${lit(is('access'))}`}>
          Done. Yoga is now Friday at 9 am.
        </div>
        <span className={`flex items-center gap-snug self-start rounded-input px-1 py-0.5 text-sm text-demo-muted ${lit(is('wrong'))}`}>
          <span className="inline-flex items-center gap-1">
            <DocumentDuplicateIcon className="h-4 w-4" />
            Copy
          </span>
          <span className="inline-flex items-center gap-1">
            <ArrowPathIcon className="h-4 w-4" />
            Try again
          </span>
          <span className="inline-flex items-center gap-1">
            <HandThumbDownIcon className="h-4 w-4" />
            Wrong
          </span>
        </span>
      </div>

      <div className="flex max-w-[85%] flex-col items-end gap-1 self-end">
        <div className="rounded-card bg-demo-sent px-snug py-tight text-demo-text">Book spin for Friday too.</div>
        <span className={`flex items-center gap-tight rounded-input px-1 text-sm text-status-error ${lit(is('errors'))}`}>
          Didn’t send.
          <span className="font-semibold underline">Try again</span>
        </span>
      </div>

      <div className={`flex max-w-[85%] items-end gap-tight self-start rounded-card ${lit(is('stream'))}`}>
        <div className="rounded-card bg-demo-bubble px-snug py-tight text-demo-text">
          Here are 3 Friday spin classes with space: 7 am, 12 pm and
          <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-demo-text" />
        </div>
        <span className="rounded-pill border border-demo-border px-tight py-0.5 text-sm text-demo-text">Stop</span>
      </div>

      <div className="mt-auto flex flex-col gap-tight">
        <span
          className={`flex items-center gap-1 self-center rounded-pill bg-demo-brand-subtle px-snug py-0.5 text-sm text-demo-brand-strong ${lit(is('scroll'))}`}
        >
          <ArrowDownIcon className="h-4 w-4" />
          New message
        </span>
        <span className={`flex gap-tight self-start rounded-input ${lit(is('starters'))}`}>
          <span className="rounded-pill border border-demo-brand-border px-snug py-0.5 text-sm text-demo-brand-strong">
            Book spin at 7 am
          </span>
          <span className="rounded-pill border border-demo-brand-border px-snug py-0.5 text-sm text-demo-brand-strong">See my week</span>
        </span>
        <div className="flex items-center gap-tight">
          <span className={`flex-1 rounded-pill border border-demo-border px-snug py-tight text-demo-muted ${lit(is('access'))}`}>
            Message Gym help…
          </span>
          <span className="rounded-pill bg-demo-brand px-snug py-tight text-sm font-semibold text-demo-on-brand">Send</span>
        </div>
      </div>
    </div>
  );
}

export function LaunchCheckExplainer({ section }: { section: LaunchCheckExplainerSection }) {
  const ITEMS = section.items;
  const [on, setOn] = useState<ItemId | null>(null);
  const [checked, setChecked] = useState<ItemId[]>([]);

  const pick = (id: ItemId) => {
    setOn(id);
    setChecked((c) => (c.includes(id) ? c : [...c, id]));
  };
  const reset = () => {
    setOn(null);
    setChecked([]);
  };

  const current = ITEMS.find((i) => i.id === on);

  return (
    <ExplainerShell
      wide
      instruction={section.instruction}
      title={section.title}
      status={`${checked.length} of ${ITEMS.length} checked`}
      quiet
    >
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Checklist, then the rule; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="flex flex-col gap-1">
              {ITEMS.map((item, i) => {
                const done = checked.includes(item.id);
                const active = on === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => pick(item.id)}
                    className={`flex items-center gap-tight rounded-input border px-tight py-1 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-explainer-cue ${
                      active
                        ? 'border-status-success bg-surface-primary ring-1 ring-status-success font-semibold text-text-primary'
                        : 'border-border-secondary text-text-primary hover:bg-surface-secondary'
                    } ${!on && i === 0 ? 'explainer-nudge' : ''}`}
                  >
                    {/* The box is always there; only its tick changes, so rows never shift. */}
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 flex-none items-center justify-center rounded-input border ${
                        done ? 'border-transparent bg-status-success/15 text-text-primary' : 'border-border-primary'
                      }`}
                    >
                      <CheckIcon className={`h-3 w-3 ${done ? '' : 'invisible'}`} strokeWidth={2.5} />
                    </span>
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Always on screen and stretched to the chat's height, so the two columns end level. */}
            <div
              data-testid="launch-card"
              className="flex min-h-[8rem] flex-1 flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div key={current?.id ?? 'idle'} aria-live="polite" className="explainer-fade flex flex-col gap-tight">
                <span className="font-bold text-text-primary">{current ? current.name : 'What to look for'}</span>
                <p className="m-0 text-base leading-relaxed text-text-primary">{current ? current.rule : section.card.idle}</p>
              </div>
              <div className="mt-auto pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col md:flex-[3]">
            <div data-testid="launch-screen" data-lit={on ?? 'none'} className={`rounded-card transition-shadow ${lit(on === 'phone')}`}>
              <ProductWindow product="Gym help">
                <LaunchScreen on={on} />
              </ProductWindow>
            </div>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
