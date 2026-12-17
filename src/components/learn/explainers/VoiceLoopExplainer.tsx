'use client';

/**
 * Lesson 8, "The voice loop" (2026-12-17). Replaces the six-step list.
 * One spoken request ("Book me into cycling on Thursday") on a phone screen,
 * stepped through Start, Listening, What it heard, Thinking, Answer, Next.
 * At What it heard it has misheard Thursday as Tuesday, so the learner sees
 * why the words go on screen. A card beside the phone gives each step's rule.
 *
 * The wording lives in guides.ts; the phone screen is drawn here.
 */

import { useState } from 'react';
import { ArrowRightIcon, CalendarDaysIcon, CheckIcon, MicrophoneIcon } from '@heroicons/react/24/outline';

import type { VoiceLoopExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type StepId = VoiceLoopExplainerSection['steps'][number]['id'];

/** Bar heights for the waveform, in the spacing scale's rem steps. */
const WAVE = ['h-3', 'h-6', 'h-9', 'h-5', 'h-8', 'h-4', 'h-7', 'h-3', 'h-6', 'h-4'];

/** Looks like a button in the product, but this is a picture of one: no click. */
function Inert({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none inline-flex items-center gap-1 rounded-pill border border-demo-brand-border px-snug py-1 text-sm text-demo-brand-strong">
      {children}
    </span>
  );
}

function Mic({ live }: { live: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none flex h-14 w-14 items-center justify-center rounded-pill ${
        live ? 'bg-demo-brand text-demo-on-brand' : 'border-2 border-demo-brand-border text-demo-brand-strong'
      }`}
    >
      <MicrophoneIcon className="h-7 w-7" />
    </span>
  );
}

/** What the phone shows at each moment. */
function Screen({ step }: { step: StepId }) {
  switch (step) {
    case 'start':
      return (
        <div className="m-auto flex flex-col items-center gap-snug text-center">
          <Mic live={false} />
          <span className="text-base text-demo-text">Tap the mic and talk</span>
          <span className="text-sm text-demo-muted">It only listens while you hold it</span>
        </div>
      );
    case 'listening':
      return (
        <div className="m-auto flex flex-col items-center gap-snug text-center">
          <div aria-hidden="true" className="flex h-10 items-center gap-1">
            {WAVE.map((h, i) => (
              <span
                key={i}
                className={`w-1.5 rounded-pill bg-demo-brand ${h} animate-pulse motion-reduce:animate-none`}
                style={{ animationDelay: `${i * 90}ms` }}
              />
            ))}
          </div>
          <span className="text-base text-demo-text">Listening…</span>
          <Mic live />
        </div>
      );
    case 'heard':
      return (
        <div className="flex flex-col gap-snug">
          <span className="text-sm text-demo-muted">I heard</span>
          <p className="m-0 text-lg leading-relaxed text-demo-text">
            “Book me into cycling on <span className="rounded-input bg-demo-brand-subtle px-1 font-semibold">Tuesday</span>”
          </p>
          <span className="flex flex-wrap items-center gap-tight">
            <span className="text-sm text-demo-muted">Did you mean</span>
            <Inert>Thursday</Inert>
            <Inert>Change it</Inert>
          </span>
        </div>
      );
    case 'thinking':
      return (
        <div className="flex flex-col gap-snug">
          <span className="text-sm text-demo-muted">I heard</span>
          <p className="m-0 text-lg leading-relaxed text-demo-text">“Book me into cycling on Thursday”</p>
          <span className="flex items-center gap-tight text-base text-demo-muted">
            <span aria-hidden="true" className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 animate-pulse rounded-pill bg-demo-muted motion-reduce:animate-none"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </span>
            Booking…
          </span>
        </div>
      );
    case 'answer':
      return (
        <div className="flex flex-col gap-snug">
          <span className="flex items-start gap-tight text-base leading-relaxed text-demo-text">
            <span aria-hidden="true" className="pt-1 text-demo-brand-strong">
              ♪
            </span>
            <span>
              <span className="text-sm text-demo-muted">Says out loud: </span>“Done. You’re in cycling on Thursday at 6.”
            </span>
          </span>
          <div className="flex items-center gap-snug rounded-card border border-demo-border p-snug">
            <CalendarDaysIcon aria-hidden="true" className="h-6 w-6 flex-none text-demo-brand-strong" />
            <span className="flex flex-col text-base text-demo-text">
              <span className="font-semibold">Cycling, Thursday 6 pm</span>
              <span className="text-sm text-demo-muted">Studio 2 · 45 minutes · with Sam</span>
            </span>
          </div>
        </div>
      );
    case 'next':
      return (
        <div className="flex flex-col gap-snug">
          <div className="flex items-center gap-snug rounded-card border border-demo-border p-snug opacity-70">
            <CalendarDaysIcon aria-hidden="true" className="h-6 w-6 flex-none text-demo-brand-strong" />
            <span className="text-base font-semibold text-demo-text">Cycling, Thursday 6 pm</span>
          </div>
          <span className="text-base text-demo-text">Anything else?</span>
          <span className="flex flex-wrap gap-tight">
            <Inert>Add it to my calendar</Inert>
            <Inert>Book a friend in too</Inert>
          </span>
          <span className="mt-default flex items-center gap-snug self-center">
            <Mic live />
            <span className="text-sm text-demo-muted">Still listening</span>
          </span>
        </div>
      );
  }
}

export function VoiceLoopExplainer({ section }: { section: VoiceLoopExplainerSection }) {
  const STEPS = section.steps;
  const [step, setStep] = useState<StepId | null>(null);
  const [seen, setSeen] = useState<StepId[]>([]);

  const go = (id: StepId) => {
    setStep(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };
  const reset = () => {
    setStep(null);
    setSeen([]);
  };

  const index = step ? STEPS.findIndex((s) => s.id === step) : -1;
  const current = index >= 0 ? STEPS[index] : null;
  const next = STEPS[index + 1];

  return (
    <ExplainerShell wide instruction={section.instruction} title={section.title} status={`${seen.length} of ${STEPS.length} seen`} quiet>
      <div className="flex flex-col gap-loose">
        <p className="m-0 text-base leading-relaxed text-text-primary">{section.scenario}</p>

        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-start">
          {/* Steps, then the rule; on wide screens this column sits right of the phone. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label={section.pickLabel} className="grid grid-cols-3 gap-tight">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={step === s.id}
                  onClick={() => go(s.id)}
                  className={`${PILL_BUTTON} ${step === s.id ? PILL_ON : PILL_OFF} justify-center whitespace-nowrap px-tight text-sm ${!step && i === 0 ? 'explainer-nudge' : ''}`}
                >
                  {s.name}
                  {/* Space for the tick is always kept, so a chip never changes size when it gets one. */}
                  <CheckIcon
                    aria-hidden="true"
                    className={`ml-1 inline h-4 w-4 flex-none ${seen.includes(s.id) && step !== s.id ? '' : 'invisible'}`}
                  />
                </button>
              ))}
            </div>

            {/* Always on screen at one height, so stepping never makes the layout jump. */}
            <div
              data-testid="voice-card"
              className="flex min-h-[12rem] flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default"
            >
              <div key={current?.id ?? 'idle'} aria-live="polite" className="explainer-fade flex flex-col gap-tight">
                <span className="font-bold text-text-primary">{current ? `${index + 1}. ${current.name}` : 'What to look for'}</span>
                <p className="m-0 text-base leading-relaxed text-text-primary">{current ? current.rule : section.card.idle}</p>
              </div>
              <div className="mt-auto flex flex-wrap justify-between gap-tight pt-snug">
                <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                  Reset
                </button>
                {(!current || next) && (
                  <button
                    type="button"
                    onClick={() => go(current ? next.id : STEPS[0].id)}
                    className={`${PILL_BUTTON} ${PILL_ON} gap-tight text-sm`}
                  >
                    {current ? `Next: ${next.name}` : 'Begin'}
                    <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 md:flex-[3]">
            <ProductWindow product="Gym help">
              <div data-testid="voice-screen" className="flex min-h-[20rem] flex-col p-default">
                {step ? (
                  <div key={step} className="explainer-fade flex flex-1 flex-col">
                    <Screen step={step} />
                  </div>
                ) : (
                  <p className="m-auto text-sm text-demo-muted">Pick a step to see the screen.</p>
                )}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
