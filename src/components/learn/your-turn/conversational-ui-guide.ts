/**
 * "Your turn" checks for Building Conversational UI, only where checking your
 * own product decides something: lessons 1, 8, 10 and 11 (2026-12-15).
 * Keyed by lesson slug. Questions come from each lesson's main
 * rule; outcomes give advice, never a score.
 */

import type { YourTurnData } from './types';

const C = 'conversational-ui-guide';
const P = {
  cui: { slug: 'conversational-ui', name: 'Conversational UI' },
  context: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  preview: { slug: 'intent-preview', name: 'Intent Preview' },
  multimodal: { slug: 'multimodal-interaction', name: 'Multimodal Interaction' },
  feedback: { slug: 'feedback-loops', name: 'Feedback Loops' },
};

/** The first question answered No, or `fallback` when all are Yes. */
const firstNo = (ids: string[], fallback: string) => (a: boolean[]) => {
  const i = a.findIndex((x) => !x);
  return i === -1 ? fallback : ids[i];
};

export const CONVERSATIONAL_UI_YOUR_TURNS: Record<string, YourTurnData> = {
  'what-is-conversational-ui-and-what-it-isnt': {
    id: `${C}/what-is-conversational-ui-and-what-it-isnt`,
    prompt: 'Think of one moment in your product where people might chat.',
    questions: [
      'Can we tell what they want without asking?',
      'Will they do this again and again?',
      'Is it costly if it goes wrong?',
    ],
    outcomes: [
      {
        id: 'button',
        title: 'Use a button.',
        body: 'You already know what they want and they’ll do it often. One tap beats typing it every time. Keep chat for what the button can’t answer.',
        pattern: P.cui,
      },
      {
        id: 'button-confirm',
        title: 'Use a button, with a check.',
        body: 'One tap is right, but a mistake costs them. Show what will happen and let them confirm before it goes through.',
        pattern: P.preview,
      },
      {
        id: 'guided',
        title: 'Use guided steps.',
        body: 'You know the goal, but it’s not something they do often enough to learn. Walk them through a few choices instead of an empty box.',
        pattern: P.cui,
      },
      {
        id: 'guided-confirm',
        title: 'Use guided steps, with a check.',
        body: 'Walk them through a few choices, and because a mistake costs them, show what will happen and let them confirm before it goes through.',
        pattern: P.preview,
      },
      {
        id: 'chat',
        title: 'Chat earns its place.',
        body: 'They can’t name what they want in one tap, so the back-and-forth is the point. Start with suggested prompts so the box isn’t empty.',
        pattern: P.cui,
      },
      {
        id: 'chat-confirm',
        title: 'Chat, with a check before it acts.',
        body: 'Let them talk it through, but a wrong guess is costly. Before the assistant does anything, show what it’s about to do and let them approve it.',
        pattern: P.preview,
      },
    ],
    decide: ([clear, repeated, costly]) => {
      if (!clear) return costly ? 'chat-confirm' : 'chat';
      if (!repeated) return costly ? 'guided-confirm' : 'guided';
      return costly ? 'button-confirm' : 'button';
    },
  },

  'voice-interface-design-patterns': {
    id: `${C}/voice-interface-design-patterns`,
    prompt: 'Think of one moment where people might talk to your product.',
    questions: [
      'Are their hands or eyes busy at that moment?',
      'Does it show on screen what it heard?',
      'Is the answer short, three items or fewer?',
    ],
    outcomes: [
      {
        id: 'voice',
        title: 'Voice fits.',
        body: 'Busy hands, a short answer and a transcript to check. Make sure it stops the moment they interrupt.',
        pattern: P.multimodal,
      },
      {
        id: 'text',
        title: 'Start with text.',
        body: 'When hands and eyes are free, typing is faster to check and easier to fix. Add voice later as an option, not the main way in.',
        pattern: P.multimodal,
      },
      {
        id: 'transcript',
        title: 'Show what it heard.',
        body: 'Put their words on screen as they speak, so a mishearing gets caught before it orders the wrong thing.',
        pattern: P.multimodal,
      },
      {
        id: 'screen',
        title: 'Put the detail on screen.',
        body: 'Say the headline out loud, like “I found 7 places nearby”, and show the list. Nobody remembers seven spoken options.',
        pattern: P.multimodal,
      },
    ],
    decide: ([busy, transcript, short]) => {
      if (!busy) return 'text';
      if (!transcript) return 'transcript';
      return short ? 'voice' : 'screen';
    },
  },

  'putting-it-all-together-architecture-checklist': {
    id: `${C}/putting-it-all-together-architecture-checklist`,
    prompt: 'Think of the chat you’re about to launch.',
    questions: [
      'Can people see what it reads, like the page or their account?',
      'Can they say an answer was wrong, right on the reply?',
      'Does someone look at those reports every week?',
    ],
    outcomes: [
      {
        id: 'ready',
        title: 'Ready to launch.',
        body: 'People can see what it reads, flag what’s wrong, and someone acts on it. Ship the simplest version and add what you watch people need.',
        pattern: P.feedback,
      },
      {
        id: 'sight',
        title: 'Show what it reads first.',
        body: 'Add a line people can see while they use it: “Reading this page and your order history.” It’s the check most launches miss.',
        pattern: P.context,
      },
      {
        id: 'report',
        title: 'Add a way to say it was wrong.',
        body: 'Put a thumbs down or “Was this right?” on every reply, with a short reason. Without it, wrong answers go unseen.',
        pattern: P.feedback,
      },
      {
        id: 'loop',
        title: 'Give the reports an owner.',
        body: 'Reports nobody reads don’t fix anything. Pick a person and a weekly time to read them before you launch.',
        pattern: P.feedback,
      },
    ],
    decide: firstNo(['sight', 'report', 'loop'], 'ready'),
  },

  'agentic-conversational-ui-when-ai-takes-actions': {
    id: `${C}/agentic-conversational-ui-when-ai-takes-actions`,
    prompt: 'Think of one thing your assistant does on its own.',
    questions: [
      'Can it be undone after it happens?',
      'Does it only affect the person asking?',
      'Does it show what it’s about to do before doing it?',
    ],
    outcomes: [
      {
        id: 'act',
        title: 'Let it act, then show Undo.',
        body: 'It can be reversed and only touches them, so asking first just slows them down. Do it, then show what it did with an Undo right there.',
        pattern: P.preview,
      },
      {
        id: 'preview',
        title: 'Preview it first.',
        body: 'This can’t be taken back, or it reaches other people. Show a card with what it’s about to do, and Approve, Edit and Cancel, before anything happens.',
        pattern: P.preview,
      },
      {
        id: 'ready',
        title: 'It asks first, which is right.',
        body: 'Keep the preview in the conversation, not a pop-up, and leave a record afterwards: what it did and what it used.',
        pattern: P.preview,
      },
      {
        id: 'others',
        title: 'Think about the other people.',
        body: 'The person asking approved it, but it reaches someone else. Make sure they can tell it came from an assistant, and what it used.',
        pattern: P.preview,
      },
    ],
    decide: ([undo, onlyThem, previews]) => {
      if (undo && onlyThem) return 'act';
      if (!previews) return 'preview';
      return onlyThem ? 'ready' : 'others';
    },
  },
};
