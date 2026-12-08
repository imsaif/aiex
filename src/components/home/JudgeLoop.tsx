'use client';

/**
 * Draft, judge, fix (2026-12-08). One small job worked through in three
 * steps: an AI tool drafts three answer screens, they are judged, and the
 * best one is fixed. Steps advance on their own while the panel is on screen
 * and stop once the reader picks one.
 *
 * Both views (the drafts and the fixed screen) sit in the same grid cell and
 * cross-fade, so the panel never changes height. Plain CSS transitions only.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';

const STEPS = [
  { title: 'Draft', body: 'Your AI tool makes three answer screens in seconds.' },
  { title: 'Judge', body: 'Decide which one works, and why. This is the design work.' },
  { title: 'Fix', body: 'Keep the best one and fix what is still broken.' },
];

const HOLD_MS = 3400;

type Draft = { verdict: string; good: boolean; screen: ReactNode };

function Bubble({ children }: { children: ReactNode }) {
  return (
    <span className="block rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight text-sm leading-snug">
      {children}
    </span>
  );
}

const ANSWER = 'You can return it within 30 days for a full refund.';

const DRAFTS: Draft[] = [
  {
    good: false,
    verdict: 'Reads well, with nothing to check it against.',
    screen: <Bubble>{ANSWER}</Bubble>,
  },
  {
    good: true,
    verdict: 'Shows its source and a way out. The source link is too small to tap.',
    screen: (
      <>
        <Bubble>{ANSWER}</Bubble>
        <span className="block text-sm text-demo-muted underline">Returns policy, section 2</span>
        <span className="block text-sm font-semibold text-demo-brand-strong">Talk to a person</span>
      </>
    ),
  },
  {
    good: false,
    verdict: 'A score nobody can act on.',
    screen: (
      <>
        <Bubble>{ANSWER}</Bubble>
        <span className="inline-block rounded-pill bg-demo-brand-subtle px-tight py-0.5 text-sm font-semibold text-demo-brand-strong">
          98% confident
        </span>
      </>
    ),
  },
];

function Mark({ good }: { good: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-pill text-text-primary ${
        good ? 'bg-status-success/15' : 'bg-status-error/15'
      }`}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {good ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
      </svg>
    </span>
  );
}

function Phone({ children, chosen = false, fill = true }: { children: ReactNode; chosen?: boolean; fill?: boolean }) {
  return (
    <div
      className={`flex ${fill ? 'h-full' : ''} flex-col gap-tight rounded-card border bg-demo-surface p-snug text-demo-text transition-[border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none ${
        chosen ? 'border-demo-outline shadow-card' : 'border-demo-border'
      }`}
    >
      <span className="text-xs font-semibold text-demo-brand-strong">Shop help</span>
      <span className="block self-end rounded-card rounded-br-md bg-demo-brand px-snug py-tight text-sm text-demo-on-brand">
        Can I return these shoes?
      </span>
      {children}
    </div>
  );
}

export function JudgeLoop() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // With motion turned off, show the finished state and stand still.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(2);
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [step, paused, visible]);

  const judged = step >= 1;
  const fixed = step === 2;

  return (
    <div ref={rootRef} className="grid items-start gap-roomy lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12">
      <div className="flex flex-col gap-loose">
        <h2 className="type-h2 text-balance" style={{ color: 'var(--text-hero)' }}>
          AI makes the options. You make the call.
        </h2>
        <ol className="flex flex-col gap-snug" aria-label="Steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-pressed={i === step}
                onClick={() => {
                  setPaused(true);
                  setStep(i);
                }}
                className={`flex w-full items-start gap-snug rounded-card border p-default text-left transition-[background-color,border-color,color] duration-200 ease-out motion-reduce:transition-none ${
                  i === step
                    ? 'border-text-primary bg-text-primary text-background-primary'
                    : 'border-border-primary bg-surface-primary text-text-primary hover:border-text-primary'
                }`}
              >
                <span
                  className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-pill text-sm font-bold ${
                    i === step ? 'bg-background-primary text-text-primary' : 'bg-text-primary text-background-primary'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-base font-bold">{s.title}</span>
                  <span className={`text-sm leading-snug ${i === step ? 'opacity-90' : 'text-text-secondary'}`}>{s.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="type-body text-text-secondary">
          The aiux skills give your AI tool the judgement in step 2, so its first draft is closer to the right one.
        </p>
      </div>

      <div className="rounded-modal border border-border-primary bg-background-tertiary bg-dot-pattern p-default sm:p-loose">
        <p className="mb-default text-sm font-semibold text-text-primary">
          The job: a support chat answer people can check.
        </p>

        <div className="grid">
          {/* Drafts, with verdicts once judged. */}
          <div
            aria-hidden={fixed}
            className={`col-start-1 row-start-1 grid gap-snug transition-opacity duration-200 ease-out motion-reduce:transition-none sm:grid-cols-3 ${
              fixed ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            {DRAFTS.map((d, i) => (
              <div key={i} className="flex flex-col gap-tight">
                <Phone chosen={judged && d.good}>{d.screen}</Phone>
                <p
                  className={`flex items-start gap-tight text-sm leading-snug text-text-secondary transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                    judged ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Mark good={d.good} />
                  <span>{d.verdict}</span>
                </p>
              </div>
            ))}
          </div>

          {/* The fixed screen. */}
          <div
            aria-hidden={!fixed}
            className={`col-start-1 row-start-1 grid items-start gap-loose transition-opacity duration-200 ease-out motion-reduce:transition-none sm:grid-cols-2 ${
              fixed ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Phone chosen fill={false}>
              <Bubble>{ANSWER}</Bubble>
              <span className="flex items-center justify-between rounded-input border border-demo-border px-snug py-tight text-sm">
                <span>Returns policy, section 2</span>
                <span aria-hidden className="text-demo-muted">›</span>
              </span>
              <span className="block rounded-pill border border-demo-brand-border py-tight text-center text-sm font-semibold text-demo-brand-strong">
                Talk to a person
              </span>
            </Phone>
            <ul className="flex flex-col gap-snug text-sm leading-snug text-text-secondary">
              <li className="flex items-start gap-tight">
                <Mark good />
                <span>The source is now a full row you can tap.</span>
              </li>
              <li className="flex items-start gap-tight">
                <Mark good />
                <span>The way out to a person is a real button.</span>
              </li>
              <li className="flex items-start gap-tight">
                <Mark good />
                <span>The score is gone. The source shows why to trust it.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
