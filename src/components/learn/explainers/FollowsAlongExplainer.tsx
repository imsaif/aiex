'use client';

/**
 * Lesson 6, "What people expect it to follow" (rebuilt 2026-12-16). The same
 * three follow-ups go to a chat that remembers and one that forgets, side by
 * side, with one tap, so the reader sees what losing the thread costs. A
 * card under the follow-ups says what happened in each.
 *
 * The wording lives in guides.ts; the chat script is drawn here.
 */

import { useState } from 'react';
import { ArrowUturnUpIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

import type { FollowsAlongExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, ProductWindow } from './ExplainerShell';

type FollowId = FollowsAlongExplainerSection['followUps'][number]['id'];

const HISTORY: { me: boolean; text: string }[] = [
  { me: true, text: 'Can I pause my membership?' },
  { me: false, text: 'Yes, for one to three months. It’s free, and your renewal date moves back by the same time.' },
  { me: true, text: 'Book me a cycling class this week.' },
  {
    me: false,
    text: 'Cycling is on Tuesday at 6 pm in Studio 2, 45 minutes with Sam. There are 4 spots left. Shall I book it?',
  },
];

/** Which earlier message each follow-up depends on, and both replies. */
const SCRIPT: Record<FollowId, { refersTo: number; remembers: string; forgets: string }> = {
  back: {
    refersTo: 3,
    remembers: 'Cycling, Tuesday 6 pm, Studio 2. Book it?',
    forgets: 'Shorter than what? Paste in what you’d like shortened.',
  },
  course: {
    refersTo: 2,
    remembers: 'Thursday has cycling at 7 am and 6 pm. Which one shall I book?',
    forgets: 'What would you like to do on Thursday?',
  },
  return: {
    refersTo: 1,
    remembers: 'Open Membership and tap Pause, or I can start it from 1 February for you.',
    forgets: 'I’m not sure what you’d like to pause. Can you tell me more?',
  },
};

/** The follow-up with the word that leans on an earlier message underlined. */
function MarkWord({ text, word }: { text: string; word: string }) {
  const at = text.indexOf(word);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent font-semibold text-inherit underline decoration-2 underline-offset-4">{word}</mark>
      {text.slice(at + word.length)}
    </>
  );
}

type Kind = 'remembers' | 'forgets';

/** One of the two chats: the same history, then the follow-up and this chat's reply. */
function ChatPanel({
  kind,
  label,
  sent,
}: {
  kind: Kind;
  label: string;
  sent: FollowsAlongExplainerSection['followUps'][number] | undefined;
}) {
  const remembers = kind === 'remembers';
  const script = sent ? SCRIPT[sent.id] : null;
  const referredIndex = remembers && script ? script.refersTo : -1;
  return (
    <div data-testid={`chat-${kind}`} className="flex min-w-0 flex-col gap-tight">
      <p className="m-0 flex items-center gap-tight text-base font-bold text-text-primary">
        {/* Same marks as the practice screens: green tick for the one that remembers, red cross for the one that forgets. */}
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 flex-none items-center justify-center rounded-pill text-text-primary ${remembers ? 'bg-status-success/15' : 'bg-status-error/15'}`}
        >
          {remembers ? <CheckIcon className="h-3 w-3" strokeWidth={3} /> : <XMarkIcon className="h-3 w-3" strokeWidth={3} />}
        </span>
        {label}
      </p>
      <div className={`flex flex-1 flex-col rounded-card ring-2 [&>div]:flex-1 ${remembers ? 'ring-status-success' : 'ring-status-error'}`}>
        <ProductWindow product="Gym help">
          <div className="flex flex-col p-snug">
            {HISTORY.map((m, i) => {
              const prev = HISTORY[i - 1];
              const referred = referredIndex === i;
              return (
                <div
                  key={m.text}
                  className={`flex flex-col ${m.me ? 'items-end' : 'items-start'} ${!prev ? '' : prev.me === m.me ? 'mt-tight' : 'mt-default'}`}
                >
                  <div
                    data-referred={referred ? 'true' : undefined}
                    className={`max-w-[85%] rounded-card px-snug py-tight text-base leading-relaxed transition-shadow duration-200 ease-out motion-reduce:transition-none ${
                      m.me ? 'bg-demo-sent text-demo-text' : 'bg-demo-bubble text-demo-text'
                    } ${referred ? 'ring-2 ring-demo-brand ring-offset-2 ring-offset-demo-surface' : ''}`}
                  >
                    {m.text}
                  </div>
                  {referred && sent && (
                    <span className="explainer-fade mt-1 flex items-center gap-1 text-base font-medium text-demo-brand-strong">
                      <ArrowUturnUpIcon aria-hidden="true" className="h-4 w-4" />
                      {sent.points}
                    </span>
                  )}
                </div>
              );
            })}

            {sent && script && (
              <div key={sent.id} className="explainer-fade flex flex-col">
                <div className="mt-default flex justify-end">
                  <div
                    data-testid="follow-up-sent"
                    className="max-w-[85%] rounded-card bg-demo-sent px-snug py-tight text-base leading-relaxed text-demo-text"
                  >
                    {remembers ? <MarkWord text={sent.say} word={sent.word} /> : sent.say}
                  </div>
                </div>
                <div className="mt-default flex justify-start">
                  <div
                    data-testid="follow-up-reply"
                    className="max-w-[85%] rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text"
                  >
                    {script[kind]}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ProductWindow>
      </div>
    </div>
  );
}

export function FollowsAlongExplainer({ section }: { section: FollowsAlongExplainerSection }) {
  const FOLLOW = section.followUps;
  const [sent, setSent] = useState<FollowId | null>(null);
  const [tried, setTried] = useState<FollowId[]>([]);

  const send = (id: FollowId) => {
    setSent(id);
    setTried((t) => (t.includes(id) ? t : [...t, id]));
  };
  const reset = () => {
    setSent(null);
    setTried([]);
  };

  const current = FOLLOW.find((f) => f.id === sent);

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${tried.length} of ${FOLLOW.length} tried`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        {/* One row of follow-ups: a tap sends to both chats at once. */}
        <div className="flex flex-col gap-tight">
          <p id="follow-ups-hint" className="m-0 text-sm font-medium text-text-secondary">
            {section.chipsHint}
          </p>
          <div role="group" aria-label="Follow-ups" aria-describedby="follow-ups-hint" className="flex flex-wrap gap-tight">
            {FOLLOW.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={sent === f.id}
                onClick={() => send(f.id)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-pill border px-snug py-1 text-base transition-colors duration-150 ease-out motion-reduce:transition-none ${
                  sent === f.id
                    ? 'border-demo-brand bg-demo-brand text-demo-on-brand'
                    : 'border-demo-border bg-demo-surface text-demo-text hover:border-demo-brand-border'
                } ${!sent && f.id === 'back' ? 'explainer-nudge' : ''}`}
              >
                {f.say}
                {tried.includes(f.id) && <CheckIcon aria-hidden="true" className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-loose md:grid-cols-2 lg:grid-cols-[1fr_1fr_16rem]">
          <ChatPanel kind="remembers" label={section.modes.remembers} sent={current} />
          <ChatPanel kind="forgets" label={section.modes.forgets} sent={current} />
          {/* The card beside the chats (under them on smaller screens): what to watch, then what happened in each chat. Reset sits here, in reach. */}
          <div
            data-testid="follow-card"
            className="flex flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default md:col-span-2 lg:col-span-1 lg:mt-roomy"
          >
            <div className="flex flex-col items-start gap-default">
              <div aria-live="polite" className="flex w-full min-w-0 flex-col gap-snug">
                {!current ? (
                  <>
                    <span className="font-bold text-text-primary">What to watch</span>
                    <p className="m-0 text-base leading-relaxed text-text-primary">{section.card.idle}</p>
                  </>
                ) : (
                  <div key={current.id} className="explainer-fade flex flex-col gap-snug">
                    <span className="font-bold text-text-primary">{current.name}</span>
                    <dl className="m-0 flex flex-col gap-1 text-base">
                      <dt className="text-sm text-text-secondary [&:not(:first-child)]:mt-tight">You said</dt>
                      <dd className="m-0 font-semibold text-text-primary">“{current.word}”</dd>
                      <dt className="text-sm text-text-secondary [&:not(:first-child)]:mt-tight">{section.modes.remembers}</dt>
                      <dd className="m-0 font-semibold text-text-primary">Took it as {current.linksTo}</dd>
                      <dt className="text-sm text-text-secondary [&:not(:first-child)]:mt-tight">{section.modes.forgets}</dt>
                      <dd className="m-0 font-semibold text-text-primary">{current.lost}</dd>
                    </dl>
                    <p className="m-0 border-t border-border-secondary pt-snug text-base leading-relaxed text-text-primary">
                      {current.rule}
                    </p>
                  </div>
                )}
              </div>
              <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} flex-none text-sm`}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
