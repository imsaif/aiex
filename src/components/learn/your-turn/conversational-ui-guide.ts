/**
 * "Your turn" checks for Building Conversational UI, one per lesson 1 to 11,
 * keyed by lesson slug (2026-12-14). Questions come from each lesson's main
 * rule; outcomes give advice, never a score.
 */

import type { YourTurnData } from './types';

const C = 'conversational-ui-guide';
const P = {
  cui: { slug: 'conversational-ui', name: 'Conversational UI' },
  context: { slug: 'contextual-assistance', name: 'Contextual Assistance' },
  preview: { slug: 'intent-preview', name: 'Intent Preview' },
  status: { slug: 'agent-status-monitoring', name: 'Agent Status Monitoring' },
  guided: { slug: 'guided-learning', name: 'Guided Learning' },
  memory: { slug: 'selective-memory', name: 'Selective Memory' },
  errors: { slug: 'error-recovery', name: 'Error Recovery' },
  multimodal: { slug: 'multimodal-interaction', name: 'Multimodal Interaction' },
  access: { slug: 'universal-access-patterns', name: 'Universal Access Patterns' },
  feedback: { slug: 'feedback-loops', name: 'Feedback Loops' },
};

/** "Use a button for “x”." when there is a moment, "Use a button." when blank. */
const about = (lead: string) => (m: string) => (m ? `${lead} for “${m}”.` : `${lead}.`);

/** The first question answered No, or `fallback` when all are Yes. */
const firstNo = (ids: string[], fallback: string) => (a: boolean[]) => {
  const i = a.findIndex((x) => !x);
  return i === -1 ? fallback : ids[i];
};

export const CONVERSATIONAL_UI_YOUR_TURNS: Record<string, YourTurnData> = {
  'what-is-conversational-ui-and-what-it-isnt': {
    id: `${C}/what-is-conversational-ui-and-what-it-isnt`,
    prompt: 'What’s the moment?',
    placeholder: 'Customer asks where their order is',
    questions: [
      'Can we tell what they want without asking?',
      'Will they do this again and again?',
      'Is it costly if it goes wrong?',
    ],
    outcomes: [
      {
        id: 'button',
        title: about('Use a button'),
        body: 'You already know what they want and they’ll do it often. One tap beats typing it every time. Keep chat for what the button can’t answer.',
        pattern: P.cui,
      },
      {
        id: 'button-confirm',
        title: about('Use a button, with a check'),
        body: 'One tap is right, but a mistake costs them. Show what will happen and let them confirm before it goes through.',
        pattern: P.preview,
      },
      {
        id: 'guided',
        title: about('Use guided steps'),
        body: 'You know the goal, but it’s not something they do often enough to learn. Walk them through a few choices instead of an empty box.',
        pattern: P.cui,
      },
      {
        id: 'guided-confirm',
        title: about('Use guided steps, with a check'),
        body: 'Walk them through a few choices, and because a mistake costs them, show what will happen and let them confirm before it goes through.',
        pattern: P.preview,
      },
      {
        id: 'chat',
        title: about('Chat earns its place'),
        body: 'They can’t name what they want in one tap, so the back-and-forth is the point. Start with suggested prompts so the box isn’t empty.',
        pattern: P.cui,
      },
      {
        id: 'chat-confirm',
        title: about('Chat, with a check before it acts'),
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

  'anatomy-of-a-chat-interface': {
    id: `${C}/anatomy-of-a-chat-interface`,
    prompt: 'What does your assistant say first?',
    placeholder: 'Hi! How can I help you today?',
    questions: [
      'Does it say what this assistant is for?',
      'Does it say what it can see, like the page or their account?',
      'Does it show one thing worth trying?',
    ],
    outcomes: [
      {
        id: 'ready',
        title: () => 'That first message does its job.',
        body: 'It draws the line, says what it can see and gives people something to type. Check that limits come up only when they matter, not in the greeting.',
        pattern: P.context,
      },
      {
        id: 'purpose',
        title: () => 'Start by saying what it’s for.',
        body: 'Swap the greeting for its job: “I can answer questions about your account, billing and orders.” People test that line anyway, so draw it for them.',
        pattern: P.context,
      },
      {
        id: 'sight',
        title: () => 'Say what it can see.',
        body: 'Add one line: “I can see this page and your recent orders.” Without it, people either ask too little or feel watched.',
        pattern: P.context,
      },
      {
        id: 'example',
        title: () => 'Add one thing to try.',
        body: 'End with a real example in their words, like “Try: why was I charged twice in March?” One example gets typed; a list of abilities gets skipped.',
        pattern: P.context,
      },
    ],
    decide: firstNo(['purpose', 'sight', 'example'], 'ready'),
  },

  'building-message-bubbles-in-react': {
    id: `${C}/building-message-bubbles-in-react`,
    prompt: 'Which chat screen?',
    placeholder: 'Support chat on the help page',
    questions: [
      'Can you tell who said what without reading a name?',
      'Do replies stay under about three-quarters of the width?',
      'If someone scrolls up to reread, does it leave them there?',
    ],
    outcomes: [
      {
        id: 'clear',
        title: about('The bubbles work'),
        body: 'Side, width and scrolling are right. Look next at long replies: tables and lists inside a reply should look designed, not pasted.',
        pattern: P.cui,
      },
      {
        id: 'who',
        title: () => 'Make who said what obvious.',
        body: 'Put their messages on the right in your brand colour and the assistant’s on the left on a quiet neutral. People should never need to read a name.',
        pattern: P.cui,
      },
      {
        id: 'width',
        title: () => 'Narrow the replies.',
        body: 'Cap bubbles at about 75% of the column, 85% on a phone. Full-width lines are tiring to read and blur who is speaking.',
        pattern: P.cui,
      },
      {
        id: 'scroll',
        title: () => 'Stop pulling people down.',
        body: 'Scroll to a new message only if they’re already at the bottom. Otherwise leave them reading and show a small “New message” button.',
        pattern: P.cui,
      },
    ],
    decide: firstNo(['who', 'width', 'scroll'], 'clear'),
  },

  'typing-indicators-and-streaming-responses': {
    id: `${C}/typing-indicators-and-streaming-responses`,
    prompt: 'Which answer makes people wait?',
    placeholder: 'Summarising a long report',
    questions: [
      'Does it usually take more than about three seconds?',
      'Does it work through stages, like searching then writing?',
      'Can people stop it once it starts?',
    ],
    outcomes: [
      {
        id: 'dots',
        title: about('Typing dots are enough'),
        body: 'A short wait only needs a sign that it’s working. Three dots, then the answer.',
        pattern: P.status,
      },
      {
        id: 'stream',
        title: about('Stream the answer'),
        body: 'Show words as they’re written, with a blinking cursor at the end so a pause doesn’t look finished.',
        pattern: P.status,
      },
      {
        id: 'stream-stop',
        title: about('Stream it, and add Stop'),
        body: 'Show words as they arrive, and put a Stop button beside the reply. A long answer going the wrong way shouldn’t trap them.',
        pattern: P.status,
      },
      {
        id: 'stages',
        title: about('Name each stage'),
        body: 'Show “Searching…”, “Reading 3 documents…”, “Writing…” as it goes, then stream the answer. Each stage shows the progress is real.',
        pattern: P.status,
      },
      {
        id: 'stages-stop',
        title: about('Name each stage, and add Stop'),
        body: 'Show each stage as it happens, and let them stop it part way. A long job they can’t cancel feels like it took over.',
        pattern: P.status,
      },
    ],
    decide: ([slow, stages, canStop]) => {
      if (!slow) return 'dots';
      if (stages) return canStop ? 'stages' : 'stages-stop';
      return canStop ? 'stream' : 'stream-stop';
    },
  },

  'suggested-prompts-and-conversation-starters': {
    id: `${C}/suggested-prompts-and-conversation-starters`,
    prompt: 'Which chat?',
    placeholder: 'Recipe assistant on the app home',
    questions: [
      'When it’s empty, does it show three or four starters?',
      'After a reply, do follow-ups sit just above the input?',
      'Do the follow-ups change with what was just said?',
    ],
    outcomes: [
      {
        id: 'ready',
        title: about('People will know what to type'),
        body: 'Starters, placement and fresh follow-ups are all there. For people who come back often, add short commands like /summarise.',
        pattern: P.guided,
      },
      {
        id: 'starters',
        title: () => 'Fill the empty box.',
        body: 'Add three or four starters that show its range, in the words people would use. More than four and people stall.',
        pattern: P.guided,
      },
      {
        id: 'place',
        title: () => 'Move follow-ups above the input.',
        body: 'People read the reply, then look down to type. Suggestions in that path get used; ones tucked under the reply get missed.',
        pattern: P.guided,
      },
      {
        id: 'fresh',
        title: () => 'Make follow-ups fit the reply.',
        body: 'After a summary, offer “Go deeper on point 3”. After a list, “Compare these”. The same three every time soon go unread.',
        pattern: P.guided,
      },
    ],
    decide: firstNo(['starters', 'place', 'fresh'], 'ready'),
  },

  'managing-conversation-context': {
    id: `${C}/managing-conversation-context`,
    prompt: 'What does it remember?',
    placeholder: 'Their home airport and currency',
    questions: [
      'Is there a line on screen saying it remembers this?',
      'Can people change or delete it right there?',
      'Does it keep it between visits?',
    ],
    outcomes: [
      {
        id: 'ok',
        title: () => 'Memory people can see and change.',
        body: 'People can see what it keeps and change it. Check the line still shows when they come back, not only while the chat is open.',
        pattern: P.memory,
      },
      {
        id: 'control',
        title: () => 'Let them change it where they see it.',
        body: 'Add Edit and Forget beside the line that says what it remembers. Sending people to settings to undo it feels like a trap.',
        pattern: P.memory,
      },
      {
        id: 'show',
        title: () => 'Say that it remembers.',
        body: 'Add a short line like “Using your home airport: Manchester”, with a way to change it. Quiet memory feels like being watched.',
        pattern: P.memory,
      },
      {
        id: 'show-urgent',
        title: () => 'This needs a visible line first.',
        body: 'It keeps this between visits and nobody can see that. That’s the hidden memory that made Microsoft pull a feature. Show it, with a way to change or forget it.',
        pattern: P.memory,
      },
    ],
    decide: ([shown, changeable, keeps]) => {
      if (!shown) return keeps ? 'show-urgent' : 'show';
      return changeable ? 'ok' : 'control';
    },
  },

  'error-handling-and-fallback-design': {
    id: `${C}/error-handling-and-fallback-design`,
    prompt: 'Which failure?',
    placeholder: 'The answer doesn’t load',
    questions: [
      'Does the error show in the conversation, not as a pop-up?',
      'Is there a Try again right beside it?',
      'Is what they typed kept?',
    ],
    outcomes: [
      {
        id: 'ok',
        title: () => 'People can recover from this one.',
        body: 'In the conversation, with Try again, nothing lost. Next, check the harder case: a confident answer that’s wrong. Does it say where it came from?',
        pattern: P.errors,
      },
      {
        id: 'inline',
        title: () => 'Put the error in the conversation.',
        body: 'Show it as a message where the reply would have been, not a pop-up. It should read as part of the chat, not a crash.',
        pattern: P.errors,
      },
      {
        id: 'retry',
        title: () => 'Add Try again beside the error.',
        body: 'One tap to resend the same message. Without it, people retype and often give up.',
        pattern: P.errors,
      },
      {
        id: 'keep',
        title: () => 'Keep what they typed.',
        body: 'Put their message back in the input so a failure costs them nothing. Losing a long message is what makes people leave.',
        pattern: P.errors,
      },
    ],
    decide: firstNo(['inline', 'retry', 'keep'], 'ok'),
  },

  'voice-interface-design-patterns': {
    id: `${C}/voice-interface-design-patterns`,
    prompt: 'What’s the voice moment?',
    placeholder: 'Ordering a pizza while driving',
    questions: [
      'Are their hands or eyes busy at that moment?',
      'Does it show on screen what it heard?',
      'Is the answer short, three items or fewer?',
    ],
    outcomes: [
      {
        id: 'voice',
        title: about('Voice fits'),
        body: 'Busy hands, a short answer and a transcript to check. Make sure it stops the moment they interrupt.',
        pattern: P.multimodal,
      },
      {
        id: 'text',
        title: about('Start with text'),
        body: 'When hands and eyes are free, typing is faster to check and easier to fix. Add voice later as an option, not the main way in.',
        pattern: P.multimodal,
      },
      {
        id: 'transcript',
        title: () => 'Show what it heard.',
        body: 'Put their words on screen as they speak, so a mishearing gets caught before it orders the wrong thing.',
        pattern: P.multimodal,
      },
      {
        id: 'screen',
        title: () => 'Put the detail on screen.',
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

  'accessibility-in-conversational-ui': {
    id: `${C}/accessibility-in-conversational-ui`,
    prompt: 'Which chat?',
    placeholder: 'Pharmacy help chat',
    questions: [
      'Does each message say who sent it, not just by colour?',
      'Does a screen reader read out new messages as they arrive?',
      'Can you send, pick a suggestion and retry with only the keyboard?',
    ],
    outcomes: [
      {
        id: 'ok',
        title: () => 'More people can use this chat.',
        body: 'Labels, announcements and keyboard all work. Check contrast in the bubbles next: white text on light colours usually fails.',
        pattern: P.access,
      },
      {
        id: 'label',
        title: () => 'Label who said what.',
        body: 'Give each message a label a screen reader reads, like “Assistant said”, and keep the side difference too. Colour alone leaves some people guessing.',
        pattern: P.access,
      },
      {
        id: 'announce',
        title: () => 'Have new messages read out.',
        body: 'Mark the message list so screen readers announce each new reply, and announce “Assistant is typing” as a status. Otherwise answers arrive in silence.',
        pattern: P.access,
      },
      {
        id: 'keyboard',
        title: () => 'Make it work from the keyboard.',
        body: 'Enter sends, Shift+Enter adds a line, Tab reaches every suggestion and Try again, and the cursor goes back to the input after sending.',
        pattern: P.access,
      },
    ],
    decide: firstNo(['label', 'announce', 'keyboard'], 'ok'),
  },

  'putting-it-all-together-architecture-checklist': {
    id: `${C}/putting-it-all-together-architecture-checklist`,
    prompt: 'What are you about to launch?',
    placeholder: 'Plant advisor for a garden centre',
    questions: [
      'Can people see what it reads, like the page or their account?',
      'Can they say an answer was wrong, right on the reply?',
      'Does someone look at those reports every week?',
    ],
    outcomes: [
      {
        id: 'ready',
        title: about('Ready to launch'),
        body: 'People can see what it reads, flag what’s wrong, and someone acts on it. Ship the simplest version and add what you watch people need.',
        pattern: P.feedback,
      },
      {
        id: 'sight',
        title: () => 'Show what it reads first.',
        body: 'Add a line people can see while they use it: “Reading this page and your order history.” It’s the check most launches miss.',
        pattern: P.context,
      },
      {
        id: 'report',
        title: () => 'Add a way to say it was wrong.',
        body: 'Put a thumbs down or “Was this right?” on every reply, with a short reason. Without it, wrong answers go unseen.',
        pattern: P.feedback,
      },
      {
        id: 'loop',
        title: () => 'Give the reports an owner.',
        body: 'Reports nobody reads don’t fix anything. Pick a person and a weekly time to read them before you launch.',
        pattern: P.feedback,
      },
    ],
    decide: firstNo(['sight', 'report', 'loop'], 'ready'),
  },

  'agentic-conversational-ui-when-ai-takes-actions': {
    id: `${C}/agentic-conversational-ui-when-ai-takes-actions`,
    prompt: 'What will it do on its own?',
    placeholder: 'Send a follow-up email to a client',
    questions: [
      'Can it be undone after it happens?',
      'Does it only affect the person asking?',
      'Does it show what it’s about to do before doing it?',
    ],
    outcomes: [
      {
        id: 'act',
        title: about('Let it act, then show Undo'),
        body: 'It can be reversed and only touches them, so asking first just slows them down. Do it, then show what it did with an Undo right there.',
        pattern: P.preview,
      },
      {
        id: 'preview',
        title: about('Preview it first'),
        body: 'This can’t be taken back, or it reaches other people. Show a card with what it’s about to do, and Approve, Edit and Cancel, before anything happens.',
        pattern: P.preview,
      },
      {
        id: 'ready',
        title: about('It asks first, which is right'),
        body: 'Keep the preview in the conversation, not a pop-up, and leave a record afterwards: what it did and what it used.',
        pattern: P.preview,
      },
      {
        id: 'others',
        title: () => 'Think about the other people.',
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
