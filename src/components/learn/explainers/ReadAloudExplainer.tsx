'use client';

/**
 * Lesson 9, "Read it aloud" (2026-12-17). Replaces the paragraph and the old
 * annotated preview under "Hearing the conversation". Pick a moment in one
 * gym chat and see, in two chats side by side, what a screen reader says:
 * most chats (red) next to one done well (green). Same layout as lesson 7:
 * rule card on top, pills, then the two chats at one fixed height.
 *
 * The wording lives in guides.ts; the chats and what is said are drawn here.
 */

import { useState } from 'react';
import {
  ArrowPathIcon,
  CheckIcon,
  DocumentDuplicateIcon,
  HandThumbDownIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import type { ReadAloudExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type MomentId = ReadAloudExplainerSection['moments'][number]['id'];
type Side = 'bad' | 'good';

const ASK = 'Can I pause it for a month?';
const ANSWER = 'Yes, you can pause for up to 2 months at no charge.';

/** What the screen reader says at each moment. `null` means it says nothing. */
const SAYS: Record<MomentId, Record<Side, string | null>> = {
  sent: { bad: ASK, good: `You said: ${ASK}` },
  typing: { bad: null, good: 'Gym help is typing.' },
  reply: { bad: null, good: `Gym help said: ${ANSWER}` },
  buttons: { bad: 'Button. Button. Button.', good: 'Copy answer, button. Try again, button. Bad answer, button.' },
};

/** Why the silence matters, shown when it says nothing. */
const SILENT: Partial<Record<MomentId, string>> = {
  typing: 'Nothing. The dots pulse, but they have no idea it’s working.',
  reply: 'Nothing. The answer is there, but they have to go looking for it.',
};

const ORDER: MomentId[] = ['sent', 'typing', 'reply', 'buttons'];

/** The part of the chat a moment is about gets a ring, so sighted learners can follow along. */
function ring(on: boolean) {
  return on ? 'ring-2 ring-demo-brand ring-offset-2 ring-offset-demo-surface' : '';
}

function Chat({ side, label, moment }: { side: Side; label: string; moment: MomentId | null }) {
  const good = side === 'good';
  const at = moment ? ORDER.indexOf(moment) : -1;
  const says = moment ? SAYS[moment][side] : null;

  return (
    <div data-testid={`aloud-${side}`} className="flex min-w-0 flex-col gap-tight">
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
          {/* What is on screen. Both chats look the same: the difference is only in what is heard. */}
          <div aria-hidden="true" className="pointer-events-none flex min-h-[13rem] flex-col gap-snug p-snug">
            {at >= 0 && (
              <div
                className={`max-w-[85%] self-end rounded-card bg-demo-sent px-snug py-tight text-base text-demo-text ${ring(moment === 'sent')}`}
              >
                {ASK}
              </div>
            )}
            {moment === 'typing' && (
              <div className={`flex gap-1 self-start rounded-card bg-demo-bubble px-snug py-snug ${ring(true)}`}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-pulse rounded-pill bg-demo-muted motion-reduce:animate-none"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            )}
            {at >= 2 && (
              <div className="flex max-w-[85%] flex-col gap-tight self-start">
                <div
                  className={`rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text ${ring(moment === 'reply')}`}
                >
                  {ANSWER}
                </div>
                {at >= 3 && (
                  <span className={`flex items-center gap-snug self-start rounded-input px-tight py-1 text-demo-muted ${ring(true)}`}>
                    <DocumentDuplicateIcon className="h-4 w-4" />
                    <ArrowPathIcon className="h-4 w-4" />
                    <HandThumbDownIcon className="h-4 w-4" />
                  </span>
                )}
              </div>
            )}
            {!moment && <p className="m-auto text-sm text-demo-muted">Pick a moment above.</p>}
          </div>

          {/* What the screen reader says. */}
          <div
            data-testid="aloud-says"
            className="flex min-h-[4.5rem] items-start gap-tight border-t border-demo-border bg-demo-bubble px-snug py-tight"
          >
            {moment && !says ? (
              <SpeakerXMarkIcon aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-demo-muted" />
            ) : (
              <SpeakerWaveIcon aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-demo-brand-strong" />
            )}
            <span className="flex flex-col">
              <span className="text-sm text-demo-muted">Screen reader says</span>
              {moment ? (
                <span key={moment} className="explainer-fade text-base leading-relaxed text-demo-text">
                  {says ? `“${says}”` : SILENT[moment]}
                </span>
              ) : (
                <span className="text-base text-demo-muted">…</span>
              )}
            </span>
          </div>
        </ProductWindow>
      </div>
    </div>
  );
}

export function ReadAloudExplainer({ section }: { section: ReadAloudExplainerSection }) {
  const MOMENTS = section.moments;
  const [moment, setMoment] = useState<MomentId | null>(null);
  const [heard, setHeard] = useState<MomentId[]>([]);

  const pick = (id: MomentId) => {
    setMoment(id);
    setHeard((h) => (h.includes(id) ? h : [...h, id]));
  };
  const reset = () => {
    setMoment(null);
    setHeard([]);
  };

  const current = MOMENTS.find((m) => m.id === moment);

  return (
    <ExplainerShell
      wide
      instruction={section.instruction}
      title={section.title}
      status={`${heard.length} of ${MOMENTS.length} heard`}
      quiet
    >
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        {/* The card above the pills: what to look for, then the rule. Reset sits here, in reach. */}
        <div
          data-testid="aloud-card"
          className="flex flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default"
        >
          <div className="flex items-start justify-between gap-snug">
            <div aria-live="polite" className="flex min-w-0 flex-col gap-tight">
              <span key={current?.id ?? 'idle'} className="explainer-fade font-bold text-text-primary">
                {current ? current.name : 'What to listen for'}
              </span>
              <p className="m-0 text-base leading-relaxed text-text-primary">{current ? current.rule : section.card.idle}</p>
            </div>
            <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} flex-none text-sm`}>
              Reset
            </button>
          </div>
        </div>

        <div role="group" aria-label={section.pickLabel} className="flex flex-wrap gap-tight">
          {MOMENTS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={moment === m.id}
              onClick={() => pick(m.id)}
              className={`${PILL_BUTTON} ${moment === m.id ? PILL_ON : PILL_OFF} ${!moment && i === 0 ? 'explainer-nudge' : ''}`}
            >
              {m.name}
              {/* Space for the tick is always kept, so a pill never changes size when it gets one. */}
              <CheckIcon aria-hidden="true" className={`ml-1 inline h-4 w-4 flex-none ${heard.includes(m.id) ? '' : 'invisible'}`} />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-loose md:grid-cols-2">
          <Chat side="bad" label={section.compare.bad} moment={moment} />
          <Chat side="good" label={section.compare.good} moment={moment} />
        </div>
      </div>
    </ExplainerShell>
  );
}
