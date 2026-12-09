'use client';

/**
 * The audit, shown the way a designer marks up a screen (2026-12-09), beside
 * "What is an AI UX audit?" on the homepage. Same hand as the hero sketches:
 * a slightly tilted screen, loose hand-drawn rings round the parts the audit
 * is about (solid when the pattern is there, dashed when it is missing), and
 * a note for each on the left with an arrow pointing in. Then the next screenshot, on a loop.
 *
 * An illustration, not the tool: aria-hidden, the section's text carries the
 * meaning. The screenshots are made-up products drawn with the `demo-*`
 * tokens.
 *
 * Runs only while on screen. Transform and opacity only. Under reduced motion
 * it shows the first screenshot, marked, and stays still. Phones get the
 * screen and its rings without the notes column.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PATTERN_COUNT } from '@/data/pattern-count';

type Mark = { name: string; found: boolean; note: string };
type Part = { node: ReactNode; mark?: Mark; className?: string };
type Shot = { title: string; parts: Part[] };

const Line = ({ w }: { w: string }) => <span className={`block h-1.5 rounded-pill bg-demo-border ${w}`} />;

const SHOTS: Shot[] = [
  {
    title: 'Trip help',
    parts: [
      {
        className: 'self-end',
        node: (
          <span className="block rounded-card rounded-br-md bg-demo-brand px-snug py-1.5 text-demo-on-brand">
            Move my flight to Friday?
          </span>
        ),
      },
      {
        className: 'self-start',
        mark: { name: 'Explainable AI', found: true, note: 'Links the fare rule' },
        node: (
          <span className="flex flex-col gap-1 rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">
            Yes, for a $40 fee.
            <span className="font-medium text-demo-brand-strong underline underline-offset-4">Fare rules, section 4</span>
          </span>
        ),
      },
      {
        className: 'self-start',
        mark: { name: 'Intent Preview', found: false, note: 'Books before showing the change' },
        node: (
          <span className="block rounded-pill bg-demo-brand px-default py-1.5 font-medium text-demo-on-brand">
            Rebook now
          </span>
        ),
      },
    ],
  },
  {
    title: 'Mail',
    parts: [
      { className: 'self-stretch', node: <span className="block font-medium">Re: the deposit</span> },
      {
        className: 'self-stretch',
        node: (
          <span className="flex flex-col gap-1.5">
            <Line w="w-full" />
            <Line w="w-5/6" />
          </span>
        ),
      },
      {
        className: 'self-start',
        mark: { name: 'Mixed-Initiative Control', found: false, note: 'No way to say no to it' },
        node: <span className="block text-demo-muted">I think the fairest way to…</span>,
      },
      {
        className: 'self-start',
        mark: { name: 'Contextual Assistance', found: true, note: 'Help right where you type' },
        node: (
          <span className="block rounded-input border border-demo-border px-tight py-0.5 text-demo-muted">
            Tab to accept
          </span>
        ),
      },
    ],
  },
  {
    title: 'Health answers',
    parts: [
      {
        className: 'self-end',
        node: (
          <span className="block rounded-card rounded-br-md bg-demo-brand px-snug py-1.5 text-demo-on-brand">
            How much sleep do I need?
          </span>
        ),
      },
      {
        className: 'self-start',
        mark: { name: 'Explainable AI', found: false, note: 'No source to check' },
        node: (
          <span className="block rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">
            Most adults need 7 or more hours.
          </span>
        ),
      },
      {
        className: 'self-start',
        mark: { name: 'Graceful Handoff', found: true, note: 'A person is one tap away' },
        node: <span className="block font-medium text-demo-brand-strong">Talk to a nurse</span>,
      },
    ],
  },
];

// Loose, uneven rings and boxes, so the marks read as drawn by hand.
const RING = { borderRadius: '48% 52% 46% 54% / 56% 44% 58% 42%' };
const BOX = { borderRadius: '10px 13px 9px 12px' };

type Phase = 'in' | 'mark' | 'out';
const STEP_MS: Record<Phase, number> = { in: 600, mark: 4200, out: 450 };
const NEXT: Record<Phase, Phase> = { in: 'mark', mark: 'out', out: 'in' };

function Arrow({ found }: { found: boolean }) {
  return (
    <svg
      width="72"
      height="24"
      viewBox="0 0 72 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={found ? 'text-text-primary' : 'text-status-error'}
      stroke="currentColor"
    >
      <path d="M2 14 C 22 6, 44 6, 66 12" />
      <path d="M57 6 L 67 12 L 58 18" />
    </svg>
  );
}

export function AuditConsole() {
  const root = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState(0);
  const [phase, setPhase] = useState<Phase>('mark');
  const [running, setRunning] = useState(false);

  // Play only while on screen, and never under reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      if (phase === 'out') setShot((s) => (s + 1) % SHOTS.length);
      setPhase(NEXT[phase]);
    }, STEP_MS[phase]);
    return () => window.clearTimeout(t);
  }, [running, phase]);

  const s = SHOTS[shot];
  const marks = s.parts.filter((p) => p.mark).map((p) => p.mark as Mark);
  const missingMarks = marks.filter((m) => !m.found);
  const missing = missingMarks.length;
  const missingNames = missingMarks.map((m) => m.name).join(' and ');
  const shown = phase === 'mark';
  const fade = 'transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none';
  // Each mark lands a beat after the one before.
  const delay = (k: number) => ({ transitionDelay: shown ? `${250 + k * 500}ms` : '0ms' });

  return (
    <div
      ref={root}
      aria-hidden
      className="flex flex-col gap-default rounded-modal border border-border-primary bg-background-tertiary bg-dot-pattern p-loose lg:p-roomy"
    >
      <div className="grid items-center gap-loose md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        {/* The notes, one per mark, pointing in at the screen. */}
        <ul className="hidden flex-col gap-roomy md:flex">
          {marks.map((m, k) => (
            <li
              key={`${shot}-${m.name}`}
              className={`flex flex-col items-end gap-1 text-right ${fade} ${k % 2 ? 'rotate-2' : '-rotate-2'} ${
                shown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
              }`}
              style={delay(k)}
            >
              <span
                className={`border-2 bg-surface-primary px-snug py-1 text-base font-bold text-text-primary ${
                  m.found ? 'border-text-primary' : 'border-dashed border-status-error'
                }`}
                style={BOX}
              >
                {m.name}
              </span>
              <span className="text-sm text-text-secondary">
                {m.found ? 'Found: ' : 'Missing: '}
                {m.note.charAt(0).toLowerCase() + m.note.slice(1)}
              </span>
              <span className="-mr-default">
                <Arrow found={m.found} />
              </span>
            </li>
          ))}
        </ul>

        {/* The screenshot, a little tilted, with its parts ringed. */}
        <div
          className={`relative mx-auto w-full max-w-sm -rotate-1 border-2 border-text-primary bg-demo-surface p-loose text-base text-demo-text ${fade} ${
            phase === 'out' ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ borderRadius: '14px 18px 12px 16px' }}
        >
          <div className="flex min-h-[15rem] flex-col gap-snug">
            <p className="mb-tight flex items-center gap-tight font-bold text-demo-brand-strong">
              <span className="h-5 w-5 rounded-md bg-demo-brand" />
              {s.title}
            </p>
            {s.parts.map((p, i) => {
              const k = p.mark ? marks.indexOf(p.mark) : -1;
              return (
                <div key={`${shot}-${i}`} className={`relative ${p.className ?? ''} ${p.mark ? 'mt-tight' : ''}`}>
                  {p.node}
                  {p.mark && (
                    <span
                      className={`pointer-events-none absolute -inset-x-snug -inset-y-tight border-2 ${fade} ${
                        p.mark.found ? 'border-text-primary' : 'border-dashed border-status-error'
                      } ${shown ? 'scale-100 opacity-100' : 'scale-90 opacity-0'} ${k % 2 ? 'rotate-2' : '-rotate-2'}`}
                      style={{ ...RING, ...delay(k) }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="text-center text-base text-text-secondary">
        Checked against {PATTERN_COUNT} patterns ·{' '}
        <span
          key={shot}
          className={`font-semibold text-text-primary transition-opacity duration-300 ease-out motion-reduce:transition-none ${
            phase === 'out' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {missingNames} {missing === 1 ? 'is' : 'are'} missing, ready as {missing === 1 ? 'a skill' : 'skills'}
        </span>
      </p>
    </div>
  );
}
