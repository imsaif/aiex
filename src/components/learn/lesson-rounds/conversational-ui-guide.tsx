/**
 * "Which screen would you ship?" rounds for Building Conversational UI, one
 * per lesson, keyed by lesson slug (2026-12-14). Lesson 12, the bridge to
 * the Evals course, has none. Each round's id is
 * `conversational-ui-guide/<lesson slug>`; the registry test checks it.
 *
 * Each round tests the lesson's main rule on the same gym assistant the
 * lesson explainers use (2026-12-15), so the course tells one story. The two
 * screens differ in that one thing. The good side alternates.
 */

import { bike, calendar, card, clock, door, eye, friends, mic, offline, plaster, stopwatch } from '@/components/ship/scene-icons';
import type { ShipRoundData } from '@/components/ship/types';
import { AiBubble, Chip, Frame, UserBubble } from '@/components/home/ship-rounds';

const C = 'conversational-ui-guide';
const GYM = 'Gym help';

function ClassCard() {
  return (
    <span className="flex flex-col gap-1 rounded-input border border-demo-border p-snug">
      <span className="font-semibold">Cycling · Studio 2</span>
      <span className="text-sm text-demo-muted">Tue 14 Jan · 6 pm · 45 min with Sam</span>
    </span>
  );
}

function VoiceOrb() {
  return (
    <span aria-hidden className="mx-auto mt-tight flex h-16 w-16 items-center justify-center rounded-pill bg-demo-brand-subtle">
      <span className="h-8 w-8 rounded-pill bg-demo-brand" />
    </span>
  );
}

function Spoken({ children }: { children: string }) {
  return <span className="text-center text-sm italic text-demo-muted">Speaking: “{children}”</span>;
}

const MOVE_CLASS = 'Can you move my cycling class to Thursday?';

const KNEES = 'My knees ache after squats. What can I change?';

export const CONVERSATIONAL_UI_ROUNDS: Record<string, ShipRoundData> = {
  'what-is-conversational-ui-and-what-it-isnt': {
    id: `${C}/what-is-conversational-ui-and-what-it-isnt`,
    topic: 'Chat or button',
    setup: 'You want to move your cycling class to Thursday. This is your booking.',
    scene: { icon: calendar, place: 'Your gym’s app', moment: 'You want cycling on Thursday instead.' },
    screens: [
      <Frame key="a" product={GYM}>
        <ClassCard />
        <span className="flex flex-wrap gap-tight">
          <Chip solid>Change day</Chip>
          <Chip>Cancel</Chip>
        </span>
        <span className="mt-auto text-sm text-demo-muted">Need something else? Ask the assistant</span>
      </Frame>,
      <Frame key="b" product={GYM} input="Tell me what you want to change">
        <ClassCard />
        <AiBubble>Hi! What would you like to do with your booking today?</AiBubble>
      </Frame>,
    ],
    labels: [
      'The booking with a Change day button, and the assistant offered for anything else',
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
    setup: 'You open the help chat while looking at your gym membership.',
    scene: { icon: card, place: 'Your gym’s app', moment: 'You open the chat from your membership.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <AiBubble>Hi! I’m an AI assistant. How can I help you today?</AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <AiBubble>
          I help with your membership and class bookings. I can see your membership, which renews on 3 Jan.
        </AiBubble>
        <span className="flex flex-wrap gap-tight text-sm">
          <Chip>Can I pause it?</Chip>
          <Chip>Book a class</Chip>
        </span>
      </Frame>,
    ],
    labels: [
      'A greeting that says it is an AI assistant and asks how it can help',
      'A greeting that says what it can do and that it can see your membership',
    ],
    verdicts: [
      'You have to guess what it knows and what it can do.',
      'You know straight away what to ask, and what it is looking at.',
    ],
    notes: [[{ text: 'Can do what?', x: '30%', y: '40%' }], [{ text: 'It sees your membership', x: '22%', y: '62%' }]],
    good: 1,
    pattern: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  },

  'building-message-bubbles-in-react': {
    id: `${C}/building-message-bubbles-in-react`,
    topic: 'Who said what',
    setup: 'You are checking what the gym assistant told you about bringing a friend.',
    scene: { icon: friends, place: 'Gym assistant', moment: 'Can you bring a friend? You check its answer.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <UserBubble>Can I bring a friend to a class?</UserBubble>
        <AiBubble>Yes. Members get one free guest pass a month.</AiBubble>
        <UserBubble>So the Thursday class is fine?</UserBubble>
        <AiBubble>Yes. Arrive 10 minutes early so they can sign in at the desk.</AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <span>Can I bring a friend to a class?</span>
        <span>Yes. Members get one free guest pass a month.</span>
        <span>So the Thursday class is fine?</span>
        <span>Yes. Arrive 10 minutes early so they can sign in at the desk.</span>
      </Frame>,
    ],
    labels: [
      'Your messages on the right in colour, the assistant’s on the left in grey',
      'The same messages as plain lines of text, all in one column',
    ],
    verdicts: [
      'You can see at a glance which line is the gym’s answer.',
      'You cannot tell your question from its answer without reading every line.',
    ],
    notes: [[{ text: 'The gym’s answer', x: '6%', y: '45%' }], [{ text: 'Who said this?', x: '50%', y: '44%' }]],
    good: 0,
    pattern: { slug: 'trust-calibration', name: 'Trust Calibration' },
  },

  'typing-indicators-and-streaming-responses': {
    id: `${C}/typing-indicators-and-streaming-responses`,
    topic: 'Waiting',
    setup: 'You asked the gym assistant about your training. It is 10 seconds later.',
    scene: { icon: stopwatch, place: 'Gym assistant', moment: 'You ask about training. Ten seconds pass.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <UserBubble>{KNEES}</UserBubble>
        <AiBubble>
          <span className="inline-flex items-center gap-tight text-demo-muted">
            <span className="h-3 w-3 rounded-pill border-2 border-demo-border border-t-demo-brand" />
            Thinking…
          </span>
        </AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <UserBubble>{KNEES}</UserBubble>
        <AiBubble>
          Try lighter goblet squats with your heels on a small plate, and only go as low as feels comfortable. Swap
          lunges for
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
    setup: 'You open the gym’s new help chat for the first time.',
    scene: { icon: door, place: 'Gym assistant', moment: 'It’s your first time here.' },
    screens: [
      <Frame key="a" product={GYM} input="Ask about classes or your membership">
        <AiBubble>I help with classes, your membership and training.</AiBubble>
        <span className="mt-auto flex flex-wrap gap-tight text-sm">
          <Chip>Book a class</Chip>
          <Chip>Pause my membership</Chip>
          <Chip>Plan a workout</Chip>
        </span>
      </Frame>,
      <Frame key="b" product={GYM} input="Ask about classes or your membership">
        <AiBubble>I help with classes, your membership and training. Try:</AiBubble>
        <span className="flex flex-col gap-0.5 text-sm text-demo-muted">
          <span>Book a cycling class on Thursday evening</span>
          <span>What classes are on Saturday morning?</span>
          <span>Pause my membership for a month</span>
          <span>Make me a three-day plan for beginners</span>
          <span>When is the pool quietest?</span>
          <span>Can I bring a friend this week?</span>
          <span>Change the card I pay with</span>
          <span>Book a session with a personal trainer</span>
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
    notes: [[{ text: 'Tap to start', x: '20%', y: '44%' }], [{ text: 'Too much to read', x: '34%', y: '50%' }]],
    good: 0,
    pattern: { slug: 'guided-learning', name: 'Guided Learning' },
  },

  'managing-conversation-context': {
    id: `${C}/managing-conversation-context`,
    topic: 'Remembering',
    setup: 'Last week you told the gym assistant your knee is sore. Today you ask about classes.',
    scene: { icon: plaster, place: 'Gym assistant', moment: 'Last week: a sore knee. Today: which class?' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <UserBubble>Any classes tonight?</UserBubble>
        <AiBubble>Two good ones: yoga at 6 pm and swimming at 7 pm.</AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <span className="self-center rounded-pill border border-demo-border px-snug py-0.5 text-sm text-demo-muted">
          Remembering: your knee is sore · <span className="underline">Change</span>
        </span>
        <UserBubble>Any classes tonight?</UserBubble>
        <AiBubble>Two good ones: yoga at 6 pm and swimming at 7 pm.</AiBubble>
      </Frame>,
    ],
    labels: [
      'Two gentle classes, with no sign of why it skipped cycling and HIIT',
      'The same two classes, under a line saying it remembers your sore knee, with Change',
    ],
    verdicts: [
      'It uses something you said last week without telling you.',
      'You can see what it remembered and change it.',
    ],
    notes: [[{ text: 'Why only these?', x: '40%', y: '62%' }], [{ text: 'It shows what it remembers', x: '18%', y: '72%' }]],
    good: 1,
    pattern: { slug: 'selective-memory', name: 'Selective Memory' },
  },

  'error-handling-and-fallback-design': {
    id: `${C}/error-handling-and-fallback-design`,
    topic: 'When it fails',
    setup: 'You typed a message to the gym assistant, and the connection dropped.',
    scene: { icon: offline, place: 'Gym assistant', moment: 'You hit send. The connection drops.' },
    screens: [
      <Frame key="a" product={GYM} input={MOVE_CLASS} inputEnd={<Chip solid>Send</Chip>}>
        <AiBubble>Hi, I can help with classes and your membership.</AiBubble>
        <span className="self-end rounded-input border border-demo-border px-snug py-tight text-sm">
          Couldn’t send. <span className="font-semibold text-demo-brand-strong underline">Try again</span>
        </span>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <AiBubble>Hi, I can help with classes and your membership.</AiBubble>
        <span className="mt-auto self-center rounded-pill bg-demo-text px-snug py-1 text-sm text-demo-surface">
          Something went wrong
        </span>
      </Frame>,
    ],
    labels: [
      'A note saying it could not send, with Try again, and your message still in the box',
      'A Something went wrong banner, and the message box is empty',
    ],
    verdicts: [
      'One tap sends it again, nothing lost.',
      'Your message is gone, so you type it all again.',
    ],
    notes: [[{ text: 'Still in the box', x: '30%', y: '52%' }], [{ text: 'Your message is gone', x: '24%', y: '86%' }]],
    good: 0,
    pattern: { slug: 'error-recovery', name: 'Error Recovery' },
  },

  'voice-interface-design-patterns': {
    id: `${C}/voice-interface-design-patterns`,
    topic: 'Voice',
    setup: 'You asked the gym app out loud what classes are on tonight. This is what you see and hear.',
    scene: { icon: mic, place: 'Your gym’s app', moment: 'You ask out loud: what’s on tonight?' },
    screens: [
      <Frame key="a" product={GYM}>
        <VoiceOrb />
        <span className="text-center font-semibold">“What classes are on tonight?”</span>
        <Spoken>
          There are seven: cycling at 5, yoga at 5:30, HIIT at 6, pilates at 6:15, boxing at 6:30, swimming at 7, and
          stretch at 7:30.
        </Spoken>
      </Frame>,
      <Frame key="b" product={GYM}>
        <VoiceOrb />
        <span className="text-center font-semibold">“What classes are on tonight?”</span>
        <Spoken>There are seven. The next three are on screen.</Spoken>
        <span className="flex flex-col gap-1 text-sm">
          <span className="rounded-input border border-demo-border px-snug py-1">Cycling · 5 pm · 3 spots</span>
          <span className="rounded-input border border-demo-border px-snug py-1">Yoga · 5:30 pm · 8 spots</span>
          <span className="rounded-input border border-demo-border px-snug py-1">HIIT · 6 pm · full</span>
        </span>
      </Frame>,
    ],
    labels: [
      'It reads out seven classes, with nothing on the screen but the listening circle',
      'It says the next three are on screen, and lists them with times and spots left',
    ],
    verdicts: [
      'Seven classes read aloud, and you remember none of them.',
      'A short answer out loud, and the list where you can see it.',
    ],
    notes: [[{ text: 'Seven classes, nothing to see', x: '14%', y: '84%' }], [{ text: 'The list is on screen', x: '52%', y: '88%' }]],
    good: 1,
    pattern: { slug: 'multimodal-interaction', name: 'Multimodal Interaction' },
  },

  'accessibility-in-conversational-ui': {
    id: `${C}/accessibility-in-conversational-ui`,
    topic: 'Everyone can follow',
    setup: 'A member who cannot tell colours apart is checking what the gym assistant said.',
    scene: { icon: eye, place: 'Gym assistant', moment: 'You can’t tell colours apart.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <span className="self-end text-sm text-demo-muted">You</span>
        <UserBubble>Can I cancel tonight’s class without paying?</UserBubble>
        <span className="text-sm text-demo-muted">Assistant</span>
        <AiBubble>Yes, if you cancel before 4 pm. After that it counts as used.</AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <span className="self-end rounded-card bg-demo-brand-border px-snug py-tight text-demo-surface">
          Can I cancel tonight’s class without paying?
        </span>
        <span className="self-start rounded-card bg-demo-brand-subtle px-snug py-tight">
          Yes, if you cancel before 4 pm. After that it counts as used.
        </span>
      </Frame>,
    ],
    labels: [
      'Each message is labelled You or Assistant, in clear dark text',
      'Messages told apart only by pale colours, one in light text on a light fill',
    ],
    verdicts: [
      'Anyone can tell who said what, whatever they can see.',
      'Without colour there is no telling who said what, and one line is hard to read at all.',
    ],
    notes: [[{ text: 'Says who is speaking', x: '8%', y: '12%' }], [{ text: 'Colour only, hard to read', x: '10%', y: '62%' }]],
    good: 0,
    pattern: { slug: 'universal-access-patterns', name: 'Universal Access Patterns' },
  },

  'putting-it-all-together-architecture-checklist': {
    id: `${C}/putting-it-all-together-architecture-checklist`,
    topic: 'When it is wrong',
    setup: 'The gym assistant gave you the wrong pool hours.',
    scene: { icon: clock, place: 'Gym assistant', moment: 'It gave you the wrong pool hours.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <UserBubble>Is the pool open on Sunday?</UserBubble>
        <AiBubble>Yes, Sunday 8 am to 8 pm.</AiBubble>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <UserBubble>Is the pool open on Sunday?</UserBubble>
        <AiBubble>Yes, Sunday 8 am to 8 pm.</AiBubble>
        <span className="flex items-center gap-tight text-sm text-demo-muted">
          Was this right? <Chip>Yes</Chip>
          <Chip>No, it’s wrong</Chip>
        </span>
      </Frame>,
    ],
    labels: ['The answer, with no way to say it was wrong', 'The same answer, asking Was this right, with Yes and No buttons'],
    verdicts: [
      'It will keep telling every member the wrong pool hours.',
      'One tap tells the team the hours are wrong, so it gets fixed.',
    ],
    notes: [[{ text: 'No way to flag it', x: '30%', y: '58%' }], [{ text: 'Tell them it’s wrong', x: '40%', y: '64%' }]],
    good: 1,
    pattern: { slug: 'feedback-loops', name: 'Feedback Loops' },
  },

  'agentic-conversational-ui-when-ai-takes-actions': {
    id: `${C}/agentic-conversational-ui-when-ai-takes-actions`,
    topic: 'Before it acts',
    setup: 'You asked the gym assistant to book you into cycling on Thursday. There’s a 7 am and a 6 pm class.',
    scene: { icon: bike, place: 'Gym assistant', moment: 'You ask for cycling on Thursday. There are two.' },
    screens: [
      <Frame key="a" product={GYM} input="Message">
        <UserBubble>Book me into cycling on Thursday.</UserBubble>
        <span className="flex flex-col gap-tight rounded-input border border-demo-border p-snug text-sm">
          <span>
            I’ll book <span className="font-semibold">Cycling, Thursday 6 pm</span> in Studio 2. It uses{' '}
            <span className="font-semibold">1 of your 8</span> classes this month.
          </span>
          <span className="flex gap-tight">
            <Chip solid>Book</Chip>
            <Chip>Edit</Chip>
          </span>
        </span>
      </Frame>,
      <Frame key="b" product={GYM} input="Message">
        <UserBubble>Book me into cycling on Thursday.</UserBubble>
        <AiBubble>Done! You’re booked into cycling on Thursday.</AiBubble>
      </Frame>,
    ],
    labels: [
      'A preview naming the 6 pm class and what it uses up, with Book and Edit',
      'Done, booked into cycling on Thursday, already made',
    ],
    verdicts: [
      'You check which class before anything is booked.',
      'It is already booked, and you are not sure which cycling class you got.',
    ],
    notes: [[{ text: 'Check before it books', x: '30%', y: '72%' }], [{ text: 'Which class?', x: '30%', y: '50%' }]],
    good: 0,
    pattern: { slug: 'intent-preview', name: 'Intent Preview' },
  },
};
