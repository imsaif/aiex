'use client';

/**
 * Lesson 1, "Four ways in": switch between four ways of doing one job and
 * watch the screen and the effort change (2026-12-15). Replaces the table.
 */

import { useState } from 'react';
import { ChatBubbleOvalLeftEllipsisIcon, CheckIcon, CommandLineIcon, CursorArrowRaysIcon, NumberedListIcon } from '@heroicons/react/24/outline';

import type { FourWaysExplainerSection } from '@/types/lesson';
import { ExplainerShell, PILL_BUTTON, PILL_OFF, PILL_ON, ProductWindow } from './ExplainerShell';

type ModeId = FourWaysExplainerSection['modes'][number]['id'];

const ICONS: Record<ModeId, typeof CommandLineIcon> = {
  click: CursorArrowRaysIcon,
  command: CommandLineIcon,
  steps: NumberedListIcon,
  chat: ChatBubbleOvalLeftEllipsisIcon,
};

const CHIP = 'rounded-pill border border-demo-border bg-demo-surface px-snug py-1 text-sm';

function Screen({ mode }: { mode: ModeId }) {
  switch (mode) {
    case 'click':
      return (
        <div className="flex flex-col items-start gap-snug">
          <div className="w-full rounded-input border border-demo-border bg-demo-surface px-default py-snug">
            <div className="font-bold">Cycling, Studio 2</div>
            <div className="text-sm text-demo-muted">Today at 6pm · 45 min · 4 spots left</div>
          </div>
          <span className="rounded-pill bg-demo-brand px-default py-tight font-medium text-demo-on-brand">Book cycling at 6pm</span>
        </div>
      );
    case 'command':
      return (
        <div className="flex flex-col gap-tight">
          <div className="rounded-input border border-demo-border bg-demo-surface px-snug py-snug font-mono">
            /book cycling today 6pm<span className="text-demo-brand">|</span>
          </div>
          <div className="rounded-input border border-demo-border bg-demo-surface px-snug py-tight text-sm text-demo-muted">
            <span className="font-mono text-demo-brand">/book</span> book a class ·{' '}
            <span className="font-mono text-demo-brand">/cancel</span> cancel a booking
          </div>
        </div>
      );
    case 'steps':
      return (
        <div className="flex flex-col gap-snug">
          <div className="flex flex-wrap gap-tight">
            <span className={CHIP}>1 · Day: Today</span>
            <span className={CHIP}>2 · Time: 6pm</span>
            <span className="rounded-pill border border-demo-brand bg-demo-brand-subtle px-snug py-1 text-sm font-medium text-demo-brand-strong">
              3 · Pick a class
            </span>
          </div>
          <div className="flex flex-wrap gap-tight">
            {['Yoga · 8 spots', 'Cycling · 4 spots', 'HIIT · full'].map((r) => (
              <span key={r} className="rounded-input border border-demo-border bg-demo-surface px-default py-snug">
                {r}
              </span>
            ))}
          </div>
        </div>
      );
    case 'chat':
      return (
        <div className="flex flex-col gap-snug">
          <span className="max-w-[80%] self-start rounded-card border border-demo-border bg-demo-surface px-snug py-tight">
            Hi! What can I help you with today?
          </span>
          <span className="rounded-pill border border-demo-border bg-demo-surface px-default py-tight text-demo-muted">
            Type a message…
          </span>
        </div>
      );
  }
}

export function FourWaysExplainer({ section }: { section: FourWaysExplainerSection }) {
  const MODES = section.modes;
  const [mode, setMode] = useState<ModeId>('click');
  const [seen, setSeen] = useState<ModeId[]>(['click']);
  const current = MODES.find((m) => m.id === mode) ?? MODES[0];
  const nextUp = seen.length === 1 ? MODES.find((m) => !seen.includes(m.id)) : undefined;

  const pick = (id: ModeId) => {
    setMode(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };

  const reset = () => {
    setMode('click');
    setSeen(['click']);
  };

  return (
    <ExplainerShell
      wide
      quiet
      instruction={section.instruction}
      title={section.title}
      status={seen.length === MODES.length ? section.doneStatus : `${seen.length} of ${MODES.length} tried`}
    >
      {/* Same layout as the other single-screen bites: screen left, choices and card right. */}
      <div className="flex flex-col gap-loose md:flex-row-reverse md:items-stretch">
        <div className="flex min-w-0 flex-col gap-snug md:flex-[2]">
          <div role="group" aria-label="Pick a way in" className="grid grid-cols-2 gap-tight">
            {MODES.map(({ id, label }) => {
              const Icon = ICONS[id];
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === mode}
                  onClick={() => pick(id)}
                  className={`${PILL_BUTTON} ${id === mode ? PILL_ON : PILL_OFF} justify-center whitespace-nowrap px-tight ${nextUp?.id === id ? 'explainer-nudge' : ''}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5 flex-none" />
                  {label}
                  {/* Space for the tick is always kept, so a pill never changes size when it gets one. */}
                  <CheckIcon aria-hidden="true" className={`h-4 w-4 flex-none ${seen.includes(id) ? '' : 'invisible'}`} />
                </button>
              );
            })}
          </div>

          {/* Always on screen and stretched to the screen's height, so the two columns end level. */}
          <div className="flex min-h-[12rem] flex-1 flex-col gap-snug rounded-card border border-border-secondary bg-surface-primary p-default">
            <dl key={mode} aria-live="polite" className="explainer-fade m-0 flex flex-col gap-tight leading-relaxed">
              <dt className="font-bold text-text-primary">Their effort</dt>
              <dd className="m-0 text-base text-text-primary">{current.effort}</dd>
              <dt className="mt-tight font-bold text-text-primary">Fits when</dt>
              <dd className="m-0 text-base text-text-primary">{current.fit}</dd>
            </dl>
            <div className="mt-auto pt-snug">
              <button type="button" onClick={reset} className={`${PILL_BUTTON} ${PILL_OFF} text-sm`}>
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col md:flex-[3]">
          <ProductWindow product="Gym help">
            {/* A picture of a screen: nothing inside is meant to be pressed. */}
            <div
              key={mode}
              className="explainer-fade pointer-events-none flex min-h-[22rem] flex-col justify-center bg-demo-bubble p-loose"
            >
              <Screen mode={mode} />
            </div>
          </ProductWindow>
        </div>
      </div>
    </ExplainerShell>
  );
}
