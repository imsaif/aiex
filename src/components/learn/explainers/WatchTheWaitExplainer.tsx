'use client';

/**
 * Lesson 4, "Pick by how long the wait is": pick a wait and watch what the
 * person sees, live, in the gym chat (2026-12-15). Replaces the list of
 * three. Typing dots for a quick question, streaming text with a cursor and
 * a Stop button for a normal answer, named steps for a long job.
 *
 * The wording lives in guides.ts; the chat script is drawn here.
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowPathIcon, CheckIcon, StopIcon } from '@heroicons/react/24/outline';

import type { WatchTheWaitExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, ProductWindow } from './ExplainerShell';

type WaitId = WatchTheWaitExplainerSection['waits'][number]['id'];
type Phase = 'idle' | 'dots' | 'steps' | 'stream' | 'done' | 'stopped';

const SCRIPT: Record<WaitId, { question: string; answer: string }> = {
  quick: {
    question: 'Is the pool open today?',
    answer: 'Yes, until 9 pm.',
  },
  normal: {
    question: 'My knees ache after squats. What can I change?',
    answer:
      'Try lighter goblet squats with your heels on a small plate, and only go as low as feels comfortable. Swap lunges for step-ups this week, and ask a trainer to watch your form.',
  },
  long: {
    question: 'Plan my training week around my classes.',
    answer:
      'Here’s your week: Monday, cycling at 6 pm. Tuesday, rest. Wednesday, strength with a trainer. Thursday, rest. Friday, yoga at 7 am.',
  },
};

const LONG_STEPS = ['Checking your bookings…', 'Reading the timetable…', 'Writing your plan…'];

const DOTS_MS = 1600;
const STEP_MS = 1300;
const WORD_MS = 90;

export function WatchTheWaitExplainer({ section }: { section: WatchTheWaitExplainerSection }) {
  const WAITS = section.waits;
  const [wait, setWait] = useState<WaitId | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepsDone, setStepsDone] = useState(0);
  const [words, setWords] = useState(0);
  const [watched, setWatched] = useState<WaitId[]>([]);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);
  const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  const play = (id: WaitId) => {
    clear();
    setWait(id);
    setWords(0);
    setStepsDone(0);
    const total = SCRIPT[id].answer.split(' ').length;
    const finish = () => {
      setPhase('done');
      setWatched((w) => (w.includes(id) ? w : [...w, id]));
    };
    const stream = (start: number) => {
      at(start, () => setPhase('stream'));
      for (let i = 1; i <= total; i++) at(start + i * WORD_MS, () => setWords(i));
      at(start + total * WORD_MS + 1, finish);
    };

    if (id === 'quick') {
      setPhase('dots');
      at(DOTS_MS, () => {
        setWords(total);
        finish();
      });
    } else if (id === 'normal') {
      setPhase('stream');
      stream(0);
    } else {
      setPhase('steps');
      LONG_STEPS.forEach((_, i) => at((i + 1) * STEP_MS, () => setStepsDone(i + 1)));
      stream(LONG_STEPS.length * STEP_MS);
    }
  };

  const stop = () => {
    clear();
    setPhase('stopped');
    if (wait) setWatched((w) => (w.includes(wait) ? w : [...w, wait]));
  };

  const reset = () => {
    clear();
    setWait(null);
    setPhase('idle');
    setWords(0);
    setStepsDone(0);
    setWatched([]);
  };

  const current = WAITS.find((w) => w.id === wait);
  const script = wait ? SCRIPT[wait] : null;
  const answerWords = script ? script.answer.split(' ') : [];
  const showAnswer = phase === 'stream' || phase === 'done' || phase === 'stopped';

  return (
    <ExplainerShell
      wide
      instruction={section.instruction}
      title={section.title}
      status={`${watched.length} of ${WAITS.length} watched`}
      onReset={reset}
      quiet
    >
      <div className="flex flex-col gap-loose">
        <div className="flex flex-col gap-loose md:flex-row-reverse md:items-start">
          {/* Picker, then the rule; on wide screens this column sits right of the chat. */}
          <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
            <div role="group" aria-label="How long is the wait?" className="grid grid-cols-3 gap-tight">
              {WAITS.map((w) => {
                const on = wait === w.id;
                const seen = watched.includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => play(w.id)}
                    className={`flex cursor-pointer flex-col items-start gap-0.5 rounded-card border px-snug py-tight text-left transition-colors duration-150 ease-out motion-reduce:transition-none ${
                      on
                        ? 'border-accent-primary bg-accent-primary text-text-on-accent'
                        : 'border-border-secondary bg-surface-primary text-text-primary hover:border-demo-brand-border'
                    } ${!wait && w.id === 'quick' ? 'explainer-nudge' : ''}`}
                  >
                    <span className="flex items-center gap-1 font-bold">
                      {w.label}
                      {seen && <CheckIcon aria-hidden="true" className="h-4 w-4" />}
                    </span>
                    <span className={`text-sm ${on ? 'text-text-on-accent' : 'text-text-secondary'}`}>{w.when}</span>
                  </button>
                );
              })}
            </div>
            {/* Always on screen at one height, so picking a wait never makes the layout jump. */}
            <div className="flex min-h-[12rem] flex-col gap-tight rounded-card border border-border-secondary bg-surface-primary p-default">
              <div key={current?.id ?? 'idle'} aria-live="polite" className="explainer-fade flex flex-col gap-tight">
                <span className="font-bold text-text-primary">{current ? current.name : 'What to look for'}</span>
                <p className="m-0 text-base leading-relaxed text-text-primary">{current ? current.rule : section.cardIdle}</p>
              </div>
              <button
                type="button"
                onClick={() => current && play(current.id)}
                tabIndex={current && (phase === 'done' || phase === 'stopped') ? undefined : -1}
                aria-hidden={current && (phase === 'done' || phase === 'stopped') ? undefined : true}
                className={`${PILL_BUTTON} ${PILL_OFF} mt-auto gap-tight self-start text-sm ${
                  current && (phase === 'done' || phase === 'stopped') ? '' : 'invisible'
                }`}
              >
                <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
                Watch again
              </button>
            </div>
          </div>

          <div className="min-w-0 md:flex-[3]">
            <ProductWindow product="Gym help">
              <div className="flex min-h-[22rem] flex-col gap-snug p-default">
                {!script && <p className="m-auto text-sm text-demo-muted">{section.emptyNote}</p>}
                {script && (
                  <>
                    <div className="flex justify-end">
                      <div className="max-w-[75%] rounded-card bg-demo-sent px-snug py-tight text-base leading-relaxed text-demo-text">
                        {script.question}
                      </div>
                    </div>

                    {phase === 'dots' && (
                      <div
                        role="status"
                        aria-label="Assistant is typing"
                        className="flex w-fit items-center gap-1 rounded-card bg-demo-bubble px-snug py-snug"
                      >
                        {[0, 150, 300].map((d) => (
                          <span
                            key={d}
                            style={{ animationDelay: `${d}ms` }}
                            className="h-2 w-2 rounded-pill bg-demo-muted motion-safe:animate-bounce"
                          />
                        ))}
                      </div>
                    )}

                    {wait === 'long' && phase !== 'idle' && (
                      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-base">
                        {LONG_STEPS.slice(0, Math.min(stepsDone + 1, LONG_STEPS.length)).map((s, i) => {
                          const done = i < stepsDone;
                          return (
                            <li key={s} className={`flex items-center gap-tight ${done ? 'text-demo-muted' : 'text-demo-text'}`}>
                              {done ? (
                                <CheckIcon aria-hidden="true" className="h-4 w-4 flex-none" />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 flex-none rounded-pill bg-demo-brand motion-safe:animate-pulse"
                                />
                              )}
                              {s}
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {showAnswer && (
                      <div className="flex flex-col items-start gap-tight">
                        <div className="max-w-[75%] rounded-card bg-demo-bubble px-snug py-tight text-base leading-relaxed text-demo-text">
                          <span data-testid="wait-answer">{answerWords.slice(0, words).join(' ')}</span>
                          {phase === 'stream' && (
                            <span
                              aria-hidden="true"
                              className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-demo-text motion-safe:animate-pulse"
                            />
                          )}
                          {phase === 'stopped' && <span className="ml-1 text-demo-muted">Stopped</span>}
                        </div>
                        {phase === 'stream' && (
                          <button
                            type="button"
                            onClick={stop}
                            className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1 rounded-pill border border-demo-border bg-demo-surface px-snug text-sm font-medium text-demo-text hover:border-demo-brand-border"
                          >
                            <StopIcon aria-hidden="true" className="h-4 w-4" />
                            Stop
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </ProductWindow>
          </div>
        </div>
      </div>
    </ExplainerShell>
  );
}
