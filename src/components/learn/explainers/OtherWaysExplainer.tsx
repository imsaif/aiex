'use client';

/**
 * Lesson 9, "Other ways in" (2026-12-17). Replaces the two lists "Using it
 * without a mouse" and "Seeing it clearly". The same gym chat, four ways:
 * keyboard only (Press Tab walks a focus ring round it), without colour,
 * bigger text and less motion. The card beside it lists what has to hold.
 * Same layout as lessons 8 and 11: chat left, choices and card right.
 *
 * The wording lives in guides.ts; the chat is drawn here.
 */

import { useState } from 'react';
import { ArrowPathIcon, CheckIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline';

import type { OtherWaysExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type ViewId = OtherWaysExplainerSection['views'][number]['id'];
type Stop = 'input' | 'send' | 'copy' | 'retry' | 'chip';

/** Where Tab goes, in order, and what each stop is called. */
const STOPS: { id: Stop; name: string }[] = [
  { id: 'input', name: 'Message box' },
  { id: 'send', name: 'Send' },
  { id: 'copy', name: 'Copy' },
  { id: 'retry', name: 'Try again' },
  { id: 'chip', name: 'Book a class' },
];

/** The focus ring a keyboard user follows. */
function focusRing(on: boolean) {
  return on ? 'ring-2 ring-demo-brand ring-offset-2 ring-offset-demo-surface' : '';
}

function ChatScreen({ view, stop }: { view: ViewId | null; stop: Stop | null }) {
  const keyboard = view === 'keyboard';
  const big = view === 'text';
  const still = view === 'motion';
  const at = (s: Stop) => keyboard && stop === s;
  const body = big ? 'text-lg' : 'text-base';
  const small = big ? 'text-base' : 'text-sm';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex h-[26rem] flex-col gap-snug overflow-hidden p-default transition-[filter] duration-200 [&_*]:transition-[font-size,padding] [&_*]:duration-300 motion-reduce:[&_*]:transition-none ${view === 'colour' ? 'grayscale' : ''}`}
    >
      {/* Each message has a side and a name, so colour is never the only clue. */}
      <div className="flex flex-col items-end gap-1">
        <span className={`${small} text-demo-muted`}>You · 9:41</span>
        <div className={`max-w-[85%] rounded-card bg-demo-sent px-snug py-tight ${body} leading-relaxed text-demo-text`}>
          Can I pause it for a month?
        </div>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className={`${small} text-demo-muted`}>Gym help · 9:41</span>
        <div className={`max-w-[85%] rounded-card bg-demo-bubble px-snug py-tight ${body} leading-relaxed text-demo-text`}>
          Yes, you can pause for up to 2 months at no charge.
        </div>
        <span className={`flex items-center gap-tight ${small} text-demo-muted`}>
          <span className={`inline-flex items-center gap-1 rounded-input px-1 ${focusRing(at('copy'))}`}>
            <DocumentDuplicateIcon className="h-4 w-4" />
            Copy
          </span>
          <span className={`inline-flex items-center gap-1 rounded-input px-1 ${focusRing(at('retry'))}`}>
            <ArrowPathIcon className="h-4 w-4" />
            Try again
          </span>
        </span>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className={`${small} text-demo-muted`}>Gym help</span>
        <span className="flex gap-1 rounded-card bg-demo-bubble px-snug py-snug">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-pill bg-demo-muted ${still ? '' : 'animate-bounce motion-reduce:animate-none'}`}
              style={still ? undefined : { animationDelay: `${i * 150}ms` }}
            />
          ))}
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-tight">
        <span className="flex">
          <span
            className={`rounded-pill border border-demo-brand-border px-snug py-1 ${small} text-demo-brand-strong ${focusRing(at('chip'))}`}
          >
            Book a class
          </span>
        </span>
        <div className="flex items-center gap-tight">
          <span
            className={`flex-1 rounded-pill border border-demo-border px-snug py-tight ${body} text-demo-muted ${focusRing(at('input'))}`}
          >
            Message Gym help…
            {at('input') && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-demo-text" />}
          </span>
          <span
            className={`rounded-pill bg-demo-brand px-snug py-tight ${small} font-semibold text-demo-on-brand ${focusRing(at('send'))}`}
          >
            Send
          </span>
        </div>
      </div>
    </div>
  );
}

/** A line under the chat saying what this view is showing. */
const CAPTION: Record<ViewId, string> = {
  keyboard: 'Press Tab in the card to move round the chat.',
  colour: 'Shown without colour: side and name still tell you who said what.',
  text: 'Text one size up: the bubbles grow, nothing is cut off.',
  motion: 'The dots stay still, and messages appear without sliding in.',
};

export function OtherWaysExplainer({ section }: { section: OtherWaysExplainerSection }) {
  const VIEWS = section.views;
  const [view, setView] = useState<ViewId | null>(null);
  const [tried, setTried] = useState<ViewId[]>([]);
  const [stopIndex, setStopIndex] = useState(0);

  const pick = (id: ViewId) => {
    setView(id);
    setStopIndex(0);
    setTried((t) => (t.includes(id) ? t : [...t, id]));
  };
  const reset = () => {
    setView(null);
    setStopIndex(0);
    setTried([]);
  };

  const current = VIEWS.find((v) => v.id === view);
  const stop = STOPS[stopIndex];

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${tried.length} of ${VIEWS.length} tried`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
          {/* Ways, then the rules; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="grid grid-cols-2 gap-tight">
              {VIEWS.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={view === v.id}
                  onClick={() => pick(v.id)}
                  className={`${PILL_BUTTON} ${view === v.id ? PILL_ON : PILL_OFF} justify-center whitespace-nowrap px-tight text-sm ${!view && i === 0 ? 'explainer-nudge' : ''}`}
                >
                  {v.name}
                  {/* Space for the tick is always kept, so a pill never changes size when it gets one. */}
                  <CheckIcon aria-hidden="true" className={`ml-1 inline h-4 w-4 flex-none ${tried.includes(v.id) ? '' : 'invisible'}`} />
                </button>
              ))}
            </div>

            {/* Always on screen, stretched to the chat's height, so switching never makes the layout jump. */}
            <div
              data-testid="ways-card"
              className="flex min-h-[12rem] flex-1 flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div key={current?.id ?? 'idle'} aria-live="polite" className="explainer-fade flex flex-col gap-tight">
                <span className="font-bold text-text-primary">{current ? current.name : 'What to look for'}</span>
                {current ? (
                  <ul className="m-0 flex list-none flex-col gap-tight p-0">
                    {current.rules.map((r) => (
                      <li key={r} className="flex items-start gap-tight text-base leading-relaxed text-text-primary">
                        <CheckIcon aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-explainer-cue" />
                        {r}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="m-0 text-base leading-relaxed text-text-primary">{section.card.idle}</p>
                )}
              </div>
              <p className="m-0 mt-auto min-h-[1.5rem] border-t border-border-secondary pt-snug text-sm text-text-secondary">
                {view === 'keyboard' ? (
                  <>
                    Focus on:{' '}
                    <span data-testid="ways-focus" className="font-semibold text-text-primary">
                      {stop.name}
                    </span>
                  </>
                ) : view ? (
                  CAPTION[view]
                ) : (
                  'Pick a way to use the chat.'
                )}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-tight pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
                {view === 'keyboard' && (
                  <button
                    type="button"
                    onClick={() => setStopIndex((i) => (i + 1) % STOPS.length)}
                    className={`${PILL_BUTTON} ${PILL_ON} gap-tight text-sm`}
                  >
                    Press Tab
                    <kbd className="rounded-input border border-current px-1 text-sm font-sans">⇥</kbd>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-tight md:flex-[3]">
            <ProductWindow product="Gym help">
              <div data-testid="ways-screen" data-view={view ?? 'none'}>
                <ChatScreen view={view} stop={view === 'keyboard' ? stop.id : null} />
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
