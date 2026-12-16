'use client';

/**
 * Lesson 3, "Five decisions": a gym help chat that gets every decision
 * wrong. The reader steps through the fixes with Back and Next, or taps an
 * icon in the trail to jump, and watches the same words get easier to read
 * (2026-12-15). Replaces the table.
 *
 * The wording lives in guides.ts; only the made-up chat is drawn here.
 */

import { useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsPointingOutIcon,
  ArrowsRightLeftIcon,
  Bars3BottomLeftIcon,
  CheckIcon,
  SwatchIcon,
  TableCellsIcon,
} from '@heroicons/react/24/outline';

import type { FiveDecisionsExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type Decision = FiveDecisionsExplainerSection['decisions'][number];
type DecisionId = Decision['id'];

const ICONS: Record<DecisionId, ComponentType<SVGProps<SVGSVGElement>>> = {
  side: ArrowsRightLeftIcon,
  colour: SwatchIcon,
  width: ArrowsPointingOutIcon,
  spacing: Bars3BottomLeftIcon,
  rich: TableCellsIcon,
};

const MESSAGES: { me: boolean; text: string; rich?: boolean }[] = [
  { me: true, text: 'Can I bring a friend to a class?' },
  { me: false, text: 'Yes. Members get one free guest pass a month.' },
  { me: false, text: 'Your friend just signs in at the front desk.' },
  { me: true, text: 'What’s on Saturday for both of us?' },
  {
    me: false,
    rich: true,
    text: 'On Saturday there’s yoga at 9:00 with 4 spots, cycling at 10:30 which is full, and pilates at 12:00 with 6 spots. Want me to book yoga for you both?',
  },
];

const SWAPS = [
  ['Yoga · 9:00', '4 spots'],
  ['Cycling · 10:30', 'Full'],
  ['Pilates · 12:00', '6 spots'],
];

function RichReply() {
  return (
    <div className="flex flex-col gap-tight">
      <span className="font-medium">Saturday classes</span>
      <div className="overflow-hidden rounded-input border border-demo-border bg-demo-surface text-sm">
        {SWAPS.map(([from, to]) => (
          <div key={from} className="flex justify-between gap-snug border-b border-demo-border px-snug py-1.5 last:border-b-0">
            <span className="text-demo-muted">{from}</span>
            <span className="font-bold">{to}</span>
          </div>
        ))}
      </div>
      <span className="self-start rounded-pill border border-demo-brand-border bg-demo-surface px-snug py-1 text-sm font-medium text-demo-brand-strong">
        Book yoga for 2
      </span>
    </div>
  );
}

/** The trail: one icon per decision. Tapping one jumps to that step. */
function Trail({ decisions, step, onPick }: { decisions: Decision[]; step: number; onPick: (step: number) => void }) {
  return (
    <ol aria-label="The five decisions" className="m-0 flex list-none items-start p-0">
      {decisions.map((d, i) => {
        const Icon = ICONS[d.id];
        const done = i < step;
        const current = i === step - 1;
        return (
          <li key={d.id} className="flex flex-1 items-start last:flex-none">
            <button
              type="button"
              onClick={() => onPick(i + 1)}
              aria-current={current ? 'step' : undefined}
              className="group flex w-11 flex-none cursor-pointer flex-col items-center gap-1 whitespace-nowrap rounded-card sm:w-20"
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-pill border-2 transition-colors duration-200 ease-out motion-reduce:transition-none ${
                  done
                    ? 'border-accent-primary bg-accent-primary text-text-on-accent'
                    : 'border-border-secondary bg-surface-primary text-text-secondary group-hover:border-demo-brand-border'
                } ${current ? 'ring-2 ring-accent-primary ring-offset-2 ring-offset-surface-elevated' : ''}`}
              >
                {done ? <CheckIcon aria-hidden="true" className="h-5 w-5" /> : <Icon aria-hidden="true" className="h-5 w-5" />}
              </span>
              <span className={`sr-only text-center text-sm sm:not-sr-only sm:block ${done ? 'font-bold text-text-primary' : 'text-text-secondary'}`}>
                {d.name}
              </span>
            </button>
            {i < decisions.length - 1 && (
              <span
                aria-hidden="true"
                className={`mt-5 h-0.5 flex-1 rounded-pill transition-colors duration-200 ease-out motion-reduce:transition-none ${
                  done ? 'bg-accent-primary' : 'bg-border-secondary'
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** What the current step is about: the problem, and once fixed, the rule. */
function StepPanel({ decision, fixed, position, total }: { decision: Decision; fixed: boolean; position: number; total: number }) {
  const Icon = ICONS[decision.id];
  return (
    <div className="explainer-fade flex flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default">
      <div className="flex items-center gap-tight">
        <Icon aria-hidden="true" className="h-5 w-5 flex-none text-text-secondary" />
        <span className="font-bold text-text-primary">{decision.name}</span>
        <span className="ml-auto text-sm text-text-secondary">
          {position} of {total}
        </span>
      </div>
      <p
        className={`m-0 text-sm leading-relaxed ${fixed ? 'text-text-secondary line-through decoration-text-secondary/50' : 'text-text-primary'}`}
      >
        {decision.wrong}
      </p>
      {fixed && (
        <p className="m-0 flex items-start gap-tight text-base leading-relaxed text-text-primary">
          <CheckIcon aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-explainer-cue" />
          <span>{decision.right}</span>
        </p>
      )}
    </div>
  );
}

export function FiveDecisionsExplainer({ section }: { section: FiveDecisionsExplainerSection }) {
  const DECISIONS = section.decisions;
  const total = DECISIONS.length;
  /** How many decisions are fixed, in order. 0 = the broken chat. */
  const [step, setStep] = useState(0);
  const ok = (id: DecisionId) => DECISIONS.findIndex((d) => d.id === id) < step;
  // Before anything is fixed, show the first problem; after, the one just fixed.
  const shown = DECISIONS[Math.max(step - 1, 0)];
  const upNext = DECISIONS[step];

  return (
    <ExplainerShell wide
      instruction={section.instruction}
      title={section.title}
      status={step === total ? section.doneStatus : `${step} of ${total} fixed`}
      onReset={() => setStep(0)}
      quiet
    >
      <div className="flex flex-col gap-loose">
        <Trail decisions={DECISIONS} step={step} onPick={setStep} />

        {/* Panel first for reading order; on wide screens it sits right of the chat so every change stays in view. */}
        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-start">
          <div className="flex min-w-0 flex-col gap-snug md:flex-1">
            <StepPanel key={step} decision={shown} fixed={step > 0} position={Math.max(step, 1)} total={total} />
            <div className="flex justify-between gap-tight">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(s - 1, 0))}
                className={`${PILL_BUTTON} ${PILL_OFF} gap-tight text-sm disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <ArrowLeftIcon aria-hidden="true" className="h-4 w-4" />
                Back
              </button>
              {upNext && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(s + 1, total))}
                  className={`${PILL_BUTTON} ${PILL_ON} gap-tight text-sm ${step === 0 ? 'explainer-nudge' : ''}`}
                >
                  Fix {upNext.name.toLowerCase()}
                  <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* The made-up chat: it only shows the result, so nothing in it is tappable. */}
          <div className="pointer-events-none md:w-[24rem] md:flex-none">
            <ProductWindow product="Gym help">
              <div className="flex min-h-[22rem] flex-col p-snug">
                {MESSAGES.map((m, i) => {
                  const prev = MESSAGES[i - 1];
                  const gap = !prev ? '' : !ok('spacing') ? 'mt-1' : prev.me === m.me ? 'mt-tight' : 'mt-default';
                  const right = m.me && ok('side');
                  const filled = m.me && ok('colour');
                  return (
                    <div key={m.text} className={`flex ${right ? 'justify-end' : 'justify-start'} ${gap}`}>
                      <div
                        className={`rounded-card px-snug py-tight text-sm leading-relaxed transition-colors duration-200 ease-out motion-reduce:transition-none ${
                          ok('width') ? 'max-w-[75%]' : 'max-w-full'
                        } ${filled ? 'bg-demo-sent text-demo-text' : 'bg-demo-bubble text-demo-text'}`}
                      >
                        {m.rich && ok('rich') ? <RichReply /> : m.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
