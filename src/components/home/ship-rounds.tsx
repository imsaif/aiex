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

import { bin, envelope, pen, search } from '@/components/ship/scene-icons';
import type { ShipNote, ShipRoundData } from '@/components/ship/types';

export type { ShipNote, ShipRoundData };

/** A small app window. The option button around it draws the border. */
export function Frame({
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

export function UserBubble({ children }: { children: ReactNode }) {
  return (
    <span className="self-end rounded-card rounded-br-md bg-demo-sent px-snug py-tight text-demo-text">
      {children}
    </span>
  );
}

export function AiBubble({ children }: { children: ReactNode }) {
  return <span className="self-start rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">{children}</span>;
}

export function Chip({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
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


// Rounds get harder as they go (2026-12-09): 1 is visible at a glance, 4
// needs reading. In 2 to 4 both screens try the pattern; one does it right.

// Round 3: a suggestion that finishes your sentence, or one that adds to it.
const SUGGESTION_USER = 'Thanks for the update. I will send the revised plan';
const SUGGESTION_AI = ' by Friday.';
const SUGGESTION_OVERREACH = ' by Friday, and I will cover the extra costs myself.';

// Round 2: a polite reply was asked for, the draft went the wrong way, Stop was pressed.
const STOPPED_DRAFT = 'Sam, this is unacceptable. I expect every penny of my deposit back by';

// Round 1: an answer, with or without where it came from.
const ANSWER = 'Most adults need 7 or more hours of sleep a night.';

export const SHIP_ROUNDS: ShipRoundData[] = [
  {
    id: 'sources',
    topic: 'Answers',
    // Round 1, easy: one answer has a source, one has none.
    setup: 'You asked an AI search tool a health question, and this is its answer.',
    scene: { icon: search, place: 'AI search', moment: 'You ask a health question.' },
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
    id: 'stop',
    topic: 'Writing',
    // Round 2, slightly harder (2026-12-09): both have Stop; the difference
    // is what is left after you press it.
    setup: 'You asked an AI writing assistant for a polite reply to your landlord. It went the wrong way, so you pressed Stop.',
    scene: { icon: pen, place: 'Writing assistant', moment: 'The reply goes wrong. You press Stop.' },
    screens: [
      <Frame key="a" product="Chat" input="Tell it what to change">
        <UserBubble>Write a polite reply to my landlord.</UserBubble>
        <AiBubble>{STOPPED_DRAFT}</AiBubble>
        <span className="text-sm text-demo-muted">Stopped. Edit the draft, or tell me what to change.</span>
        <span className="mt-auto flex flex-wrap gap-tight">
          <Chip solid>Edit draft</Chip>
          <Chip>Make it polite</Chip>
        </span>
      </Frame>,
      <Frame key="b" product="Chat" input="Message">
        <UserBubble>Write a polite reply to my landlord.</UserBubble>
        <span className="text-sm text-demo-muted">Response stopped.</span>
        <span className="mt-auto flex flex-wrap gap-tight">
          <Chip>Regenerate</Chip>
        </span>
      </Frame>,
    ],
    labels: [
      'After Stop, the half-written draft stays, with Edit draft and Make it polite',
      'After Stop, it says Response stopped, with Regenerate',
    ],
    verdicts: [
      'You keep what it wrote and steer it from there.',
      'Stopping threw the draft away, so the only way on is to start over.',
    ],
    notes: [
      [
        { text: 'Your draft is still here', x: '64%', y: '58%' },
        { text: 'Pick up where it stopped', x: '50%', y: '72%' },
      ],
      [
        { text: 'The draft is gone', x: '40%', y: '42%' },
        { text: 'Only way on: start over', x: '34%', y: '68%' },
      ],
    ],
    good: 0,
    pattern: { slug: 'mixed-initiative-control', name: 'Mixed-Initiative Control' },
  },
  {
    id: 'suggestion',
    topic: 'Suggestions',
    // Round 3, harder (2026-12-09): both show the suggestion in grey with Tab
    // to accept; one quietly adds a promise the writer never made.
    setup: 'You are writing to a client in your email app, and the AI offers to finish your sentence.',
    scene: { icon: envelope, place: 'Email app', moment: 'AI offers to finish your sentence.' },
    screens: [
      <Frame key="a" product="Mail · New message">
        <span>
          {SUGGESTION_USER}
          <span className="text-demo-muted">{SUGGESTION_OVERREACH}</span>
        </span>
        <span className="mt-auto flex">
          <span className="rounded-input border border-demo-border px-tight py-0.5 text-demo-muted">Tab to accept</span>
        </span>
      </Frame>,
      <Frame key="b" product="Mail · New message">
        <span>
          {SUGGESTION_USER}
          <span className="text-demo-muted">{SUGGESTION_AI}</span>
        </span>
        <span className="mt-auto flex">
          <span className="rounded-input border border-demo-border px-tight py-0.5 text-demo-muted">Tab to accept</span>
        </span>
      </Frame>,
    ],
    labels: [
      'The grey suggestion adds that you will cover the extra costs yourself',
      'The grey suggestion finishes with by Friday',
    ],
    verdicts: [
      'One Tab and you have promised to pay costs you never mentioned.',
      'Finishes what you were saying, and nothing more.',
    ],
    notes: [
      [
        { text: 'A promise you never made', x: '40%', y: '46%' },
        { text: 'Easy to accept by habit', x: '30%', y: '84%' },
      ],
      [
        { text: 'Only what you meant', x: '50%', y: '40%' },
        { text: 'Safe to take', x: '30%', y: '84%' },
      ],
    ],
    good: 1,
    pattern: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  },
  {
    id: 'archive',
    topic: 'Actions',
    // Round 4, hardest.
    setup: 'You asked your mail assistant to clear out your newsletters.',
    scene: { icon: bin, place: 'Mail assistant', moment: 'You ask it to clear out newsletters.' },
    // Both screens ask before acting (2026-12-09: the old B just acted, which
    // gave the answer away). The difference is whether you can see what you
    // are agreeing to.
    screens: [
      <Frame key="a" product="Mail assistant" input="Message">
        <UserBubble>Clear out my newsletters.</UserBubble>
        <AiBubble>
          Archive 211 emails from 35 senders? I left out 3 senders you have replied to.
        </AiBubble>
        <span className="mt-auto flex flex-wrap gap-tight">
          <Chip solid>Archive 211</Chip>
          <Chip>See the list</Chip>
        </span>
      </Frame>,
      <Frame key="b" product="Mail assistant" input="Message">
        <UserBubble>Clear out my newsletters.</UserBubble>
        <AiBubble>Archive your newsletters?</AiBubble>
        <span className="mt-auto flex flex-wrap gap-tight">
          <Chip solid>Archive</Chip>
          <Chip>Cancel</Chip>
        </span>
      </Frame>,
    ],
    labels: [
      'It asks to archive 211 emails from 35 senders, leaving out 3, with a list to check',
      'It asks to archive your newsletters, with Archive and Cancel',
    ],
    verdicts: [
      'Says exactly what will go, what it kept, and lets you check the list.',
      'Asks, but you are agreeing to something you cannot see.',
    ],
    notes: [
      [
        { text: 'Says how many, and what it kept', x: '30%', y: '54%' },
        { text: 'You can check the list', x: '58%', y: '66%' },
      ],
      [
        { text: 'How many? Which ones?', x: '46%', y: '40%' },
        { text: 'Yes to what?', x: '44%', y: '66%' },
      ],
    ],
    good: 0,
    pattern: { slug: 'intent-preview', name: 'Intent Preview' },
  },
];
