'use client';

/**
 * Homepage pattern showcase (2026-12-03): replaces the laptop + phone audit
 * mockup under the hero. Its intro doubles as the "What is an AI UX audit?"
 * explainer.
 *
 * 2026-12-29 (canvas direction E1): wide instead of tall. Six pattern tabs,
 * and the airline chat shows the question plus only the reply for the chosen
 * pattern, under a designer-style selection. It goes round the six once on
 * its own, then stops on the first; a click stops it at once. Was ~856px tall
 * on desktop, now about half.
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
    title: 'Remembers, but lets you say no',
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
const INTRO_BODY = `We check your AI screen against ${PATTERN_COUNT} patterns and show which are missing. Here are six of them, in an airline chat.`;
const HOLD_MS = 2500; // each reply stays highlighted this long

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
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  // Keyboard focus inside the panel holds the cycle; picking a tab stops it
  // (WCAG 2.2.2). Hover no longer holds it (2026-12-29): the card fills most
  // of the screen, so a resting mouse froze it before it ever moved.
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // People who turn motion off see the first pattern, standing still.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  // Only play while the panel is on screen, so nobody scrolls down to a
  // cycle that is halfway through.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Round the six once, then rest on the first (Imran, 2026-12-29): everyone
  // sees all six, and nothing keeps moving while they read on.
  useEffect(() => {
    if (paused || held || !visible) return;
    const t = window.setTimeout(() => {
      if (active >= LAST) {
        setActive(0);
        setPaused(true);
      } else setActive(active + 1);
    }, HOLD_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, held, visible]);

  // Choosing a pattern stops the cycle, so it stays on what the reader picked.
  const pick = (i: number) => {
    setPaused(true);
    setActive(i);
  };

  const current = PATTERNS[active];

  // One reply per pattern, in pattern order. All are rendered in the same
  // grid cell and cross-faded, so the chat keeps the height of the tallest.
  const replies: ReactNode[] = [
    <p key="xai" className="rounded-2xl rounded-bl-md bg-demo-bubble px-4 py-2 leading-normal">
      Yes. Your fare allows one change for €40.{' '}
      <span className="text-demo-brand underline underline-offset-4">Fare rules, section 4</span>
    </p>,
    <p key="conf" className="rounded-2xl rounded-bl-md bg-demo-bubble px-4 py-2 leading-normal">
      Friday 14:10 has 4 seats left.{' '}
      <span className="whitespace-nowrap rounded-pill border border-demo-brand-border px-2 text-sm font-semibold text-demo-brand-strong">
        Checked 2 min ago
      </span>
    </p>,
    <div key="intent">
      <p className="mb-1.5 leading-normal">Here&apos;s the change before I book it:</p>
      <dl className="grid grid-cols-2 gap-snug rounded-card border border-demo-border bg-demo-surface px-4 py-2 text-base sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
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
    </div>,
    <div key="mem" className="flex flex-col items-start gap-1 rounded-input border border-demo-brand-border bg-demo-brand-subtle px-3 py-2 text-base sm:flex-row sm:items-center sm:justify-between sm:gap-snug">
      <span>Pay with your saved card ···· 4242</span>
      <span className="whitespace-nowrap text-sm text-demo-brand underline underline-offset-4">Don&apos;t remember it</span>
    </div>,
    <div key="trail" className="flex flex-col items-start gap-snug sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-demo-muted">Saved to your trip history. Undo free for 24 hours.</p>
      <div className="flex flex-wrap gap-tight text-base font-semibold sm:flex-shrink-0 sm:flex-nowrap">
        <span className="rounded-pill border border-demo-brand-border px-4 py-1.5 text-demo-brand-strong">Keep Wednesday</span>
        <span className="rounded-pill bg-demo-brand px-4 py-1.5 text-demo-on-brand">Move to Friday</span>
      </div>
    </div>,
    <div key="handoff" className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-demo-muted">Something else?</span>
      <span className="font-semibold text-demo-brand underline underline-offset-4">Talk to a person</span>
    </div>,
  ];

  return (
    <div
      ref={rootRef}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
      className="rounded-modal border border-border-primary bg-surface-primary shadow-card p-loose sm:p-roomy lg:px-12 lg:py-10 flex flex-col gap-loose text-left text-text-primary"
    >
      {/* The question and one sentence; the audit link to the right. An h2,
          as the old audit section's was. */}
      <div className="flex flex-col gap-loose md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-tight">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">{INTRO_TITLE}</h2>
          <p className="text-base leading-normal text-text-secondary">{INTRO_BODY}</p>
        </div>
        {/* Secondary to the hero's "Get your skills" (2026-12-18): outlined. */}
        <div className="flex flex-shrink-0 flex-col items-start gap-tight md:items-end">
          <Link
            href="/audit"
            className="inline-flex items-center justify-center gap-tight rounded-pill border border-border-primary bg-surface-primary px-roomy py-snug text-base font-semibold text-text-primary transition-colors duration-200 ease-out hover:border-text-primary motion-reduce:transition-none"
          >
            Audit a screenshot
          </Link>
          <p className="type-caption text-text-secondary">Free, no signup, and screenshots are never stored.</p>
        </div>
      </div>

      {/* The six patterns: two even rows of three, so none sits alone on a
          row. Phones: one row that scrolls sideways. */}
      <ul
        aria-label="Patterns in this chat"
        className="-mx-loose flex gap-tight overflow-x-auto px-loose pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {PATTERNS.map((p, i) => (
          <li key={p.name} className="flex-shrink-0 sm:min-w-0">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => pick(i)}
              className={`inline-flex min-h-11 w-full items-center gap-tight whitespace-nowrap rounded-pill border px-default text-base font-semibold transition-colors duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 ${
                i === active
                  ? // Secondary, not a filled pill (2026-12-29): a filled navy tab
                    // competed with the hero's "Get your skills" button.
                    'border-text-primary bg-tint-panel text-text-primary ring-1 ring-text-primary'
                  : 'border-border-primary bg-surface-primary text-text-secondary hover:border-text-primary hover:text-text-primary'
              }`}
            >
              <svg
                width="18"
                height="18"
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

      <div className="grid items-center gap-loose border-t border-border-primary pt-loose lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
        {/* What the chosen pattern does. No aria-live: the pressed button
            already says which. */}
        <div className="flex flex-col gap-tight">
          <p className="text-xl font-bold leading-snug text-balance">{current.title}</p>
          <p className="text-base leading-normal text-text-secondary">{current.body}</p>
        </div>

        {/* The example chat as a frame on a design canvas. A picture of a
            chat: nothing in it is clickable (no dead clicks). */}
        <div className="pointer-events-none select-none min-w-0 rounded-card bg-background-tertiary bg-dot-pattern p-tight sm:p-default">
          <div className="rounded-card border border-demo-border bg-demo-surface text-demo-text shadow-elevated px-default py-default sm:px-loose flex flex-col gap-loose text-base">
            <div className="flex flex-wrap items-center justify-between gap-snug">
              <p className="flex items-center gap-tight font-bold text-demo-brand-strong">
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-demo-brand text-demo-on-brand text-xs"
                  aria-hidden
                >
                  ✈
                </span>
                Trip help
              </p>
              <p className="rounded-2xl rounded-br-md bg-demo-brand text-demo-on-brand px-4 py-2 leading-normal">
                Can I move my Lisbon flight to Friday?
              </p>
            </div>
            <div className="grid">
              {replies.map((reply, i) => (
                <div
                  key={PATTERNS[i].name}
                  aria-hidden={i !== active}
                  className={`relative -mx-2 -my-1.5 self-center px-2 py-1.5 [grid-area:1/1] transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                    i === active ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Selection on={i === active} name={PATTERNS[i].name} />
                  {reply}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
