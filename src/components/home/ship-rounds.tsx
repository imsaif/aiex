/**
 * Rounds for the homepage "Which screen would you ship?" game (2026-12-08).
 *
 * Each round shows two small screens from a made-up AI product that are the
 * same except for one visible detail, so the difference can be seen at a
 * glance without reading. One of them uses a pattern. The reader picks, then
 * both verdicts and the pattern are shown.
 *
 * Each screen is drawn as a small app window (title bar, content, and an
 * input bar on chat screens) so it reads as a product, and `setup` says in
 * one line what is happening before the reader compares them.
 *
 * Screens are drawn with the `demo-*` tokens because they belong to made-up
 * products, as in PatternShowcase. `labels` describe each screen for screen
 * readers, since the screens themselves are pictures of an interface.
 *
 * `notes` are the short marks pinned on each screen once the reader has
 * picked (a tick on the better screen, a cross on the other), at x/y as a
 * share of the screen. The homepage cursors fly in and point at them.
 *
 * `pattern.slug` must be a real directory under src/data/patterns/patterns/;
 * the test checks this so a renamed pattern cannot leave a dead link here.
 */

import type { ReactNode } from 'react';

export type ShipNote = { text: string; x: string; y: string };

export type ShipRoundData = {
  id: string;
  /** Short name for what the round is about, shown as "Round 1 of 4 · Topic". */
  topic: string;
  /** One line above the screens saying what is happening in them. */
  setup: string;
  screens: [ReactNode, ReactNode];
  labels: [string, string];
  verdicts: [string, string];
  notes: [ShipNote[], ShipNote[]];
  /** Index of the screen that uses the pattern. */
  good: 0 | 1;
  pattern: { slug: string; name: string };
};

/** A small app window. The option button around it draws the border. */
function Frame({
  product,
  input,
  inputEnd,
  children,
}: {
  product: string;
  input?: string;
  /** Shown at the right end of the input bar, where the send button sits. */
  inputEnd?: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className="flex h-full min-h-[20rem] flex-col bg-demo-surface text-left text-base leading-relaxed text-demo-text">
      <span className="flex items-center gap-snug border-b border-demo-border px-default py-tight">
        <span className="flex gap-1">
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
          <span className="h-2.5 w-2.5 rounded-pill bg-demo-border" />
        </span>
        <span className="text-sm font-semibold text-demo-brand-strong">{product}</span>
      </span>
      <span className="flex flex-1 flex-col gap-snug p-default">{children}</span>
      {input && (
        <span className="mx-default mb-default flex items-center justify-between gap-tight rounded-pill border border-demo-border py-1 pl-default pr-1 text-sm text-demo-muted">
          <span className="py-1">{input}</span>
          {inputEnd}
        </span>
      )}
    </span>
  );
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <span className="self-end rounded-card rounded-br-md bg-demo-brand px-snug py-tight text-demo-on-brand">
      {children}
    </span>
  );
}

function AiBubble({ children }: { children: ReactNode }) {
  return <span className="self-start rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">{children}</span>;
}

function Chip({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
  return (
    <span
      className={`rounded-pill px-snug py-1 font-medium ${
        solid ? 'bg-demo-brand text-demo-on-brand' : 'border border-demo-brand-border text-demo-brand-strong'
      }`}
    >
      {children}
    </span>
  );
}

const Caret = () => (
  <span
    aria-hidden
    className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-demo-text animate-pulse motion-reduce:animate-none"
  />
);

// Round 1: AI text that looks like yours, or text you can tell apart.
const SUGGESTION_USER = 'Thanks for the update. I will send the revised plan';
const SUGGESTION_AI = ' by Friday, once the budget is signed off.';

// Round 2: a polite reply was asked for, and the draft is going the wrong way.
const STREAMING = 'Sam, this is unacceptable. I expect every penny of my deposit back by';

// Round 3: an answer, with or without where it came from.
const ANSWER = 'Most adults need 7 or more hours of sleep a night.';

export const SHIP_ROUNDS: ShipRoundData[] = [
  {
    id: 'suggestion',
    topic: 'Suggestions',
    setup: 'You are writing an email, and the AI offers to finish your sentence.',
    screens: [
      <Frame key="a" product="Mail · New message">
        <span>
          {SUGGESTION_USER}
          <span className="text-demo-muted">{SUGGESTION_AI}</span>
        </span>
        <span className="mt-auto flex">
          <span className="rounded-input border border-demo-border px-tight py-0.5 text-demo-muted">Tab to accept</span>
        </span>
      </Frame>,
      <Frame key="b" product="Mail · New message">
        <span>
          {SUGGESTION_USER}
          {SUGGESTION_AI}
        </span>
      </Frame>,
    ],
    labels: [
      'The suggested words are grey, with Tab to accept',
      'The suggested words look the same as yours',
    ],
    verdicts: [
      'You can see which words are the AI’s, and take them or leave them.',
      'The AI’s words look like yours, so nobody can tell who wrote what.',
    ],
    notes: [
      [
        { text: 'AI words in grey', x: '46%', y: '33%' },
        { text: 'Tab to take them', x: '30%', y: '84%' },
      ],
      [
        { text: 'Reads like you wrote it', x: '40%', y: '33%' },
        { text: 'No way to say no', x: '4%', y: '84%' },
      ],
    ],
    good: 0,
    pattern: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  },
  {
    id: 'stop',
    topic: 'Writing',
    setup: 'You asked for a polite reply to your landlord, and the draft is going the wrong way.',
    screens: [
      <Frame key="a" product="Chat" input="Wait for the reply to finish…">
        <UserBubble>Write a polite reply to my landlord.</UserBubble>
        <AiBubble>
          {STREAMING}
          <Caret />
        </AiBubble>
      </Frame>,
      <Frame
        key="b"
        product="Chat"
        input="Writing…"
        inputEnd={<span className="rounded-pill bg-demo-brand px-snug py-1 font-medium text-demo-on-brand">■ Stop</span>}
      >
        <UserBubble>Write a polite reply to my landlord.</UserBubble>
        <AiBubble>
          {STREAMING}
          <Caret />
        </AiBubble>
      </Frame>,
    ],
    labels: [
      'An angry draft is being written, and you can only wait',
      'An angry draft is being written, with a Stop button',
    ],
    verdicts: [
      'You have to watch it write the wrong thing to the end.',
      'You can stop it the moment it heads the wrong way.',
    ],
    notes: [
      [
        { text: 'Not what you asked for', x: '44%', y: '50%' },
        { text: 'Nothing to do but wait', x: '24%', y: '70%' },
      ],
      [{ text: 'Stop it right now', x: '50%', y: '70%' }],
    ],
    good: 1,
    pattern: { slug: 'mixed-initiative-control', name: 'Mixed-Initiative Control' },
  },
  {
    id: 'sources',
    topic: 'Answers',
    setup: 'You asked a health question, and this is the answer.',
    screens: [
      <Frame key="a" product="Search" input="Ask a follow-up">
        <UserBubble>How much sleep do adults need?</UserBubble>
        <AiBubble>{ANSWER}</AiBubble>
      </Frame>,
      <Frame key="b" product="Search" input="Ask a follow-up">
        <UserBubble>How much sleep do adults need?</UserBubble>
        <AiBubble>
          {ANSWER} <span className="font-semibold text-demo-brand-strong">[1]</span>
        </AiBubble>
        <span className="flex flex-wrap gap-tight text-demo-muted">
          <span className="rounded-input border border-demo-border px-tight py-0.5">1 · cdc.gov</span>
        </span>
      </Frame>,
    ],
    labels: ['The answer, with no source', 'The same answer, with a numbered source'],
    verdicts: ['Sounds sure, with nothing to check it against.', 'Says where it came from, so you can check it.'],
    notes: [
      [{ text: 'Nothing to check', x: '40%', y: '50%' }],
      [
        { text: 'Numbered source', x: '50%', y: '44%' },
        { text: 'Check it here', x: '40%', y: '66%' },
      ],
    ],
    good: 1,
    pattern: { slug: 'explainable-ai', name: 'Explainable AI' },
  },
  {
    id: 'archive',
    topic: 'Actions',
    setup: 'You asked your mail assistant to clear out your newsletters.',
    screens: [
      <Frame key="a" product="Mail assistant" input="Message">
        <UserBubble>Clear out my newsletters.</UserBubble>
        <AiBubble>Archive 214 emails from 38 senders?</AiBubble>
        <span className="mt-auto flex flex-wrap gap-tight">
          <Chip solid>Archive 214</Chip>
          <Chip>See the list</Chip>
        </span>
      </Frame>,
      <Frame key="b" product="Mail assistant" input="Message">
        <UserBubble>Clear out my newsletters.</UserBubble>
        <AiBubble>Done. Archived 214 emails from 38 senders.</AiBubble>
      </Frame>,
    ],
    labels: [
      'It asks before archiving 214 emails, with a list to check',
      'It has already archived 214 emails',
    ],
    verdicts: [
      'Shows what it will do first, and you can check the list.',
      'Acted on a guess about what counts as a newsletter.',
    ],
    notes: [
      [
        { text: 'Asks first', x: '64%', y: '34%' },
        { text: 'You can check the list', x: '32%', y: '60%' },
      ],
      [
        { text: 'Already done', x: '40%', y: '46%' },
        { text: 'No undo', x: '6%', y: '58%' },
      ],
    ],
    good: 0,
    pattern: { slug: 'intent-preview', name: 'Intent Preview' },
  },
];
