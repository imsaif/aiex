'use client';

/**
 * Lesson 5, "Three kinds of suggestion": one gym chat with all three in
 * their places (2026-12-15). Starters fill the empty chat, follow-ups sit
 * just above the input and change with each reply, quick actions are always
 * there. Replaces the list and the old blue preview.
 *
 * The wording lives in guides.ts; the chat script is drawn here.
 */

import { useState } from 'react';
import { CalendarDaysIcon, CheckIcon, PlusIcon } from '@heroicons/react/24/outline';

import type { SuggestionsInUseExplainerSection } from '@/types/lesson';
import { ExplainerShell, ProductWindow } from './ExplainerShell';

type KindId = SuggestionsInUseExplainerSection['kinds'][number]['id'];

const STARTERS: { label: string; ask: string }[] = [
  { label: 'Book a class', ask: 'Book me a class this week.' },
  { label: 'Pause my membership', ask: 'Can I pause my membership?' },
  { label: 'Plan a workout', ask: 'Plan a workout for today.' },
];

/** Each message the person can send: the reply, and the follow-ups that fit it. */
const REPLIES: Record<string, { reply: string; next: string[] }> = {
  'Book me a class this week.': {
    reply: 'Cycling is on Tuesday at 6 pm in Studio 2, with 4 spots left. Shall I book it?',
    next: ['Make it Thursday instead', 'Book it'],
  },
  'Can I pause my membership?': {
    reply: 'Yes, for one to three months. It’s free, and your renewal date moves back by the same time.',
    next: ['Pause it from 1 February', 'What happens to my bookings?'],
  },
  'Plan a workout for today.': {
    reply: 'A 40-minute full-body session: 10 minutes on the bike, then squats, rows and press-ups, three rounds of each.',
    next: ['Make it 20 minutes', 'Go easy on my knees'],
  },
  'Make it Thursday instead': { reply: 'Thursday has cycling at 7 am and 6 pm. Which one?', next: ['6 pm', '7 am'] },
  'Book it': { reply: 'Booked: cycling, Tuesday 6 pm, Studio 2. See you there.', next: ['Add it to my calendar'] },
  '6 pm': { reply: 'Booked: cycling, Thursday 6 pm, Studio 2.', next: ['Add it to my calendar'] },
  '7 am': { reply: 'Booked: cycling, Thursday 7 am, Studio 1.', next: ['Add it to my calendar'] },
  'Add it to my calendar': { reply: 'Added to your calendar, with a reminder an hour before.', next: [] },
  'Pause it from 1 February': { reply: 'Done. Your membership is paused from 1 February to 1 March.', next: ['Undo the pause'] },
  'What happens to my bookings?': { reply: 'Classes during the pause are cancelled, and you’ll get an email listing them.', next: ['Pause it from 1 February'] },
  'Show my bookings.': { reply: 'Your next class: yoga, Friday 7 am, Studio 1.', next: ['Book a class'] },
  'Book a class': { reply: 'Cycling is on Tuesday at 6 pm in Studio 2, with 4 spots left. Shall I book it?', next: ['Make it Thursday instead', 'Book it'] },
  'Undo the pause': { reply: 'The pause is cancelled. Your membership carries on as normal.', next: [] },
  'Make it 20 minutes': { reply: 'Five minutes on the bike, then two rounds of squats, rows and press-ups.', next: ['Go easy on my knees'] },
  'Go easy on my knees': { reply: 'Swap squats for glute bridges and the bike for the rowing machine.', next: ['Make it 20 minutes'] },
};
const FALLBACK = { reply: 'Done. Anything else?', next: [] as string[] };

export function SuggestionsInUseExplainer({ section }: { section: SuggestionsInUseExplainerSection }) {
  const KINDS = section.kinds;
  const [sent, setSent] = useState<string[]>([]);
  const [used, setUsed] = useState<KindId[]>([]);

  const markUsed = (k: KindId) => setUsed((u) => (u.includes(k) ? u : [...u, k]));
  const send = (ask: string, kind: KindId) => {
    setSent((s) => [...s, ask]);
    markUsed(kind);
  };
  const newConversation = () => {
    setSent([]);
    markUsed('quick-actions');
  };
  const reset = () => {
    setSent([]);
    setUsed([]);
  };

  const last = sent.length ? (REPLIES[sent[sent.length - 1]] ?? FALLBACK) : null;
  const followUps = last?.next ?? [];
  const showing: KindId = sent.length === 0 ? 'starters' : 'follow-ups';
  const chip =
    'inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1 rounded-pill border border-demo-brand-border bg-demo-surface px-snug text-sm font-medium text-demo-brand-strong transition-colors duration-150 ease-out hover:bg-demo-bubble motion-reduce:transition-none';
  const action =
    'inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1 rounded-input px-tight text-sm text-demo-muted transition-colors duration-150 ease-out hover:text-demo-text motion-reduce:transition-none';

  return (
    <ExplainerShell wide
      instruction={section.instruction}
      title={section.title}
      status={`${used.length} of ${KINDS.length} used`}
      onReset={reset}
      quiet
    >
      <div className="flex flex-col gap-loose md:flex-row-reverse md:items-start">
        {/* The three kinds, with the one in play marked. On wide screens it sits right of the chat. */}
        <ul className="m-0 flex min-w-0 list-none flex-col gap-tight p-0 md:flex-1">
          {KINDS.map((k) => {
            const now = k.id === showing;
            return (
              <li
                key={k.id}
                data-kind={k.id}
                className={`flex flex-col gap-1 rounded-card border p-snug transition-colors duration-200 ease-out motion-reduce:transition-none ${
                  now ? 'border-accent-primary bg-surface-primary' : 'border-border-secondary bg-surface-primary'
                }`}
              >
                <span className="flex items-center gap-tight">
                  <span className="font-bold text-text-primary">{k.name}</span>
                  {used.includes(k.id) && <CheckIcon aria-hidden="true" className="h-4 w-4 text-explainer-cue" />}
                  {now && <span className="ml-auto text-sm font-medium text-explainer-cue">Showing now</span>}
                  {k.id === 'quick-actions' && <span className="ml-auto text-sm text-text-secondary">Always there</span>}
                </span>
                <span className="text-sm leading-relaxed text-text-secondary">{k.rule}</span>
              </li>
            );
          })}
        </ul>

        <div className="md:w-[26rem] md:flex-none">
          <ProductWindow product="Gym help">
            <div className="flex min-h-[24rem] flex-col">
              <div className="flex flex-1 flex-col gap-tight p-snug">
                {sent.length === 0 ? (
                  <div className="m-auto flex flex-col items-center gap-snug">
                    <span className="text-sm text-demo-muted">How can I help today?</span>
                    <div role="group" aria-label="Starters" className="flex flex-wrap justify-center gap-tight">
                      {STARTERS.map((s, i) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => send(s.ask, 'starters')}
                          className={`${chip} ${i === 0 ? 'explainer-nudge' : ''}`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  sent.map((ask, i) => (
                    <div key={`${ask}-${i}`} className="explainer-fade flex flex-col gap-tight">
                      <div className="flex justify-end">
                        <div className="max-w-[75%] rounded-card bg-demo-sent px-snug py-tight text-sm leading-relaxed text-demo-text">
                          {ask}
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div
                          data-testid="suggest-reply"
                          className="max-w-[75%] rounded-card bg-demo-bubble px-snug py-tight text-sm leading-relaxed text-demo-text"
                        >
                          {(REPLIES[ask] ?? FALLBACK).reply}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Follow-ups sit just above the input, where the eyes go next. */}
              <div className="flex flex-col gap-tight border-t border-demo-border p-snug">
                {followUps.length > 0 && (
                  <div key={sent.length} role="group" aria-label="Follow-ups" className="explainer-fade flex flex-wrap gap-tight">
                    {followUps.map((f) => (
                      <button key={f} type="button" onClick={() => send(f, 'follow-ups')} className={chip}>
                        {f}
                      </button>
                    ))}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none rounded-pill border border-demo-border bg-demo-surface px-default py-tight text-sm text-demo-muted"
                >
                  Ask about classes or your membership…
                </div>
                <div className="flex gap-tight">
                  <button type="button" onClick={newConversation} className={action}>
                    <PlusIcon aria-hidden="true" className="h-4 w-4" />
                    New conversation
                  </button>
                  <button type="button" onClick={() => send('Show my bookings.', 'quick-actions')} className={action}>
                    <CalendarDaysIcon aria-hidden="true" className="h-4 w-4" />
                    My bookings
                  </button>
                </div>
              </div>
            </div>
          </ProductWindow>
        </div>
      </div>
    </ExplainerShell>
  );
}
