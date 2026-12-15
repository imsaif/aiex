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
  source?: string;        // e.g., "Medium", "Smashing Magazine"
  description?: string;   // one-line summary shown under the title
}

/** Clickable resource cards — the visual end-state for "further reading"
 *  blocks. Each link renders as a bordered card with title + source +
 *  optional description + external-link affordance. */
export interface FurtherReadingSection {
  type: 'further-reading';
  title?: string;         // defaults to "Further reading"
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
export type ExplainerId = 'four-ways-in' | 'six-parts' | 'three-jobs' | 'five-decisions';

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

export type ExplainerSection =
  | FourWaysExplainerSection
  | SixPartsExplainerSection
  | ThreeJobsExplainerSection
  | FiveDecisionsExplainerSection;

export interface StructuredLesson {
  id: string;
  title: string;
  duration: number;
  order: number;
  module: string;
  sections: LessonSection[];
}
