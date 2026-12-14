/**
 * "Which screen would you ship?" rounds for Building Conversational UI, one
 * per lesson, keyed by lesson slug (2026-12-14). Lesson 12, the bridge to
 * the Evals course, has none. Each round's id is
 * `conversational-ui-guide/<lesson slug>`; the registry test checks it.
 *
 * Each round tests the lesson's main rule with an everyday product, and the
 * two screens differ in that one thing. The good side alternates.
 */

import type { ShipRoundData } from '@/components/ship/types';
import { AiBubble, Chip, Frame, UserBubble } from '@/components/home/ship-rounds';

const C = 'conversational-ui-guide';

function FlightCard() {
  return (
    <span className="flex flex-col gap-1 rounded-input border border-demo-border p-snug">
      <span className="font-semibold">London to Lisbon</span>
      <span className="text-sm text-demo-muted">Fri 9 May · 08:40 · Seat 23B (middle)</span>
    </span>
  );
}

const BURNT_RICE = 'My rice burnt on the bottom again. What am I doing wrong?';

export const CONVERSATIONAL_UI_ROUNDS: Record<string, ShipRoundData> = {
  'what-is-conversational-ui-and-what-it-isnt': {
    id: `${C}/what-is-conversational-ui-and-what-it-isnt`,
    topic: 'Chat or button',
    setup: 'You want an aisle seat on your flight. This is the booking page.',
    screens: [
      <Frame key="a" product="Trips">
        <FlightCard />
        <span className="flex flex-wrap gap-tight">
          <Chip solid>Change seat</Chip>
          <Chip>Add a bag</Chip>
        </span>
        <span className="mt-auto text-sm text-demo-muted">Need something else? Ask the assistant</span>
      </Frame>,
      <Frame key="b" product="Trips" input="Tell me what you want to change">
        <FlightCard />
        <AiBubble>Hi! What would you like to do with your booking today?</AiBubble>
      </Frame>,
    ],
    labels: [
      'The booking with a Change seat button, and the assistant offered for anything else',
      'The booking with only a chat box asking what you want to do',
    ],
    verdicts: [
      'One tap does the obvious thing, and chat is there for the rest.',
      'You have to type out a request a button could have done.',
    ],
    notes: [[{ text: 'One tap', x: '8%', y: '52%' }], [{ text: 'Type it all out', x: '30%', y: '78%' }]],
    good: 0,
    pattern: { slug: 'conversational-ui', name: 'Conversational UI' },
  },

  'anatomy-of-a-chat-interface': {
    id: `${C}/anatomy-of-a-chat-interface`,
    topic: 'First message',
    setup: 'You open the help chat while looking at your bank statement.',
    screens: [
      <Frame key="a" product="Bank · Help" input="Message">
        <AiBubble>Hi! I’m an AI assistant. How can I help you today?</AiBubble>
      </Frame>,
      <Frame key="b" product="Bank · Help" input="Message">
        <AiBubble>
          I can explain payments on your March statement and help with your card. I can see this statement.
        </AiBubble>
        <span className="flex flex-wrap gap-tight text-sm">
          <Chip>What is this £12.99?</Chip>
          <Chip>Freeze my card</Chip>
        </span>
      </Frame>,
    ],
    labels: [
      'A greeting that says it is an AI assistant and asks how it can help',
      'A greeting that says what it can do and that it can see your March statement',
    ],
    verdicts: [
      'You have to guess what it knows and what it can do.',
      'You know straight away what to ask, and what it is looking at.',
    ],
    notes: [[{ text: 'Can do what?', x: '30%', y: '40%' }], [{ text: 'It sees your statement', x: '22%', y: '42%' }]],
    good: 1,
    pattern: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  },

  'building-message-bubbles-in-react': {
    id: `${C}/building-message-bubbles-in-react`,
    topic: 'Who said what',
    setup: 'You are checking what the clinic assistant told you about your appointment.',
    screens: [
      <Frame key="a" product="Clinic" input="Message">
        <UserBubble>Can I eat before my blood test?</UserBubble>
        <AiBubble>No food for 8 hours before. Water is fine.</AiBubble>
        <UserBubble>So no breakfast at 7?</UserBubble>
        <AiBubble>Right. Your test is at 9:30, so stop eating by 1:30 am.</AiBubble>
      </Frame>,
      <Frame key="b" product="Clinic" input="Message">
        <span>Can I eat before my blood test?</span>
        <span>No food for 8 hours before. Water is fine.</span>
        <span>So no breakfast at 7?</span>
        <span>Right. Your test is at 9:30, so stop eating by 1:30 am.</span>
      </Frame>,
    ],
    labels: [
      'Your messages on the right in colour, the assistant’s on the left in grey',
      'The same messages as plain lines of text, all in one column',
    ],
    verdicts: [
      'You can see at a glance which line is the clinic’s advice.',
      'You cannot tell your question from its answer without reading every line.',
    ],
    notes: [[{ text: 'The clinic’s answer', x: '30%', y: '68%' }], [{ text: 'Who said this?', x: '50%', y: '44%' }]],
    good: 0,
    pattern: { slug: 'trust-calibration', name: 'Trust Calibration' },
  },

  'typing-indicators-and-streaming-responses': {
    id: `${C}/typing-indicators-and-streaming-responses`,
    topic: 'Waiting',
    setup: 'You asked the recipe app a question. It is 10 seconds later.',
    screens: [
      <Frame key="a" product="Recipes" input="Message">
        <UserBubble>{BURNT_RICE}</UserBubble>
        <AiBubble>
          <span className="inline-flex items-center gap-tight text-demo-muted">
            <span className="h-3 w-3 rounded-pill border-2 border-demo-border border-t-demo-brand" />
            Thinking…
          </span>
        </AiBubble>
      </Frame>,
      <Frame key="b" product="Recipes" input="Message">
        <UserBubble>{BURNT_RICE}</UserBubble>
        <AiBubble>
          The heat is probably too high once the water is gone. Turn it to the lowest setting after it boils, keep the
          lid on and
          <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-demo-text" />
        </AiBubble>
      </Frame>,
    ],
    labels: ['A spinner that still says Thinking after 10 seconds', 'The answer appearing word by word as it is written'],
    verdicts: [
      'Ten seconds of a spinner, and you wonder if it froze.',
      'You are already reading the fix while it finishes.',
    ],
    notes: [[{ text: 'Still nothing', x: '30%', y: '58%' }], [{ text: 'Reading already', x: '40%', y: '74%' }]],
    good: 1,
    pattern: { slug: 'agent-status-monitoring', name: 'Agent Status Monitoring' },
  },

  'suggested-prompts-and-conversation-starters': {
    id: `${C}/suggested-prompts-and-conversation-starters`,
    topic: 'Getting started',
    setup: 'You open a new meal planner for the first time.',
    screens: [
      <Frame key="a" product="Meal planner" input="Ask about meals">
        <AiBubble>I plan meals around what you have and what you like.</AiBubble>
        <span className="mt-auto flex flex-wrap gap-tight text-sm">
          <Chip>Plan 5 dinners</Chip>
          <Chip>Use up my chicken</Chip>
          <Chip>Quick lunches</Chip>
        </span>
      </Frame>,
      <Frame key="b" product="Meal planner" input="Ask about meals">
        <AiBubble>I plan meals around what you have and what you like. Try:</AiBubble>
        <span className="flex flex-col gap-0.5 text-sm text-demo-muted">
          <span>Plan 5 dinners for a family of four on a budget</span>
          <span>What can I make with chicken, rice and spinach?</span>
          <span>Give me high protein lunches I can prep on Sunday</span>
          <span>Suggest a vegetarian week with a shopping list</span>
          <span>Make my Tuesday dinners faster</span>
          <span>Swap dairy out of this week’s plan</span>
          <span>What wine goes with Friday’s dinner?</span>
          <span>Plan a birthday dinner for 8 people</span>
        </span>
      </Frame>,
    ],
    labels: [
      'Three short starter buttons just above the message box',
      'A long list of eight example requests in small grey text',
    ],
    verdicts: [
      'Three easy ways in, one tap each.',
      'A wall of examples to read before you can start.',
    ],
    notes: [[{ text: 'Tap to start', x: '20%', y: '70%' }], [{ text: 'Too much to read', x: '34%', y: '50%' }]],
    good: 0,
    pattern: { slug: 'guided-learning', name: 'Guided Learning' },
  },

  'managing-conversation-context': {
    id: `${C}/managing-conversation-context`,
    topic: 'Remembering',
    setup: 'Last week you told the travel assistant you pay in euros. Today you ask about hotels.',
    screens: [
      <Frame key="a" product="Travel" input="Message">
        <UserBubble>Hotels in Porto for two nights?</UserBubble>
        <AiBubble>Three good options: Casa Ribeira €96, Hotel Douro €120, Rua Flores €142.</AiBubble>
      </Frame>,
      <Frame key="b" product="Travel" input="Message">
        <span className="self-center rounded-pill border border-demo-border px-snug py-0.5 text-sm text-demo-muted">
          Remembering: you pay in euros · <span className="underline">Change</span>
        </span>
        <UserBubble>Hotels in Porto for two nights?</UserBubble>
        <AiBubble>Three good options: Casa Ribeira €96, Hotel Douro €120, Rua Flores €142.</AiBubble>
      </Frame>,
    ],
    labels: [
      'Prices in euros with no sign of why',
      'The same prices, under a line saying it remembers you pay in euros, with Change',
    ],
    verdicts: [
      'It uses something you said last week without telling you.',
      'You can see what it remembered and change it.',
    ],
    notes: [[{ text: 'Why euros?', x: '40%', y: '62%' }], [{ text: 'You can see it', x: '24%', y: '26%' }]],
    good: 1,
    pattern: { slug: 'selective-memory', name: 'Selective Memory' },
  },
};
