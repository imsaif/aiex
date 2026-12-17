/**
 * Structured Lesson Content Types
 * Enables rendering lessons with React components instead of HTML strings
 */

export type LessonSectionType =
  | 'intro'
  | 'heading'
  | 'text'
  | 'list'
  | 'callout'
  | 'steps'
  | 'table'
  | 'further-reading'
  | 'code'
  | 'code-preview'
  | 'image'
  | 'completion'
  | 'explainer';

export type IconType =
  | 'info'
  | 'warning'
  | 'success'
  | 'error'
  | 'check'
  | 'monitor'
  | 'download'
  | 'lock'
  | 'user'
  | 'key'
  | 'terminal'
  | 'code'
  | 'github'
  | 'cog'
  | 'tip'
  | 'none';

export type CalloutType = 'info' | 'warning' | 'success' | 'error' | 'tip';

export interface IntroSection {
  type: 'intro';
  content: string;
  icon?: IconType;
}

export interface HeadingSection {
  type: 'heading';
  level: 'h2' | 'h3' | 'h4';
  content: string;
}

export interface TextSection {
  type: 'text';
  content: string;
}

export interface ListSection {
  type: 'list';
  items: string[];
  ordered?: boolean;
}

export interface CalloutSection {
  type: 'callout';
  calloutType: CalloutType;
  title?: string;
  content: string;
  icon?: IconType;
}

export interface StepItem {
  number: number;
  title: string;
  content: string | string[];
  icon?: IconType;
}

export interface StepsSection {
  type: 'steps';
  steps: StepItem[];
}

/** Small decorative icons a table row can show beside its label (2026-12-14). */
export type TableIcon = 'click' | 'command' | 'steps' | 'chat' | 'see' | 'repeat' | 'risk';

export interface TableRow {
  label: string;
  content: string;
  icon?: TableIcon;
}

/** Two-column label/description list — visual table for things like
 *  spectrums, decision frameworks, comparison rows. Renders responsive:
 *  stacks single-column on mobile, side-by-side on md+. */
export interface TableSection {
  type: 'table';
  rows: TableRow[];
}

export interface ResourceLink {
  title: string;
  url: string;
  source?: string; // e.g., "Medium", "Smashing Magazine"
  description?: string; // one-line summary shown under the title
}

/** Clickable resource cards — the visual end-state for "further reading"
 *  blocks. Each link renders as a bordered card with title + source +
 *  optional description + external-link affordance. */
export interface FurtherReadingSection {
  type: 'further-reading';
  title?: string; // defaults to "Further reading"
  links: ResourceLink[];
}

export interface CodeSection {
  type: 'code';
  code: string;
  language?: string;
  label?: string;
}

export interface ImageSection {
  type: 'image';
  src?: string;
  alt: string;
  label?: string;
}

export interface CompletionSection {
  type: 'completion';
  title: string;
  items: string[];
  message: string;
}

export interface CodePreviewSection {
  type: 'code-preview';
  code: string;
  language?: string;
  label?: string;
  /** Maps to a specific preview component */
  previewId: string;
}

export type LessonSection =
  | IntroSection
  | HeadingSection
  | TextSection
  | ListSection
  | CalloutSection
  | StepsSection
  | TableSection
  | FurtherReadingSection
  | CodeSection
  | CodePreviewSection
  | ImageSection
  | CompletionSection
  | ExplainerSection;

/**
 * A touchable explainer that replaces a table at the point an idea is taught.
 * Its teaching text lives here, in the lesson data, so the guide search reads
 * it like any other section. Only the drawing of the made-up product screen
 * lives in the component.
 */
export type ExplainerId =
  | 'four-ways-in'
  | 'six-parts'
  | 'three-jobs'
  | 'five-decisions'
  | 'watch-the-wait'
  | 'follows-along'
  | 'suggestions-in-use';

export interface FourWaysExplainerSection {
  type: 'explainer';
  explainer: 'four-ways-in';
  instruction: string;
  title: string;
  doneStatus: string;
  modes: { id: 'click' | 'command' | 'steps' | 'chat'; label: string; effort: string; fit: string }[];
}

export interface SixPartsExplainerSection {
  type: 'explainer';
  explainer: 'six-parts';
  title: string;
  doneNote: string;
  /** In the order they are asked for. */
  parts: { id: 'header' | 'sees' | 'messages' | 'status' | 'prompts' | 'input'; name: string; note: string; ask: string; hint: string }[];
}

export interface ThreeJobsExplainerSection {
  type: 'explainer';
  explainer: 'three-jobs';
  instruction: string;
  title: string;
  emptyNote: string;
  jobs: { id: string; words: string; job: string; why: string }[];
}

/** Lesson 3: a chat that gets every decision wrong; fix them one at a time. */
export interface FiveDecisionsExplainerSection {
  type: 'explainer';
  explainer: 'five-decisions';
  instruction: string;
  title: string;
  doneStatus: string;
  /** `right` is the lesson's rule (the old table text); `wrong` names the broken version on screen. */
  decisions: { id: 'side' | 'colour' | 'width' | 'spacing' | 'rich'; name: string; wrong: string; right: string }[];
}

/** Lesson 4: pick how long the wait is and watch what the person sees. */
export interface WatchTheWaitExplainerSection {
  type: 'explainer';
  explainer: 'watch-the-wait';
  instruction: string;
  title: string;
  emptyNote: string;
  /** Card text before a wait is picked, so the card is always there. */
  cardIdle: string;
  /** `name` and `rule` are the lesson text (searchable); `label` and `when` are the picker. */
  waits: { id: 'quick' | 'normal' | 'long'; label: string; when: string; name: string; rule: string }[];
}

/** Lesson 6: send a follow-up and see which earlier message it depends on. */
export interface FollowsAlongExplainerSection {
  type: 'explainer';
  explainer: 'follows-along';
  instruction: string;
  title: string;
  /** Labels for the two chats compared: one that keeps the thread, one that loses it. */
  /** Sets the scene above the chat: who you are, what has happened, what to do. */
  scenario: string;
  modes: { remembers: string; forgets: string };
  /** The card above the two chats: what to watch before a tap, what happened in each after one. */
  card: { idle: string };
  /** Line above the follow-up chips saying what they are and what to do. */
  chipsHint: string;
  /** `name`, `rule` and `lost` are the lesson text (searchable); `say` is what the person types. */
  followUps: {
    id: 'back' | 'course' | 'return';
    name: string;
    say: string;
    /** The word in `say` that leans on an earlier message, marked in the chat. */
    word: string;
    /** What the chat that remembers connects the word to, for the side card. */
    linksTo: string;
    /** Label under the earlier message, naming the word: “it” = this answer. */
    points: string;
    rule: string;
    lost: string;
  }[];
}

/** Lesson 5: the three kinds of suggestion, live in one chat. */
export interface SuggestionsInUseExplainerSection {
  type: 'explainer';
  explainer: 'suggestions-in-use';
  instruction: string;
  title: string;
  /** `name` and `rule` are the lesson text (searchable). */
  kinds: { id: 'starters' | 'follow-ups' | 'quick-actions'; name: string; rule: string }[];
}

/** Lesson 7: pick a way it fails and see most chats next to one done well. */
export interface WhenItFailsExplainerSection {
  type: 'explainer';
  explainer: 'when-it-fails';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of failure buttons, read by screen readers. */
  pickLabel: string;
  compare: { bad: string; good: string };
  /** The card under the chats before anything is picked. */
  card: { idle: string };
  /** `name` and `rule` are the lesson text (searchable); the chats are drawn in the component. */
  failures: { id: 'understand' | 'cant' | 'broke' | 'wrong'; name: string; rule: string }[];
}

/** Lesson 11: one request at three levels of control; the three checks show at "acts alone". */
export interface WhoDecidesExplainerSection {
  type: 'explainer';
  explainer: 'who-decides';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of level buttons, read by screen readers. */
  pickLabel: string;
  card: { idle: string; checksTitle: string };
  /** `name` and `rule` are the lesson text (searchable); the chat is drawn in the component. */
  levels: { id: 'people' | 'drafts' | 'acts'; name: string; rule: string }[];
  checks: { id: 'scope' | 'stakes' | 'undo'; name: string; rule: string }[];
}

/** Lesson 8: step through one voice request, Start to Next, with each step's rule. */
export interface VoiceLoopExplainerSection {
  type: 'explainer';
  explainer: 'voice-loop';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of step buttons, read by screen readers. */
  pickLabel: string;
  card: { idle: string };
  /** `name` and `rule` are the lesson text (searchable); the phone screen is drawn in the component. */
  steps: { id: 'start' | 'listening' | 'heard' | 'thinking' | 'answer' | 'next'; name: string; rule: string }[];
}

/** Lesson 11: step through one action the assistant takes alone, at the four moments to speak up. */
export interface FourMomentsExplainerSection {
  type: 'explainer';
  explainer: 'four-moments';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of moment buttons, read by screen readers. */
  pickLabel: string;
  card: { idle: string };
  /** `name` and `rule` are the lesson text (searchable); the screen is drawn in the component. */
  moments: { id: 'before' | 'during' | 'controls' | 'after'; name: string; rule: string }[];
}

/** Lesson 9: what a screen reader says at each moment, in most chats and in one done well. */
export interface ReadAloudExplainerSection {
  type: 'explainer';
  explainer: 'read-aloud';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of moment buttons, read by screen readers. */
  pickLabel: string;
  compare: { bad: string; good: string };
  card: { idle: string };
  /** `name` and `rule` are the lesson text (searchable); what is said is drawn in the component. */
  moments: { id: 'sent' | 'typing' | 'reply' | 'buttons'; name: string; rule: string }[];
}

/** Lesson 9: the same chat used other ways (keyboard, no colour, bigger text, less motion). */
export interface OtherWaysExplainerSection {
  type: 'explainer';
  explainer: 'other-ways';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of view buttons, read by screen readers. */
  pickLabel: string;
  card: { idle: string };
  /** `name` and `rules` are the lesson text (searchable); the chat is drawn in the component. */
  views: { id: 'keyboard' | 'colour' | 'text' | 'motion'; name: string; rules: string[] }[];
}

/** Lesson 10: the launch checklist, each item lighting up its part of one finished chat. */
export interface LaunchCheckExplainerSection {
  type: 'explainer';
  explainer: 'launch-check';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the checklist group, read by screen readers. */
  pickLabel: string;
  card: { idle: string };
  /** `name` is the short checklist label, `rule` the lesson text; the chat is drawn in the component. */
  items: {
    id: 'sees' | 'wrong' | 'stream' | 'errors' | 'scroll' | 'starters' | 'access' | 'phone';
    name: string;
    rule: string;
  }[];
}

/** Lesson 12: mark five gym answers against one written standard, then group and count the notes. */
export interface MarkAnswersExplainerSection {
  type: 'explainer';
  explainer: 'mark-answers';
  instruction: string;
  title: string;
  scenario: string;
  /** Name of the group of mark buttons, read by screen readers. */
  pickLabel: string;
  passLabel: string;
  /** The reasons an answer can fail. Each one is also a group when the notes are counted. */
  notes: { id: string; name: string }[];
  /** The written standard: one rule per way to fail, in the same order as `notes`. */
  card: { standardTitle: string; rules: string[]; tallyTitle: string; fixFirst: string };
  /** What is actually true at the gym: the answers are checked against this. */
  factsTitle: string;
  facts: string[];
  /** `verdict` is 'pass' or a note id; `why` shows after the right mark, `hint` after a wrong one. */
  answers: { id: string; ask: string; reply: string; verdict: string; why: string; hint: string }[];
}

export type ExplainerSection =
  | FourWaysExplainerSection
  | SixPartsExplainerSection
  | ThreeJobsExplainerSection
  | FiveDecisionsExplainerSection
  | WatchTheWaitExplainerSection
  | FollowsAlongExplainerSection
  | SuggestionsInUseExplainerSection
  | WhenItFailsExplainerSection
  | WhoDecidesExplainerSection
  | VoiceLoopExplainerSection
  | FourMomentsExplainerSection
  | ReadAloudExplainerSection
  | OtherWaysExplainerSection
  | LaunchCheckExplainerSection
  | MarkAnswersExplainerSection;

export interface StructuredLesson {
  id: string;
  title: string;
  duration: number;
  order: number;
  module: string;
  sections: LessonSection[];
}
