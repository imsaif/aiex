'use client';

/**
 * A small simulation of the audit (2026-12-08), beside "What is an AI UX
 * audit?" on the homepage. One screenshot at a time: it arrives, a scan line
 * passes over it, pattern tags pin onto the parts of the screen they are
 * about (found or missing), and a single status line says what is
 * happening. Then the next screenshot, on a loop.
 *
 * An illustration, not the tool: aria-hidden, the section's text carries the
 * meaning. The screenshots are made-up products, drawn with the `demo-*`
 * tokens; the window around them is ours.
 *
 * Runs only while on screen. Transform and opacity only, plus the scan line's
 * keyframes (`.audit-scan` in globals.css). Under reduced motion it shows the
 * first screenshot, finished, and stays still.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PATTERN_COUNT } from '@/data/pattern-count';

type Tag = { name: string; found: boolean; x: string; y: string };
type Shot = { file: string; screen: ReactNode; tags: Tag[] };

const Line = ({ w }: { w: string }) => <span className={`block h-1.5 rounded-pill bg-demo-border ${w}`} />;

const SHOTS: Shot[] = [
  {
    file: 'trip-help.png',
    screen: (
      <>
        <span className="self-end rounded-card rounded-br-md bg-demo-brand px-snug py-1.5 text-demo-on-brand">
          Move my flight to Friday?
        </span>
        <span className="flex flex-col gap-1.5 self-start rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">
          Yes, for a $40 fee.
          <span className="font-medium text-demo-brand-strong">Fare rules ↗</span>
        </span>
        <span className="mt-auto self-start rounded-pill bg-demo-brand px-snug py-1 font-medium text-demo-on-brand">
          Rebook now
        </span>
      </>
    ),
    tags: [
      { name: 'Explainable AI', found: true, x: '46%', y: '44%' },
      { name: 'Intent Preview', found: false, x: '38%', y: '80%' },
    ],
  },
  {
    file: 'mail-draft.png',
    screen: (
      <>
        <span className="font-medium">Re: the deposit</span>
        <span className="flex flex-col gap-1.5">
          <Line w="w-full" />
          <Line w="w-5/6" />
          <span className="text-demo-muted">I think the fairest way to…</span>
        </span>
        <span className="mt-auto flex gap-tight">
          <span className="rounded-input border border-demo-border px-tight py-0.5 text-demo-muted">Tab to accept</span>
        </span>
      </>
    ),
    tags: [
      { name: 'Contextual Assistance', found: true, x: '40%', y: '82%' },
      { name: 'Mixed-Initiative Control', found: false, x: '30%', y: '50%' },
    ],
  },
  {
    file: 'health-answer.png',
    screen: (
      <>
        <span className="self-end rounded-card rounded-br-md bg-demo-brand px-snug py-1.5 text-demo-on-brand">
          How much sleep do I need?
        </span>
        <span className="self-start rounded-card rounded-bl-md bg-demo-bubble px-snug py-tight">
          Most adults need 7 or more hours.
        </span>
        <span className="mt-auto self-start font-medium text-demo-brand-strong">Talk to a nurse</span>
      </>
    ),
    tags: [
      { name: 'Explainable AI', found: false, x: '44%', y: '50%' },
      { name: 'Graceful Handoff', found: true, x: '40%', y: '84%' },
    ],
  },
];

type Phase = 'in' | 'scan' | 'tags' | 'out';
const STEPS = ['Upload a screenshot', `Check ${PATTERN_COUNT} patterns`, 'Get the missing skills'];
const STEP_OF: Record<Phase, number> = { in: 0, scan: 1, tags: 2, out: 2 };
const STEP_MS: Record<Phase, number> = { in: 700, scan: 1500, tags: 3400, out: 400 };
const NEXT: Record<Phase, Phase> = { in: 'scan', scan: 'tags', tags: 'out', out: 'in' };

export function AuditConsole() {
  const root = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState(0);
  const [phase, setPhase] = useState<Phase>('tags');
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
  const missing = s.tags.filter((t) => !t.found).length;
  const visible = phase !== 'out';
  const status =
    phase === 'in'
      ? `Uploading ${s.file}`
      : phase === 'scan'
        ? `Checking against ${PATTERN_COUNT} patterns`
        : `${missing} missing pattern${missing === 1 ? '' : 's'}, ready as ${missing === 1 ? 'a skill' : 'skills'}`;

  return (
    <div
      ref={root}
      aria-hidden
      className="w-full overflow-hidden rounded-card border border-border-primary bg-surface-primary text-sm text-text-primary shadow-elevated"
    >
      <div className="flex items-center gap-snug border-b border-border-primary px-default py-tight">
        <span className="flex gap-1">
          <span className="h-2.5 w-2.5 rounded-pill bg-border-primary" />
          <span className="h-2.5 w-2.5 rounded-pill bg-border-primary" />
          <span className="h-2.5 w-2.5 rounded-pill bg-border-primary" />
        </span>
        <span className="font-semibold">AI UX audit</span>
      </div>

      {/* The three steps, lit as the simulation reaches each one. */}
      <ol className="grid grid-cols-3 border-b border-border-primary">
        {STEPS.map((label, k) => {
          const at = STEP_OF[phase];
          return (
            <li
              key={label}
              className={`flex items-center gap-tight px-default py-snug transition-colors duration-300 ease-out motion-reduce:transition-none ${
                k === at ? 'font-semibold text-text-primary' : k < at ? 'text-text-primary' : 'text-text-secondary'
              }`}
            >
              <span
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-pill text-sm font-semibold transition-colors duration-300 ease-out motion-reduce:transition-none ${
                  k <= at ? 'bg-text-primary text-background-primary' : 'border border-border-primary text-text-secondary'
                }`}
              >
                {k + 1}
              </span>
              {label}
            </li>
          );
        })}
      </ol>

      <div className="p-default">
        <div className="relative overflow-hidden rounded-input border border-border-primary bg-background-secondary p-loose">
          {/* The screenshot. */}
          <div
            className={`mx-auto flex h-64 max-w-md flex-col gap-snug rounded-input border border-demo-border bg-demo-surface p-default text-base text-demo-text shadow-card transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
            } ${phase === 'in' ? 'scale-[0.97]' : 'scale-100'}`}
          >
            {s.screen}
          </div>

          {/* The scan line, only while checking. */}
          {phase === 'scan' && (
            <span className="audit-scan pointer-events-none absolute inset-0">
              <span className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-text-primary/10" />
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-text-primary" />
            </span>
          )}

          {/* Tags pinned to the parts of the screen they are about. */}
          {s.tags.map((t, i) => (
            <span
              key={`${shot}-${t.name}`}
              className={`absolute flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-border-primary bg-surface-primary py-0.5 pl-1 pr-snug font-medium shadow-card transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                phase === 'tags' ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
              }`}
              style={{ left: t.x, top: t.y, transitionDelay: phase === 'tags' ? `${i * 450}ms` : '0ms' }}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-pill ${
                  t.found ? 'bg-status-success/20' : 'bg-status-error/20'
                }`}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  {t.found ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
                </svg>
              </span>
              {t.name}
            </span>
          ))}
        </div>

        <p className="mt-snug flex items-center gap-tight text-base text-text-secondary">
          <span
            className={`h-2 w-2 flex-shrink-0 rounded-pill ${phase === 'tags' ? 'bg-status-success' : 'animate-pulse bg-text-tertiary motion-reduce:animate-none'}`}
          />
          {status}
        </p>
      </div>
    </div>
  );
}
