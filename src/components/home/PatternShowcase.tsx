'use client';

/**
 * Homepage pattern showcase (2026-12-03): replaces the laptop + phone audit
 * mockup under the hero. An example airline chat, shown whole; the outline
 * moves from reply to reply while the left side names each pattern. Its
 * intro state doubles as the "What is an AI UX audit?" explainer.
 *
 * The chat is a made-up product, so it uses its own teal (`demo-*` tokens)
 * rather than aiux navy. The only aiux mark inside it is the outline.
 *
 * Plain CSS transitions only: this sits
 * on the homepage, so no animation library (see performance.md).
 */

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PATTERN_COUNT } from '@/data/pattern-count';

type Pattern = { name: string; title: string; body: string; icon: ReactNode };

// Glyphs copied from the newsletter band drawings (public/images/newsletter/band)
// so each pattern has the same icon here as in the newsletter.
const PATTERNS: Pattern[] = [
  {
    name: 'Explainable AI',
    title: 'Says where the answer came from',
    body: 'The reply links to the fare rule it used, so people can check it.',
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    name: 'Confidence Visualization',
    title: 'Says how fresh and how sure it is',
    body: 'Seat counts change. It says when it last checked.',
    icon: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
  },
  {
    name: 'Intent Preview',
    title: 'Shows the change before you commit',
    body: 'Old flight, new flight, seat and price, before anything is booked.',
    icon: (
      <>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    name: 'Selective Memory',
    title: 'Remembers what helps, and lets you say no',
    body: 'It offers the saved card, with a way to make it forget.',
    icon: (
      <>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
        <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
        <path d="M6 18a4 4 0 0 1-1.967-.516" />
        <path d="M19.967 17.484A4 4 0 0 1 18 18" />
      </>
    ),
  },
  {
    name: 'Action Audit Trail',
    title: 'Keeps a record you can undo',
    body: 'The change is saved to the trip history and can be reversed for a day.',
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
      </>
    ),
  },
  {
    name: 'Graceful Handoff',
    title: 'A person is one tap away',
    body: 'When the chat is not enough, a human takes over without starting again.',
    icon: (
      <>
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </>
    ),
  },
];

const LAST = PATTERNS.length - 1;

// The audit explainer lives here since 2026-12-18 (it was its own homepage
// section telling the same airline story). The phrase "AI UX audit" matters:
// the homepage ranks for audit searches.
const INTRO_TITLE = 'What is an AI UX audit?';
const INTRO_BODY = `We check your AI screen against ${PATTERN_COUNT} patterns and show which ones are missing. Here are six of them, working in an airline chat.`;
const HOLD_MS = 3200; // each reply stays highlighted this long
const FIRST_MS = 1200; // first highlight comes quickly, so the panel reads as alive
const INTRO_MS = 1500; // a short beat with nothing highlighted between rounds

// The whole chat shows from the start (2026-12-18): most visitors scroll past
// before a build-up finishes, so only the highlight moves.
// active: -1 the intro (nothing selected), 0..5 the reply for that pattern.
type Step = { active: number };

// A Figma-style selection: thin outline, square corner handles and a name
// tag, so the highlight reads as a designer selecting a layer.
function Selection({ on, name }: { on: boolean; name: string }) {
  const handle = 'absolute h-2 w-2 border border-demo-outline bg-demo-surface';
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 border-2 border-demo-outline transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        on ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className={`${handle} -left-1 -top-1`} />
      <span className={`${handle} -right-1 -top-1`} />
      <span className={`${handle} -left-1 -bottom-1`} />
      <span className={`${handle} -right-1 -bottom-1`} />
      <span className="absolute -top-2.5 right-3 whitespace-nowrap rounded-sm bg-demo-outline px-1.5 py-0.5 text-xs font-semibold text-demo-on-brand">
        {name}
      </span>
    </span>
  );
}

export function PatternShowcase() {
  const [step, setStep] = useState<Step>({ active: -1 });
  const [paused, setPaused] = useState(false);
  const firstRound = useRef(true);
  const [visible, setVisible] = useState(false);
  // Hover or keyboard focus inside the panel holds the cycle (WCAG 2.2.2).
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // People who turn motion off get the whole chat at once, standing still.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPaused(true);
    }
  }, []);

  // Only play while the panel is on screen, so nobody scrolls down to a
  // chat that is halfway through.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || held || !visible) return;
    const { active } = step;
    const ms = active === -1 ? (firstRound.current ? FIRST_MS : INTRO_MS) : HOLD_MS;
    if (active === 0) firstRound.current = false;
    const next: Step = { active: active >= LAST ? -1 : active + 1 };
    const t = window.setTimeout(() => setStep(next), ms);
    return () => window.clearTimeout(t);
  }, [step, paused, held, visible]);

  const { active: a } = step;
  const current = a >= 0 ? PATTERNS[a] : null;

  // Choosing a pattern stops the cycle, so it stays on what the reader picked.
  const pick = (i: number) => {
    setPaused(true);
    setStep({ active: i });
  };

  const row = () => 'relative -mx-2 -my-1.5 px-2 py-1.5';

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
      className="rounded-modal border border-border-primary bg-surface-primary shadow-card p-loose sm:p-roomy lg:px-12 lg:py-12 grid gap-roomy lg:gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] items-start text-left"
    >
      {/* Left: the pattern the chat is showing, and all six to jump between. */}
      <div className="min-w-0 flex flex-col gap-loose text-text-primary">
        {/* The question and answer stay put (2026-12-18, design review):
            when the title changed with the cycle, the audit question showed
            for a fraction of each round and the label above it said "skills"
            while the heading said "audit". An h2, as the old audit section's
            was, since the homepage ranks a little for audit searches. */}
        <div className="flex flex-col">
          <p className="mb-1.5 text-sm font-medium leading-snug text-text-secondary">Example: an airline chat</p>
          <h2 className="mb-snug text-2xl sm:text-3xl font-bold tracking-tight leading-tight">{INTRO_TITLE}</h2>
          <p className="text-base leading-normal text-text-secondary">{INTRO_BODY}</p>
        </div>
        {/* Desktop: the pattern being shown, smaller, under the answer. Fixed
            height so the list below never jumps. No aria-live: a read-out
            every few seconds talks over the reader; the pressed button in the
            list says which pattern is shown. Phones get no list or outlines. */}
        <div className="hidden h-[9rem] flex-col overflow-hidden rounded-card border border-border-primary bg-background-secondary px-default py-snug lg:flex">
          {current ? (
            <>
              <p className="mb-1 text-lg font-semibold leading-snug text-text-primary">{current.title}</p>
              <p className="text-base leading-normal text-text-secondary">{current.body}</p>
            </>
          ) : (
            <p className="m-auto text-base text-text-secondary">Pick a pattern to see it in the chat.</p>
          )}
        </div>
        <ul
          aria-label="Patterns in this chat"
          className="hidden lg:grid lg:grid-cols-1 lg:border-l lg:border-border-primary"
        >
          {PATTERNS.map((p, i) => (
            <li key={p.name}>
              <button
                type="button"
                aria-pressed={i === a}
                onClick={() => pick(i)}
                className={`w-full flex items-center gap-snug text-left text-base py-2 lg:py-3 lg:px-4 lg:-ml-px lg:border-l-2 transition-colors duration-200 ease-out ${
                  i === a
                    ? 'text-text-primary font-bold lg:border-text-primary'
                    : 'text-text-secondary hover:text-text-primary lg:border-transparent'
                }`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="flex-shrink-0"
                >
                  {p.icon}
                </svg>
                {p.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-tight">
          <Link
            href="/audit"
            className="group inline-flex items-center gap-tight self-start text-base font-semibold text-text-primary"
          >
            Audit a screenshot
            <svg
              aria-hidden
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <p className="type-caption text-text-secondary">Free, no signup, and screenshots are never stored.</p>
        </div>
      </div>

      {/* Right: the example chat as a frame on a design canvas. A picture of
          a chat: nothing in it is clickable (no dead clicks), and the
          pattern list on the left is what readers use. */}
      {/* min-w-0: never wider than the screen, whatever the chat holds. */}
      <div className="pointer-events-none select-none min-w-0 rounded-card bg-background-tertiary bg-dot-pattern p-tight sm:p-loose">
      <div className="rounded-card border border-demo-border bg-demo-surface text-demo-text shadow-elevated px-default py-default sm:px-loose sm:py-loose flex flex-col gap-default text-base">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-tight font-bold text-demo-brand-strong">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-demo-brand text-demo-on-brand text-xs"
              aria-hidden
            >
              ✈
            </span>
            Trip help
          </p>
          <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden />
        </div>

        <div
          className="self-end max-w-[80%] flex flex-col items-end gap-1"
        >
          <p className="rounded-2xl rounded-br-md bg-demo-brand text-demo-on-brand px-4 py-2 leading-normal">
            Can I move my Lisbon flight to Friday?
          </p>
          <span className="text-sm text-demo-muted">Sent 09:41</span>
        </div>

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 0} name={PATTERNS[0].name} />
            <p className="rounded-2xl rounded-bl-md bg-demo-bubble px-4 py-2 leading-normal">
              Yes. Your fare allows one change for €40.{' '}
              <span className="text-demo-brand underline underline-offset-4">Fare rules, section 4</span>
            </p>
          </div>
        </div>

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 1} name={PATTERNS[1].name} />
            <p className="rounded-2xl rounded-bl-md bg-demo-bubble px-4 py-2 leading-normal">
              Friday 14:10 has 4 seats left.{' '}
              <span className="whitespace-nowrap rounded-pill border border-demo-brand-border px-2 text-sm font-semibold text-demo-brand-strong">
                Checked 2 min ago
              </span>
            </p>
          </div>
        </div>

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 2} name={PATTERNS[2].name} />
            <p className="mb-1.5 leading-normal">Here&apos;s the change before I book it:</p>
            {/* Phones: the flight gets its own row, seat and price share the
                next, so "Fri 14:10" never runs into the seat. */}
            <dl className="grid grid-cols-2 gap-snug rounded-card border border-demo-border px-4 py-2 text-base sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-sm text-demo-muted">Flight</dt>
                <dd className="whitespace-nowrap">
                  Wed 09:30 → <strong className="text-demo-brand-strong">Fri 14:10</strong>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-demo-muted">Seat</dt>
                <dd>Stays 14A</dd>
              </div>
              <div>
                <dt className="text-sm text-demo-muted">You pay</dt>
                <dd>€40 today</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 3} name={PATTERNS[3].name} />
            <div className="flex flex-col items-start gap-1 rounded-input border border-demo-brand-border bg-demo-brand-subtle px-3 py-2 text-base sm:flex-row sm:items-center sm:justify-between sm:gap-snug">
              <span>Pay with your saved card ···· 4242</span>
              <span className="whitespace-nowrap text-sm text-demo-brand underline underline-offset-4">
                Don&apos;t remember it
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 4} name={PATTERNS[4].name} />
            {/* Phones: the note on top, both buttons on their own row. */}
            <div className="flex flex-col items-start gap-snug sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-demo-muted">Saved to your trip history. Undo free for 24 hours.</p>
              <div className="flex flex-wrap gap-tight text-base font-semibold sm:flex-shrink-0 sm:flex-nowrap">
              <span className="rounded-pill border border-demo-brand-border px-4 py-1.5 text-demo-brand-strong">
                Keep Wednesday
              </span>
              <span className="rounded-pill bg-demo-brand px-4 py-1.5 text-demo-on-brand">Move to Friday</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t border-demo-border -my-1"
        />

        <div className="relative">
          <div className={row()}>
            <Selection on={a === 5} name={PATTERNS[5].name} />
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-demo-muted">Something else?</span>
              <span className="font-semibold text-demo-brand underline underline-offset-4">Talk to a person</span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
